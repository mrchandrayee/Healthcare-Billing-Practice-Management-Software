from fastapi import APIRouter

from .endpoints import auth, users, patients, appointments, invoices, dashboard, healthcare_claims, medical_codes, insurance_payers

api_router = APIRouter()

api_router.include_router(auth.router, prefix="/auth", tags=["authentication"])
api_router.include_router(users.router, prefix="/users", tags=["users"])
api_router.include_router(patients.router, prefix="/patients", tags=["patients"])
api_router.include_router(appointments.router, prefix="/appointments", tags=["appointments"])
api_router.include_router(invoices.router, prefix="/invoices", tags=["invoices"])
api_router.include_router(dashboard.router, prefix="/dashboard", tags=["dashboard"])
api_router.include_router(healthcare_claims.router, prefix="/healthcare-claims", tags=["healthcare-claims"])
api_router.include_router(medical_codes.router, prefix="/medical-codes", tags=["medical-codes"])
api_router.include_router(insurance_payers.router, prefix="/insurance-payers", tags=["insurance-payers"])