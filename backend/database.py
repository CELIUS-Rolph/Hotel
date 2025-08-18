from motor.motor_asyncio import AsyncIOMotorClient, AsyncIOMotorDatabase
from datetime import datetime, date, timedelta
from typing import List, Optional
import os
import logging
import uuid

from models import (
    Room, RoomCreate, Reservation, ReservationCreate, 
    AvailabilityCheck, AvailableRoom, AvailabilityResponse,
    RoomAvailability
)

logger = logging.getLogger(__name__)

class DatabaseManager:
    def __init__(self, mongo_url: str, db_name: str):
        self.client = AsyncIOMotorClient(mongo_url)
        self.db: AsyncIOMotorDatabase = self.client[db_name]
        self.rooms_collection = self.db.rooms
        self.reservations_collection = self.db.reservations
        self.availability_collection = self.db.room_availability
    
    async def init_database(self):
        """Initialize database with default rooms and availability calendar"""
        try:
            # Check if rooms already exist
            room_count = await self.rooms_collection.count_documents({})
            if room_count == 0:
                await self._create_default_rooms()
                logger.info("Default rooms created successfully")
            
            # Initialize availability calendar for next 365 days
            await self._init_availability_calendar()
            logger.info("Availability calendar initialized")
            
        except Exception as e:
            logger.error(f"Database initialization error: {e}")
            raise
    
    async def _create_default_rooms(self):
        """Create default hotel rooms"""
        default_rooms = [
            # Chambres Standard (3 rooms)
            {
                "id": str(uuid.uuid4()),
                "name": "Chambre Standard",
                "price": 2000,
                "currency": "gdes",
                "description": "Chambre élégante avec vue sur la ville, climatisation, WiFi gratuit et salle de bain moderne.",
                "amenities": ["Climatisation", "WiFi gratuit", "TV écran plat", "Minibar", "Salle de bain privée"],
                "max_guests": 2,
                "image_url": "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHwyfHxsdXh1cnklMjBob3RlbHxlbnwwfHx8fDE3NTU0ODQxMjV8MA&ixlib=rb-4.1.0&q=85",
                "available": True,
                "room_number": "101",
                "created_at": datetime.utcnow()
            },
            {
                "id": str(uuid.uuid4()),
                "name": "Chambre Standard",
                "price": 2000,
                "currency": "gdes", 
                "description": "Chambre élégante avec vue sur la ville, climatisation, WiFi gratuit et salle de bain moderne.",
                "amenities": ["Climatisation", "WiFi gratuit", "TV écran plat", "Minibar", "Salle de bain privée"],
                "max_guests": 2,
                "image_url": "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHwyfHxsdXh1cnklMjBob3RlbHxlbnwwfHx8fDE3NTU0ODQxMjV8MA&ixlib=rb-4.1.0&q=85",
                "available": True,
                "room_number": "102",
                "created_at": datetime.utcnow()
            },
            {
                "id": str(uuid.uuid4()),
                "name": "Chambre Standard",
                "price": 2000,
                "currency": "gdes",
                "description": "Chambre élégante avec vue sur la ville, climatisation, WiFi gratuit et salle de bain moderne.",
                "amenities": ["Climatisation", "WiFi gratuit", "TV écran plat", "Minibar", "Salle de bain privée"],
                "max_guests": 2,
                "image_url": "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHwyfHxsdXh1cnklMjBob3RlbHxlbnwwfHx8fDE3NTU0ODQxMjV8MA&ixlib=rb-4.1.0&q=85",
                "available": True,
                "room_number": "103",
                "created_at": datetime.utcnow()
            },
            
            # Chambres Supérieure (2 rooms)
            {
                "id": str(uuid.uuid4()),
                "name": "Chambre Supérieure",
                "price": 2000,
                "currency": "gdes",
                "description": "Chambre spacieuse avec balcon privé et vue panoramique sur Saint-Marc.",
                "amenities": ["Balcon privé", "Vue panoramique", "Climatisation", "WiFi gratuit", "Service en chambre"],
                "max_guests": 3,
                "image_url": "https://images.unsplash.com/photo-1630587148265-761cbd139043?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHw0fHxsdXh1cnklMjBob3RlbHxlbnwwfHx8fDE3NTU0ODQxMjV8MA&ixlib=rb-4.1.0&q=85",
                "available": True,
                "room_number": "201",
                "created_at": datetime.utcnow()
            },
            {
                "id": str(uuid.uuid4()),
                "name": "Chambre Supérieure",
                "price": 2000,
                "currency": "gdes",
                "description": "Chambre spacieuse avec balcon privé et vue panoramique sur Saint-Marc.",
                "amenities": ["Balcon privé", "Vue panoramique", "Climatisation", "WiFi gratuit", "Service en chambre"],
                "max_guests": 3,
                "image_url": "https://images.unsplash.com/photo-1630587148265-761cbd139043?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHw0fHxsdXh1cnklMjBob3RlbHxlbnwwfHx8fDE3NTU0ODQxMjV8MA&ixlib=rb-4.1.0&q=85",
                "available": True,
                "room_number": "202",
                "created_at": datetime.utcnow()
            },
            
            # Suite Présidentielle (1 room)
            {
                "id": str(uuid.uuid4()),
                "name": "Suite Présidentielle",
                "price": 2000,
                "currency": "gdes",
                "description": "Suite luxueuse avec salon séparé, terrasse privée et services VIP.",
                "amenities": ["Salon séparé", "Terrasse privée", "Service VIP", "Jacuzzi", "Butler personnel"],
                "max_guests": 4,
                "image_url": "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHwyfHxsdXh1cnklMjBob3RlbHxlbnwwfHx8fDE3NTU0ODQxMjV8MA&ixlib=rb-4.1.0&q=85",
                "available": True,
                "room_number": "301",
                "created_at": datetime.utcnow()
            }
        ]
        
        await self.rooms_collection.insert_many(default_rooms)
    
    async def _init_availability_calendar(self):
        """Initialize availability calendar for all rooms for next 365 days"""
        # Get all rooms
        rooms = await self.rooms_collection.find({}).to_list(100)
        
        # Create availability entries for next 365 days
        start_date = date.today()
        end_date = start_date + timedelta(days=365)
        
        availability_entries = []
        current_date = start_date
        
        while current_date <= end_date:
            for room in rooms:
                # Use the correct field name for room ID
                room_id = room.get("id") or str(room.get("_id"))
                
                # Check if entry already exists
                existing = await self.availability_collection.find_one({
                    "room_id": room_id,
                    "date": current_date.isoformat()
                })
                
                if not existing:
                    availability_entries.append({
                        "id": str(uuid.uuid4()),
                        "room_id": room_id,
                        "date": current_date.isoformat(),
                        "available": True,
                        "reserved_by": None
                    })
            
            current_date += timedelta(days=1)
        
        if availability_entries:
            await self.availability_collection.insert_many(availability_entries)
    
    # Room operations
    async def get_rooms(self) -> List[Room]:
        """Get all rooms"""
        rooms = await self.rooms_collection.find({}).to_list(100)
        return [Room(**room) for room in rooms]
    
    async def get_room_by_id(self, room_id: str) -> Optional[Room]:
        """Get room by ID"""
        room = await self.rooms_collection.find_one({"id": room_id})
        return Room(**room) if room else None
    
    async def get_rooms_by_type(self, room_type: str) -> List[Room]:
        """Get rooms by type"""
        rooms = await self.rooms_collection.find({"name": room_type, "available": True}).to_list(100)
        return [Room(**room) for room in rooms]
    
    # Availability operations
    async def check_availability(self, availability_check: AvailabilityCheck) -> AvailabilityResponse:
        """Check room availability for given dates"""
        try:
            # Get rooms of the requested type
            rooms = await self.get_rooms_by_type(availability_check.room_type)
            
            if not rooms:
                return AvailabilityResponse(
                    available=False,
                    check_in=availability_check.check_in,
                    check_out=availability_check.check_out,
                    room_type=availability_check.room_type,
                    total_nights=0,
                    message=f"No rooms of type '{availability_check.room_type}' found"
                )
            
            # Calculate total nights
            total_nights = (availability_check.check_out - availability_check.check_in).days
            
            # Check each room's availability for all dates in the range
            available_rooms = []
            
            for room in rooms:
                if room.max_guests >= availability_check.num_guests:
                    is_available = await self._is_room_available(
                        room.id, 
                        availability_check.check_in, 
                        availability_check.check_out
                    )
                    
                    if is_available:
                        available_rooms.append(AvailableRoom(
                            room_id=room.id,
                            name=room.name,
                            price=room.price,
                            currency=room.currency,
                            total_nights=total_nights,
                            total_price=room.price * total_nights,
                            room_number=room.room_number,
                            amenities=room.amenities,
                            description=room.description
                        ))
            
            return AvailabilityResponse(
                available=len(available_rooms) > 0,
                check_in=availability_check.check_in,
                check_out=availability_check.check_out,
                room_type=availability_check.room_type,
                total_nights=total_nights,
                rooms=available_rooms,
                message=f"Found {len(available_rooms)} available rooms" if available_rooms else "No rooms available for selected dates"
            )
            
        except Exception as e:
            logger.error(f"Error checking availability: {e}")
            return AvailabilityResponse(
                available=False,
                check_in=availability_check.check_in,
                check_out=availability_check.check_out,
                room_type=availability_check.room_type,
                total_nights=0,
                message=f"Error checking availability: {str(e)}"
            )
    
    async def _is_room_available(self, room_id: str, check_in: date, check_out: date) -> bool:
        """Check if a specific room is available for given date range"""
        current_date = check_in
        while current_date < check_out:
            availability = await self.availability_collection.find_one({
                "room_id": room_id,
                "date": current_date.isoformat(),
                "available": False
            })
            
            if availability:
                return False
            
            current_date += timedelta(days=1)
        
        return True
    
    # Reservation operations  
    async def create_reservation(self, reservation_data: ReservationCreate) -> Reservation:
        """Create a new reservation"""
        try:
            # Check availability first
            availability_check = AvailabilityCheck(
                check_in=reservation_data.check_in,
                check_out=reservation_data.check_out,
                room_type=reservation_data.room_type,
                num_guests=reservation_data.num_guests
            )
            
            availability = await self.check_availability(availability_check)
            
            if not availability.available or not availability.rooms:
                raise ValueError("No rooms available for selected dates")
            
            # Select the first available room
            selected_room = availability.rooms[0]
            room_id = selected_room.room_id
            
            # Calculate total nights and price
            total_nights = (reservation_data.check_out - reservation_data.check_in).days
            total_price = selected_room.price * total_nights
            
            # Create reservation
            reservation = Reservation(
                guest_name=reservation_data.guest_name,
                guest_email=reservation_data.guest_email,
                guest_phone=reservation_data.guest_phone,
                check_in=reservation_data.check_in,
                check_out=reservation_data.check_out,
                room_type=reservation_data.room_type,
                room_id=room_id,
                num_guests=reservation_data.num_guests,
                special_requests=reservation_data.special_requests,
                total_price=total_price,
                total_nights=total_nights,
                language=reservation_data.language,
                status="pending"
            )
            
            # Insert reservation
            reservation_dict = reservation.dict()
            # Convert date objects to strings for MongoDB
            reservation_dict['check_in'] = reservation_dict['check_in'].isoformat()
            reservation_dict['check_out'] = reservation_dict['check_out'].isoformat()
            reservation_dict['created_at'] = reservation_dict['created_at'].isoformat()
            reservation_dict['updated_at'] = reservation_dict['updated_at'].isoformat()
            
            result = await self.reservations_collection.insert_one(reservation_dict)
            
            # Block the dates in availability calendar
            await self._block_room_dates(room_id, reservation_data.check_in, reservation_data.check_out, reservation.id)
            
            logger.info(f"Reservation created successfully: {reservation.id}")
            return reservation
            
        except Exception as e:
            logger.error(f"Error creating reservation: {e}")
            raise
    
    async def _block_room_dates(self, room_id: str, check_in: date, check_out: date, reservation_id: str):
        """Block room dates in availability calendar"""
        current_date = check_in
        while current_date < check_out:
            await self.availability_collection.update_one(
                {"room_id": room_id, "date": current_date.isoformat()},
                {"$set": {"available": False, "reserved_by": reservation_id}},
                upsert=True
            )
            current_date += timedelta(days=1)
    
    async def get_reservations(self, limit: int = 100) -> List[Reservation]:
        """Get all reservations"""
        reservations = await self.reservations_collection.find({}).sort("created_at", -1).limit(limit).to_list(limit)
        # Convert string dates back to date objects
        for reservation in reservations:
            if isinstance(reservation.get('check_in'), str):
                reservation['check_in'] = datetime.fromisoformat(reservation['check_in']).date()
            if isinstance(reservation.get('check_out'), str):
                reservation['check_out'] = datetime.fromisoformat(reservation['check_out']).date()
            if isinstance(reservation.get('created_at'), str):
                reservation['created_at'] = datetime.fromisoformat(reservation['created_at'])
            if isinstance(reservation.get('updated_at'), str):
                reservation['updated_at'] = datetime.fromisoformat(reservation['updated_at'])
        return [Reservation(**reservation) for reservation in reservations]
    
    async def get_reservation_by_id(self, reservation_id: str) -> Optional[Reservation]:
        """Get reservation by ID"""
        reservation = await self.reservations_collection.find_one({"id": reservation_id})
        if reservation:
            # Convert string dates back to date objects
            if isinstance(reservation.get('check_in'), str):
                reservation['check_in'] = datetime.fromisoformat(reservation['check_in']).date()
            if isinstance(reservation.get('check_out'), str):
                reservation['check_out'] = datetime.fromisoformat(reservation['check_out']).date()
            if isinstance(reservation.get('created_at'), str):
                reservation['created_at'] = datetime.fromisoformat(reservation['created_at'])
            if isinstance(reservation.get('updated_at'), str):
                reservation['updated_at'] = datetime.fromisoformat(reservation['updated_at'])
            return Reservation(**reservation)
        return None
    
    async def update_reservation_status(self, reservation_id: str, status: str) -> bool:
        """Update reservation status"""
        result = await self.reservations_collection.update_one(
            {"id": reservation_id},
            {"$set": {"status": status, "updated_at": datetime.utcnow()}}
        )
        return result.modified_count > 0
    
    async def close_connection(self):
        """Close database connection"""
        self.client.close()

# Global database instance
db_manager: Optional[DatabaseManager] = None

async def get_database() -> DatabaseManager:
    """Get database instance"""
    global db_manager
    if db_manager is None:
        mongo_url = os.environ.get('MONGO_URL')
        db_name = os.environ.get('DB_NAME', 'hotel_db')
        db_manager = DatabaseManager(mongo_url, db_name)
        await db_manager.init_database()
    return db_manager