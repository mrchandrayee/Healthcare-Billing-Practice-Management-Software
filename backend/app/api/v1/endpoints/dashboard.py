from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func, and_
from datetime import datetime, date

from ....core.auth import get_current_user
from ....core.database import get_db
from ....models.appointment import Appointment, AppointmentStatus
from ....models.patient import Patient
from ....models.invoice import Invoice, InvoiceStatus
from ....models.user import User

router = APIRouter()

@router.get("/stats")
async def get_dashboard_stats(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    today = date.today()
    
    # Today's appointments
    todays_appointments = db.query(Appointment).filter(
        func.date(Appointment.appointment_date) == today
    ).count()
    
    # Total patients
    total_patients = db.query(Patient).filter(Patient.is_active == True).count()
    
    # Pending invoices
    pending_invoices = db.query(Invoice).filter(
        Invoice.status.in_([InvoiceStatus.SENT, InvoiceStatus.OVERDUE])
    ).count()
    
    # Monthly revenue
    current_month = datetime.now().replace(day=1)
    monthly_revenue = db.query(func.sum(Invoice.paid_amount)).filter(
        and_(
            Invoice.created_at >= current_month,
            Invoice.status == InvoiceStatus.PAID
        )
    ).scalar() or 0
    
    return {
        "todays_appointments": todays_appointments,
        "total_patients": total_patients,
        "pending_invoices": pending_invoices,
        "monthly_revenue": float(monthly_revenue)
    }

@router.get("/recent-appointments")
async def get_recent_appointments(
    limit: int = 10,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    appointments = db.query(
        Appointment,
        Patient.first_name.label("patient_first_name"),
        Patient.last_name.label("patient_last_name")
    ).join(Patient).order_by(Appointment.appointment_date.desc()).limit(limit).all()
    
    return [
        {
            "id": apt[0].id,
            "patient_name": f"{apt.patient_first_name} {apt.patient_last_name}",
            "appointment_date": apt[0].appointment_date,
            "status": apt[0].status,
            "appointment_type": apt[0].appointment_type
        }
        for apt in appointments
    ]