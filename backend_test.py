#!/usr/bin/env python3
"""
Comprehensive Backend Testing for La Coline Hôtel Reservation System
Tests all API endpoints, database operations, and business logic
"""

import asyncio
import aiohttp
import json
from datetime import datetime, date, timedelta
from typing import Dict, List, Any
import logging
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv('/app/frontend/.env')

# Configure logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

class HotelBackendTester:
    def __init__(self):
        # Get backend URL from frontend .env file
        self.base_url = os.getenv('REACT_APP_BACKEND_URL', 'http://localhost:8001')
        if not self.base_url.endswith('/api'):
            self.base_url = f"{self.base_url}/api"
        
        logger.info(f"Testing backend at: {self.base_url}")
        
        self.session = None
        self.test_results = {
            'passed': 0,
            'failed': 0,
            'errors': [],
            'details': []
        }
        
        # Test data
        self.test_reservation_data = {
            "guest_name": "Marie Dubois",
            "guest_email": "marie.dubois@email.com",
            "guest_phone": "+509-1234-5678",
            "check_in": (date.today() + timedelta(days=7)).isoformat(),
            "check_out": (date.today() + timedelta(days=10)).isoformat(),
            "room_type": "Chambre Standard",
            "num_guests": 2,
            "special_requests": "Vue sur mer si possible",
            "language": "fr"
        }
        
        self.test_availability_data = {
            "check_in": (date.today() + timedelta(days=14)).isoformat(),
            "check_out": (date.today() + timedelta(days=17)).isoformat(),
            "room_type": "Chambre Supérieure",
            "num_guests": 3
        }

    async def setup_session(self):
        """Setup HTTP session"""
        timeout = aiohttp.ClientTimeout(total=30)
        self.session = aiohttp.ClientSession(timeout=timeout)

    async def cleanup_session(self):
        """Cleanup HTTP session"""
        if self.session:
            await self.session.close()

    def log_test_result(self, test_name: str, success: bool, details: str = "", error: str = ""):
        """Log test result"""
        if success:
            self.test_results['passed'] += 1
            logger.info(f"✅ {test_name}: PASSED - {details}")
        else:
            self.test_results['failed'] += 1
            logger.error(f"❌ {test_name}: FAILED - {error}")
            self.test_results['errors'].append(f"{test_name}: {error}")
        
        self.test_results['details'].append({
            'test': test_name,
            'success': success,
            'details': details,
            'error': error
        })

    async def test_health_check(self):
        """Test health check endpoint"""
        try:
            async with self.session.get(f"{self.base_url}/health") as response:
                if response.status == 200:
                    data = await response.json()
                    if data.get('status') == 'healthy':
                        self.log_test_result("Health Check", True, f"Service healthy: {data}")
                    else:
                        self.log_test_result("Health Check", False, error=f"Unexpected response: {data}")
                else:
                    self.log_test_result("Health Check", False, error=f"HTTP {response.status}")
        except Exception as e:
            self.log_test_result("Health Check", False, error=str(e))

    async def test_root_endpoint(self):
        """Test root endpoint"""
        try:
            async with self.session.get(f"{self.base_url}/") as response:
                if response.status == 200:
                    data = await response.json()
                    if "La Coline Hôtel API" in data.get('message', ''):
                        self.log_test_result("Root Endpoint", True, f"API ready: {data}")
                    else:
                        self.log_test_result("Root Endpoint", False, error=f"Unexpected message: {data}")
                else:
                    self.log_test_result("Root Endpoint", False, error=f"HTTP {response.status}")
        except Exception as e:
            self.log_test_result("Root Endpoint", False, error=str(e))

    async def test_get_rooms(self):
        """Test GET /api/rooms endpoint"""
        try:
            async with self.session.get(f"{self.base_url}/rooms") as response:
                if response.status == 200:
                    rooms = await response.json()
                    if isinstance(rooms, list) and len(rooms) == 6:
                        # Verify room types
                        room_types = [room['name'] for room in rooms]
                        standard_count = room_types.count('Chambre Standard')
                        superieure_count = room_types.count('Chambre Supérieure')
                        suite_count = room_types.count('Suite Présidentielle')
                        
                        if standard_count == 3 and superieure_count == 2 and suite_count == 1:
                            # Verify room numbers
                            room_numbers = [room['room_number'] for room in rooms]
                            expected_numbers = ['101', '102', '103', '201', '202', '301']
                            if all(num in room_numbers for num in expected_numbers):
                                self.log_test_result("Get Rooms", True, f"Found {len(rooms)} rooms with correct types and numbers")
                                return rooms
                            else:
                                self.log_test_result("Get Rooms", False, error=f"Incorrect room numbers: {room_numbers}")
                        else:
                            self.log_test_result("Get Rooms", False, error=f"Incorrect room type counts: {standard_count}, {superieure_count}, {suite_count}")
                    else:
                        self.log_test_result("Get Rooms", False, error=f"Expected 6 rooms, got {len(rooms) if isinstance(rooms, list) else 'non-list'}")
                else:
                    self.log_test_result("Get Rooms", False, error=f"HTTP {response.status}")
        except Exception as e:
            self.log_test_result("Get Rooms", False, error=str(e))
        return None

    async def test_get_room_by_id(self, rooms: List[Dict]):
        """Test GET /api/rooms/{room_id} endpoint"""
        if not rooms:
            self.log_test_result("Get Room by ID", False, error="No rooms available for testing")
            return
        
        try:
            test_room = rooms[0]
            room_id = test_room['id']
            
            async with self.session.get(f"{self.base_url}/rooms/{room_id}") as response:
                if response.status == 200:
                    room = await response.json()
                    if room['id'] == room_id and room['name'] == test_room['name']:
                        self.log_test_result("Get Room by ID", True, f"Retrieved room {room['room_number']}: {room['name']}")
                    else:
                        self.log_test_result("Get Room by ID", False, error=f"Room data mismatch")
                else:
                    self.log_test_result("Get Room by ID", False, error=f"HTTP {response.status}")
        except Exception as e:
            self.log_test_result("Get Room by ID", False, error=str(e))

    async def test_get_room_invalid_id(self):
        """Test GET /api/rooms/{room_id} with invalid ID"""
        try:
            invalid_id = "507f1f77bcf86cd799439011"  # Valid ObjectId format but non-existent
            
            async with self.session.get(f"{self.base_url}/rooms/{invalid_id}") as response:
                if response.status == 404:
                    self.log_test_result("Get Room Invalid ID", True, "Correctly returned 404 for non-existent room")
                else:
                    self.log_test_result("Get Room Invalid ID", False, error=f"Expected 404, got HTTP {response.status}")
        except Exception as e:
            self.log_test_result("Get Room Invalid ID", False, error=str(e))

    async def test_availability_check_valid(self):
        """Test POST /api/availability/check with valid data"""
        try:
            async with self.session.post(
                f"{self.base_url}/availability/check",
                json=self.test_availability_data,
                headers={'Content-Type': 'application/json'}
            ) as response:
                if response.status == 200:
                    availability = await response.json()
                    if availability.get('available') is True and len(availability.get('rooms', [])) > 0:
                        total_nights = availability.get('total_nights')
                        rooms_found = len(availability['rooms'])
                        self.log_test_result("Availability Check Valid", True, 
                                           f"Found {rooms_found} available rooms for {total_nights} nights")
                        return availability
                    elif availability.get('available') is False:
                        self.log_test_result("Availability Check Valid", True, 
                                           f"No rooms available (valid response): {availability.get('message')}")
                        return availability
                    else:
                        self.log_test_result("Availability Check Valid", False, 
                                           error=f"Invalid availability response: {availability}")
                else:
                    error_text = await response.text()
                    self.log_test_result("Availability Check Valid", False, 
                                       error=f"HTTP {response.status}: {error_text}")
        except Exception as e:
            self.log_test_result("Availability Check Valid", False, error=str(e))
        return None

    async def test_availability_check_invalid_dates(self):
        """Test availability check with invalid dates"""
        # Test past check-in date
        try:
            past_date_data = {
                "check_in": (date.today() - timedelta(days=1)).isoformat(),
                "check_out": (date.today() + timedelta(days=2)).isoformat(),
                "room_type": "Chambre Standard",
                "num_guests": 2
            }
            
            async with self.session.post(
                f"{self.base_url}/availability/check",
                json=past_date_data,
                headers={'Content-Type': 'application/json'}
            ) as response:
                if response.status == 422:  # Validation error
                    self.log_test_result("Availability Check Past Date", True, "Correctly rejected past check-in date")
                else:
                    self.log_test_result("Availability Check Past Date", False, 
                                       error=f"Expected 422 validation error, got HTTP {response.status}")
        except Exception as e:
            self.log_test_result("Availability Check Past Date", False, error=str(e))

        # Test checkout before checkin
        try:
            invalid_order_data = {
                "check_in": (date.today() + timedelta(days=5)).isoformat(),
                "check_out": (date.today() + timedelta(days=3)).isoformat(),
                "room_type": "Chambre Standard",
                "num_guests": 2
            }
            
            async with self.session.post(
                f"{self.base_url}/availability/check",
                json=invalid_order_data,
                headers={'Content-Type': 'application/json'}
            ) as response:
                if response.status == 422:  # Validation error
                    self.log_test_result("Availability Check Invalid Order", True, "Correctly rejected checkout before checkin")
                else:
                    self.log_test_result("Availability Check Invalid Order", False, 
                                       error=f"Expected 422 validation error, got HTTP {response.status}")
        except Exception as e:
            self.log_test_result("Availability Check Invalid Order", False, error=str(e))

    async def test_availability_check_invalid_room_type(self):
        """Test availability check with invalid room type"""
        try:
            invalid_room_data = {
                "check_in": (date.today() + timedelta(days=7)).isoformat(),
                "check_out": (date.today() + timedelta(days=10)).isoformat(),
                "room_type": "Chambre Inexistante",
                "num_guests": 2
            }
            
            async with self.session.post(
                f"{self.base_url}/availability/check",
                json=invalid_room_data,
                headers={'Content-Type': 'application/json'}
            ) as response:
                if response.status == 200:
                    availability = await response.json()
                    if availability.get('available') is False and "not found" in availability.get('message', '').lower():
                        self.log_test_result("Availability Check Invalid Room Type", True, 
                                           "Correctly handled invalid room type")
                    else:
                        self.log_test_result("Availability Check Invalid Room Type", False, 
                                           error=f"Unexpected response for invalid room type: {availability}")
                else:
                    self.log_test_result("Availability Check Invalid Room Type", False, 
                                       error=f"HTTP {response.status}")
        except Exception as e:
            self.log_test_result("Availability Check Invalid Room Type", False, error=str(e))

    async def test_create_reservation_valid(self):
        """Test POST /api/reservations with valid data"""
        try:
            async with self.session.post(
                f"{self.base_url}/reservations",
                json=self.test_reservation_data,
                headers={'Content-Type': 'application/json'}
            ) as response:
                if response.status == 200:
                    result = await response.json()
                    if result.get('success') is True and result.get('reservation_id'):
                        reservation = result.get('reservation')
                        if reservation:
                            self.log_test_result("Create Reservation Valid", True, 
                                               f"Created reservation {result['reservation_id']} for {reservation['guest_name']}")
                            return result['reservation_id']
                        else:
                            self.log_test_result("Create Reservation Valid", False, 
                                               error="Missing reservation data in response")
                    else:
                        self.log_test_result("Create Reservation Valid", False, 
                                           error=f"Reservation creation failed: {result}")
                else:
                    error_text = await response.text()
                    self.log_test_result("Create Reservation Valid", False, 
                                       error=f"HTTP {response.status}: {error_text}")
        except Exception as e:
            self.log_test_result("Create Reservation Valid", False, error=str(e))
        return None

    async def test_create_reservation_invalid_data(self):
        """Test reservation creation with invalid data"""
        # Test invalid email
        try:
            invalid_email_data = self.test_reservation_data.copy()
            invalid_email_data['guest_email'] = "invalid-email"
            
            async with self.session.post(
                f"{self.base_url}/reservations",
                json=invalid_email_data,
                headers={'Content-Type': 'application/json'}
            ) as response:
                if response.status == 422:  # Validation error
                    self.log_test_result("Create Reservation Invalid Email", True, "Correctly rejected invalid email")
                else:
                    self.log_test_result("Create Reservation Invalid Email", False, 
                                       error=f"Expected 422 validation error, got HTTP {response.status}")
        except Exception as e:
            self.log_test_result("Create Reservation Invalid Email", False, error=str(e))

        # Test invalid guest count
        try:
            invalid_guests_data = self.test_reservation_data.copy()
            invalid_guests_data['num_guests'] = 0
            
            async with self.session.post(
                f"{self.base_url}/reservations",
                json=invalid_guests_data,
                headers={'Content-Type': 'application/json'}
            ) as response:
                if response.status == 422:  # Validation error
                    self.log_test_result("Create Reservation Invalid Guests", True, "Correctly rejected invalid guest count")
                else:
                    self.log_test_result("Create Reservation Invalid Guests", False, 
                                       error=f"Expected 422 validation error, got HTTP {response.status}")
        except Exception as e:
            self.log_test_result("Create Reservation Invalid Guests", False, error=str(e))

    async def test_get_reservations(self):
        """Test GET /api/reservations endpoint"""
        try:
            async with self.session.get(f"{self.base_url}/reservations") as response:
                if response.status == 200:
                    reservations = await response.json()
                    if isinstance(reservations, list):
                        self.log_test_result("Get Reservations", True, 
                                           f"Retrieved {len(reservations)} reservations")
                        return reservations
                    else:
                        self.log_test_result("Get Reservations", False, 
                                           error=f"Expected list, got {type(reservations)}")
                else:
                    self.log_test_result("Get Reservations", False, error=f"HTTP {response.status}")
        except Exception as e:
            self.log_test_result("Get Reservations", False, error=str(e))
        return []

    async def test_get_reservation_by_id(self, reservation_id: str):
        """Test GET /api/reservations/{reservation_id} endpoint"""
        if not reservation_id:
            self.log_test_result("Get Reservation by ID", False, error="No reservation ID available for testing")
            return
        
        try:
            async with self.session.get(f"{self.base_url}/reservations/{reservation_id}") as response:
                if response.status == 200:
                    reservation = await response.json()
                    if reservation.get('id') == reservation_id:
                        self.log_test_result("Get Reservation by ID", True, 
                                           f"Retrieved reservation for {reservation['guest_name']}")
                    else:
                        self.log_test_result("Get Reservation by ID", False, 
                                           error="Reservation ID mismatch")
                else:
                    self.log_test_result("Get Reservation by ID", False, error=f"HTTP {response.status}")
        except Exception as e:
            self.log_test_result("Get Reservation by ID", False, error=str(e))

    async def test_update_reservation_status(self, reservation_id: str):
        """Test PUT /api/reservations/{reservation_id}/status endpoint"""
        if not reservation_id:
            self.log_test_result("Update Reservation Status", False, error="No reservation ID available for testing")
            return
        
        try:
            status_update = {"status": "confirmed"}
            
            async with self.session.put(
                f"{self.base_url}/reservations/{reservation_id}/status",
                json=status_update,
                headers={'Content-Type': 'application/json'}
            ) as response:
                if response.status == 200:
                    result = await response.json()
                    if result.get('success') is True:
                        self.log_test_result("Update Reservation Status", True, 
                                           f"Updated reservation status to confirmed")
                    else:
                        self.log_test_result("Update Reservation Status", False, 
                                           error=f"Status update failed: {result}")
                else:
                    self.log_test_result("Update Reservation Status", False, error=f"HTTP {response.status}")
        except Exception as e:
            self.log_test_result("Update Reservation Status", False, error=str(e))

    async def test_double_booking_prevention(self):
        """Test that the system prevents double booking of the same room/dates"""
        try:
            # Create first reservation
            first_reservation_data = {
                "guest_name": "Jean Dupont",
                "guest_email": "jean.dupont@email.com",
                "guest_phone": "+509-9876-5432",
                "check_in": (date.today() + timedelta(days=20)).isoformat(),
                "check_out": (date.today() + timedelta(days=23)).isoformat(),
                "room_type": "Suite Présidentielle",  # Only 1 room of this type
                "num_guests": 2,
                "language": "fr"
            }
            
            async with self.session.post(
                f"{self.base_url}/reservations",
                json=first_reservation_data,
                headers={'Content-Type': 'application/json'}
            ) as response:
                if response.status == 200:
                    result = await response.json()
                    if result.get('success'):
                        # Try to create conflicting reservation
                        conflicting_data = first_reservation_data.copy()
                        conflicting_data['guest_name'] = "Pierre Martin"
                        conflicting_data['guest_email'] = "pierre.martin@email.com"
                        
                        async with self.session.post(
                            f"{self.base_url}/reservations",
                            json=conflicting_data,
                            headers={'Content-Type': 'application/json'}
                        ) as conflict_response:
                            if conflict_response.status == 400:  # Should be rejected
                                self.log_test_result("Double Booking Prevention", True, 
                                                   "Correctly prevented double booking")
                            else:
                                conflict_result = await conflict_response.json()
                                if not conflict_result.get('success'):
                                    self.log_test_result("Double Booking Prevention", True, 
                                                       "Correctly prevented double booking via business logic")
                                else:
                                    self.log_test_result("Double Booking Prevention", False, 
                                                       error="System allowed double booking")
                    else:
                        self.log_test_result("Double Booking Prevention", False, 
                                           error="Could not create first reservation for testing")
                else:
                    self.log_test_result("Double Booking Prevention", False, 
                                       error="Could not create first reservation for testing")
        except Exception as e:
            self.log_test_result("Double Booking Prevention", False, error=str(e))

    async def test_room_capacity_validation(self):
        """Test that rooms are not assigned if guest count exceeds capacity"""
        try:
            # Try to book a Standard room (max 2 guests) for 5 guests
            over_capacity_data = {
                "guest_name": "Famille Nombreuse",
                "guest_email": "famille@email.com",
                "guest_phone": "+509-1111-2222",
                "check_in": (date.today() + timedelta(days=30)).isoformat(),
                "check_out": (date.today() + timedelta(days=33)).isoformat(),
                "room_type": "Chambre Standard",
                "num_guests": 5,  # Exceeds capacity
                "language": "fr"
            }
            
            # First check availability
            availability_data = {
                "check_in": over_capacity_data["check_in"],
                "check_out": over_capacity_data["check_out"],
                "room_type": over_capacity_data["room_type"],
                "num_guests": over_capacity_data["num_guests"]
            }
            
            async with self.session.post(
                f"{self.base_url}/availability/check",
                json=availability_data,
                headers={'Content-Type': 'application/json'}
            ) as response:
                if response.status == 200:
                    availability = await response.json()
                    if availability.get('available') is False or len(availability.get('rooms', [])) == 0:
                        self.log_test_result("Room Capacity Validation", True, 
                                           "Correctly filtered out rooms that exceed guest capacity")
                    else:
                        self.log_test_result("Room Capacity Validation", False, 
                                           error="System allowed booking beyond room capacity")
                else:
                    self.log_test_result("Room Capacity Validation", False, 
                                       error=f"Availability check failed: HTTP {response.status}")
        except Exception as e:
            self.log_test_result("Room Capacity Validation", False, error=str(e))

    async def run_all_tests(self):
        """Run all backend tests"""
        logger.info("🚀 Starting La Coline Hôtel Backend Tests")
        logger.info(f"Testing backend at: {self.base_url}")
        
        await self.setup_session()
        
        try:
            # Basic connectivity tests
            await self.test_health_check()
            await self.test_root_endpoint()
            
            # Room management tests
            rooms = await self.test_get_rooms()
            if rooms:
                await self.test_get_room_by_id(rooms)
            await self.test_get_room_invalid_id()
            
            # Availability system tests
            await self.test_availability_check_valid()
            await self.test_availability_check_invalid_dates()
            await self.test_availability_check_invalid_room_type()
            
            # Reservation system tests
            reservation_id = await self.test_create_reservation_valid()
            await self.test_create_reservation_invalid_data()
            
            # Reservation management tests
            await self.test_get_reservations()
            if reservation_id:
                await self.test_get_reservation_by_id(reservation_id)
                await self.test_update_reservation_status(reservation_id)
            
            # Business logic tests
            await self.test_double_booking_prevention()
            await self.test_room_capacity_validation()
            
        finally:
            await self.cleanup_session()
        
        # Print summary
        self.print_test_summary()

    def print_test_summary(self):
        """Print test summary"""
        total_tests = self.test_results['passed'] + self.test_results['failed']
        success_rate = (self.test_results['passed'] / total_tests * 100) if total_tests > 0 else 0
        
        logger.info("\n" + "="*80)
        logger.info("🏨 LA COLINE HÔTEL BACKEND TEST SUMMARY")
        logger.info("="*80)
        logger.info(f"Total Tests: {total_tests}")
        logger.info(f"✅ Passed: {self.test_results['passed']}")
        logger.info(f"❌ Failed: {self.test_results['failed']}")
        logger.info(f"Success Rate: {success_rate:.1f}%")
        
        if self.test_results['errors']:
            logger.info("\n🚨 FAILED TESTS:")
            for error in self.test_results['errors']:
                logger.info(f"  • {error}")
        
        logger.info("="*80)
        
        return {
            'total_tests': total_tests,
            'passed': self.test_results['passed'],
            'failed': self.test_results['failed'],
            'success_rate': success_rate,
            'errors': self.test_results['errors'],
            'details': self.test_results['details']
        }

async def main():
    """Main test runner"""
    tester = HotelBackendTester()
    results = await tester.run_all_tests()
    
    # Return exit code based on test results
    if results and results['failed'] > 0:
        exit(1)
    else:
        exit(0)

if __name__ == "__main__":
    asyncio.run(main())