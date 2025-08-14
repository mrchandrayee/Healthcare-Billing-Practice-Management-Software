from typing import List
from datetime import datetime, date
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from sqlalchemy import and_, or_

from ....core.auth import get_current_user
from ....core.database import get_db
from ....models.appointment import Appointment
from ....models.patient import Patient
from ....models.user import User
from ....schemas.appointment import (
    Appointment as AppointmentSchema,
    AppointmentCreate,
    AppointmentUpdate,
    AppointmentWithDetails
)

router = APIRouter()

@router.post("/", response_model=AppointmentSchema)
async def create_appointment(
    appointment_data: AppointmentCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    # Check for conflicts
    existing = db.query(Appointment).filter(
        and_(
            Appointment.provider_id == appointment_data.provider_id,
            Appointment.appointment_date == appointment_data.appointment_date,
            Appointment.status.in_(["scheduled", "confirmed", "in_progress"])
        )
    ).first()
    
    if existing:
        raise HTTPException(
            status_code=400,
            detail="Time slot already booked"
        )
    
    db_appointment = Appointment(
        **appointment_data.dict(),
        created_by=current_user.id
    )
    db.add(db_appointment)
    db.commit()
    db.refresh(db_appointment)
    return db_appointment

@router.get("/", response_model=List[AppointmentWithDetails])
async def get_appointments(
    skip: int = 0,
    limit: int = 100,
    date_from: date = Query(None),
    date_to: date = Query(None),
    provider_id: int = Query(None),
    patient_id: int = Query(None),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    query = db.query(
        Appointment,
        Patient.first_name.label("patient_first_name"),
        Patient.last_name.label("patient_last_name"),
        User.first_name.label("provider_first_name"),
        User.last_name.label("provider_last_name")
    ).join(Patient).join(User, Appointment.provider_id == User.id)
    
    if date_from:
        query = query.filter(Appointment.appointment_date >= date_from)
    if date_to:
        query = query.filter(Appointment.appointment_date <= date_to)
    if provider_id:
        query = query.filter(Appointment.provider_id == provider_id)
    if patient_id:
        query = query.filter(Appointment.patient_id == patient_id)
    
    results = query.offset(skip).limit(limit).all()
    
    appointments = []
    for result in results:
        appointment = result[0]
        appointment_dict = {
            **appointment.__dict__,
            "patient_name": f"{result.patient_first_name} {result.patient_last_name}",
            "provider_name": f"{result.provider_first_name} {result.provider_last_name}"
        }
        appointments.append(AppointmentWithDetails(**appointment_dict))
    
    return appointments