from pydantic import BaseModel
from typing import Optional, List
from datetime import date, datetime
from ..models.healthcare_claim import ClaimStatus, ClaimType, ServiceType

class ClaimLineBase(BaseModel):
    line_number: int
    procedure_code: str
    procedure_description: Optional[str] = None
    modifier_codes: Optional[str] = None
    service_units: int = 1
    unit_charge: float
    total_charge: float
    service_date: date
    diagnosis_pointer: Optional[str] = None
    place_of_service: Optional[str] = None
    revenue_code: Optional[str] = None

class ClaimLineCreate(ClaimLineBase):
    pass

class ClaimLineUpdate(BaseModel):
    procedure_code: Optional[str] = None
    procedure_description: Optional[str] = None
    modifier_codes: Optional[str] = None
    service_units: Optional[int] = None
    unit_charge: Optional[float] = None
    total_charge: Optional[float] = None
    service_date: Optional[date] = None
    diagnosis_pointer: Optional[str] = None
    place_of_service: Optional[str] = None
    revenue_code: Optional[str] = None

class ClaimLine(ClaimLineBase):
    id: int
    claim_id: int
    allowed_amount: Optional[float] = None
    paid_amount: float = 0
    adjustment_amount: float = 0
    denial_reason_code: Optional[str] = None
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True

class HealthcareClaimBase(BaseModel):
    patient_id: int
    payer_id: int
    provider_id: int
    claim_type: ClaimType = ClaimType.ORIGINAL
    service_type: ServiceType
    service_date_from: date
    service_date_to: date
    statement_date: Optional[date] = None
    total_charge_amount: float
    diagnosis_codes: Optional[str] = None  # JSON string
    place_of_service: Optional[str] = None
    prior_authorization_number: Optional[str] = None
    referring_provider_npi: Optional[str] = None

class HealthcareClaimCreate(HealthcareClaimBase):
    claim_lines: List[ClaimLineCreate]

class HealthcareClaimUpdate(BaseModel):
    payer_id: Optional[int] = None
    provider_id: Optional[int] = None
    claim_type: Optional[ClaimType] = None
    service_type: Optional[ServiceType] = None
    service_date_from: Optional[date] = None
    service_date_to: Optional[date] = None
    statement_date: Optional[date] = None
    total_charge_amount: Optional[float] = None
    diagnosis_codes: Optional[str] = None
    place_of_service: Optional[str] = None
    prior_authorization_number: Optional[str] = None
    referring_provider_npi: Optional[str] = None
    status: Optional[ClaimStatus] = None

class HealthcareClaim(HealthcareClaimBase):
    id: int
    claim_number: str
    status: ClaimStatus
    submission_date: Optional[datetime] = None
    total_paid_amount: float = 0
    patient_responsibility: float = 0
    edi_transaction_id: Optional[str] = None
    clearinghouse_id: Optional[str] = None
    payer_claim_control_number: Optional[str] = None
    rejection_reason: Optional[str] = None
    denial_reason: Optional[str] = None
    remittance_advice_number: Optional[str] = None
    created_at: datetime
    updated_at: Optional[datetime] = None
    claim_lines: List[ClaimLine] = []

    class Config:
        from_attributes = True

class ClaimSummary(BaseModel):
    id: int
    claim_number: str
    patient_name: str
    payer_name: str
    service_date_from: date
    service_date_to: date
    total_charge_amount: float
    total_paid_amount: float
    status: ClaimStatus
    created_at: datetime

class ClaimAnalytics(BaseModel):
    total_claims: int
    total_charge_amount: float
    total_paid_amount: float
    pending_claims: int
    denied_claims: int
    paid_claims: int
    average_days_to_payment: float
    denial_rate: float
    collection_rate: float
