from fastapi import APIRouter, HTTPException, Depends, status
from typing import List
import logging

from .models import (
    Room, Reservation, ReservationCreate, ReservationUpdate,
    AvailabilityCheck, AvailabilityResponse, ReservationResponse,
    StatusResponse
)
from .database import get_database, DatabaseManager

logger = logging.getLogger(__name__)

# Create router for hotel API endpoints
hotel_router = APIRouter(prefix="/api", tags=["hotel"])

# Dependency to get database
async def get_db() -> DatabaseManager:
    return await get_database()

# Room endpoints
@hotel_router.get("/rooms", response_model=List[Room])
async def get_rooms(db: DatabaseManager = Depends(get_db)):
    """Get all available rooms"""
    try:
        rooms = await db.get_rooms()
        return rooms
    except Exception as e:
        logger.error(f"Error fetching rooms: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Error fetching rooms"
        )

@hotel_router.get("/rooms/{room_id}", response_model=Room)
async def get_room(room_id: str, db: DatabaseManager = Depends(get_db)):
    """Get room by ID"""
    try:
        room = await db.get_room_by_id(room_id)
        if not room:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Room not found"
            )
        return room
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error fetching room {room_id}: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Error fetching room"
        )

# Availability endpoints
@hotel_router.post("/availability/check", response_model=AvailabilityResponse)
async def check_availability(
    availability_check: AvailabilityCheck,
    db: DatabaseManager = Depends(get_db)
):
    """Check room availability for given dates and criteria"""
    try:
        logger.info(f"Checking availability: {availability_check}")
        availability = await db.check_availability(availability_check)
        return availability
    except Exception as e:
        logger.error(f"Error checking availability: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error checking availability: {str(e)}"
        )

# Reservation endpoints
@hotel_router.post("/reservations", response_model=ReservationResponse)
async def create_reservation(
    reservation_data: ReservationCreate,
    db: DatabaseManager = Depends(get_db)
):
    """Create a new reservation"""
    try:
        logger.info(f"Creating reservation for: {reservation_data.guest_email}")
        
        # Create the reservation
        reservation = await db.create_reservation(reservation_data)
        
        return ReservationResponse(
            success=True,
            message="Reservation created successfully",
            reservation_id=str(reservation.id),
            reservation=reservation
        )
        
    except ValueError as e:
        logger.warning(f"Reservation validation error: {e}")
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e)
        )
    except Exception as e:
        logger.error(f"Error creating reservation: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Error creating reservation. Please try again."
        )

@hotel_router.get("/reservations", response_model=List[Reservation])
async def get_reservations(
    limit: int = 100,
    db: DatabaseManager = Depends(get_db)
):
    """Get all reservations (admin endpoint)"""
    try:
        reservations = await db.get_reservations(limit)
        return reservations
    except Exception as e:
        logger.error(f"Error fetching reservations: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Error fetching reservations"
        )

@hotel_router.get("/reservations/{reservation_id}", response_model=Reservation)
async def get_reservation(
    reservation_id: str,
    db: DatabaseManager = Depends(get_db)
):
    """Get reservation by ID"""
    try:
        reservation = await db.get_reservation_by_id(reservation_id)
        if not reservation:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Reservation not found"
            )
        return reservation
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error fetching reservation {reservation_id}: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Error fetching reservation"
        )

@hotel_router.put("/reservations/{reservation_id}/status", response_model=StatusResponse)
async def update_reservation_status(
    reservation_id: str,
    status_update: ReservationUpdate,
    db: DatabaseManager = Depends(get_db)
):
    """Update reservation status"""
    try:
        if not status_update.status:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Status is required"
            )
        
        # Check if reservation exists
        reservation = await db.get_reservation_by_id(reservation_id)
        if not reservation:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Reservation not found"
            )
        
        # Update status
        success = await db.update_reservation_status(reservation_id, status_update.status)
        
        if success:
            return StatusResponse(
                success=True,
                message=f"Reservation status updated to {status_update.status}"
            )
        else:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Failed to update reservation status"
            )
            
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error updating reservation status: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Error updating reservation status"
        )

# Health check endpoint
@hotel_router.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "service": "La Coline Hotel API"}

@hotel_router.get("/")
async def root():
    """Root endpoint"""
    return {"message": "La Coline Hôtel API - Ready to serve!", "version": "1.0.0"}