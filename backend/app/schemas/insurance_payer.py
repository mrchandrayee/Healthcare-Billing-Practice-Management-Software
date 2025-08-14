from pydantic import BaseModel
from typing import Optional
from datetime import datetime
from ..models.insurance_payer import PayerType

class InsurancePayerBase(BaseModel):
    payer_id: str
    name: str
    payer_type: PayerType
    address: Optional[str] = None
    contact_phone: Optional[str] = None
    contact_email: Optional[str] = None
    claims_address: Optional[str] = None
    electronic_payer_id: Optional[str] = None
    clearinghouse_id: Optional[str] = None
    is_active: bool = True
    accepts_electronic_claims: bool = True
    claim_submission_url: Optional[str] = None
    notes: Optional[str] = None

class InsurancePayerCreate(InsurancePayerBase):
    pass

class InsurancePayerUpdate(BaseModel):
    name: Optional[str] = None
    payer_type: Optional[PayerType] = None
    address: Optional[str] = None
    contact_phone: Optional[str] = None
    contact_email: Optional[str] = None
    claims_address: Optional[str] = None
    electronic_payer_id: Optional[str] = None
    clearinghouse_id: Optional[str] = None
    is_active: Optional[bool] = None
    accepts_electronic_claims: Optional[bool] = None
    claim_submission_url: Optional[str] = None
    notes: Optional[str] = None

class InsurancePayer(InsurancePayerBase):
    id: int
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True
