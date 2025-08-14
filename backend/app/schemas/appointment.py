from pydantic import BaseModel
from typing import Optional
from datetime import datetime
from ..models.appointment import AppointmentStatus

class AppointmentBase(BaseModel):
    patient_id: int
    provider_id: int
    appointment_date: datetime
    duration_minutes: int = 30
    appointment_type: str
    notes: Optional[str] = None

class AppointmentCreate(AppointmentBase):
    pass

class AppointmentUpdate(BaseModel):
    appointment_date: Optional[datetime] = None
    duration_minutes: Optional[int] = None
    appointment_type: Optional[str] = None
    status: Optional[AppointmentStatus] = None
    notes: Optional[str] = None

class Appointment(AppointmentBase):
    id: int
    status: AppointmentStatus
    created_by: Optional[int] = None
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True

class AppointmentWithDetails(Appointment):
    patient_name: str
    provider_name: str