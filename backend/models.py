from pydantic import BaseModel, Field, EmailStr, validator
from typing import List, Optional
from datetime import datetime, date
from bson import ObjectId
import uuid

class PyObjectId(ObjectId):
    @classmethod
    def __get_validators__(cls):
        yield cls.validate

    @classmethod
    def validate(cls, v):
        if not ObjectId.is_valid(v):
            raise ValueError("Invalid objectid")
        return ObjectId(v)

    @classmethod
    def __get_pydantic_json_schema__(cls, field_schema):
        field_schema.update(type="string")
        return field_schema

# Room Models
class Room(BaseModel):
    id: PyObjectId = Field(default_factory=PyObjectId, alias="_id")
    name: str
    price: int
    currency: str = "gdes"
    description: str
    amenities: List[str]
    max_guests: int
    image_url: str
    available: bool = True
    room_number: str
    created_at: datetime = Field(default_factory=datetime.utcnow)
    
    class Config:
        allow_population_by_field_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}

class RoomCreate(BaseModel):
    name: str
    price: int = 2000
    currency: str = "gdes"
    description: str
    amenities: List[str]
    max_guests: int
    image_url: str
    room_number: str

# Reservation Models
class ReservationCreate(BaseModel):
    guest_name: str = Field(..., min_length=2, max_length=100)
    guest_email: EmailStr
    guest_phone: str = Field(..., min_length=8, max_length=20)
    check_in: date
    check_out: date
    room_type: str
    num_guests: int = Field(..., ge=1, le=10)
    special_requests: Optional[str] = Field(None, max_length=500)
    language: str = Field(default="fr", regex="^(fr|en)$")
    
    @validator('check_out')
    def checkout_after_checkin(cls, v, values):
        if 'check_in' in values and v <= values['check_in']:
            raise ValueError('Check-out date must be after check-in date')
        return v
    
    @validator('check_in')
    def checkin_not_in_past(cls, v):
        if v < date.today():
            raise ValueError('Check-in date cannot be in the past')
        return v

class Reservation(BaseModel):
    id: PyObjectId = Field(default_factory=PyObjectId, alias="_id")
    guest_name: str
    guest_email: EmailStr
    guest_phone: str
    check_in: date
    check_out: date
    room_type: str
    room_id: PyObjectId
    num_guests: int
    special_requests: Optional[str]
    status: str = "pending"  # pending, confirmed, cancelled, completed
    total_price: int
    currency: str = "gdes"
    total_nights: int
    language: str = "fr"
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
    
    class Config:
        allow_population_by_field_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str, date: str, datetime: str}

class ReservationUpdate(BaseModel):
    status: Optional[str] = Field(None, regex="^(pending|confirmed|cancelled|completed)$")
    special_requests: Optional[str] = Field(None, max_length=500)

# Availability Models
class AvailabilityCheck(BaseModel):
    check_in: date
    check_out: date
    room_type: str
    num_guests: int = Field(..., ge=1, le=10)
    
    @validator('check_out')
    def checkout_after_checkin(cls, v, values):
        if 'check_in' in values and v <= values['check_in']:
            raise ValueError('Check-out date must be after check-in date')
        return v
    
    @validator('check_in')
    def checkin_not_in_past(cls, v):
        if v < date.today():
            raise ValueError('Check-in date cannot be in the past')
        return v

class AvailableRoom(BaseModel):
    room_id: str
    name: str
    price: int
    currency: str
    total_nights: int
    total_price: int
    room_number: str
    amenities: List[str]
    description: str

class AvailabilityResponse(BaseModel):
    available: bool
    check_in: date
    check_out: date
    room_type: str
    total_nights: int
    rooms: List[AvailableRoom] = []
    message: Optional[str] = None

# Availability Calendar Model
class RoomAvailability(BaseModel):
    id: PyObjectId = Field(default_factory=PyObjectId, alias="_id")
    room_id: PyObjectId
    date: date
    available: bool = True
    reserved_by: Optional[PyObjectId] = None
    
    class Config:
        allow_population_by_field_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str, date: str}

# Response Models
class ReservationResponse(BaseModel):
    success: bool
    message: str
    reservation_id: Optional[str] = None
    reservation: Optional[Reservation] = None

class StatusResponse(BaseModel):
    success: bool
    message: str

# Statistics Models (for admin dashboard)
class ReservationStats(BaseModel):
    total_reservations: int
    pending_reservations: int
    confirmed_reservations: int
    cancelled_reservations: int
    completed_reservations: int
    total_revenue: int
    average_stay: float
    occupancy_rate: float