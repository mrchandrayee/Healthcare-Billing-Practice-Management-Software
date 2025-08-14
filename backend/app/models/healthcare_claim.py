from sqlalchemy import Column, Integer, String, Text, Boolean, Enum, ForeignKey, Numeric, DateTime, Date
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
import enum

from ..core.database import Base

class ClaimStatus(str, enum.Enum):
    DRAFT = "draft"
    READY_TO_SUBMIT = "ready_to_submit"
    SUBMITTED = "submitted"
    IN_PROCESS = "in_process"
    PAID = "paid"
    DENIED = "denied"
    REJECTED = "rejected"
    APPEAL_PENDING = "appeal_pending"
    VOIDED = "voided"

class ClaimType(str, enum.Enum):
    ORIGINAL = "original"
    REPLACEMENT = "replacement"
    VOID = "void"
    APPEAL = "appeal"

class ServiceType(str, enum.Enum):
    MEDICAL_CARE = "medical_care"
    SURGERY = "surgery"
    CONSULTATION = "consultation"
    DIAGNOSTIC_XRAY = "diagnostic_xray"
    DIAGNOSTIC_LAB = "diagnostic_lab"
    RADIATION_THERAPY = "radiation_therapy"
    ANESTHESIA = "anesthesia"
    SURGICAL_ASSISTANCE = "surgical_assistance"
    OTHER_MEDICAL = "other_medical"

class HealthcareClaim(Base):
    __tablename__ = "healthcare_claims"

    id = Column(Integer, primary_key=True, index=True)
    claim_number = Column(String(50), unique=True, nullable=False)
    patient_id = Column(Integer, ForeignKey("patients.id"), nullable=False)
    payer_id = Column(Integer, ForeignKey("insurance_payers.id"), nullable=False)
    provider_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    
    # Claim Information
    claim_type = Column(Enum(ClaimType), default=ClaimType.ORIGINAL)
    service_type = Column(Enum(ServiceType), nullable=False)
    status = Column(Enum(ClaimStatus), default=ClaimStatus.DRAFT)
    
    # Dates
    service_date_from = Column(Date, nullable=False)
    service_date_to = Column(Date, nullable=False)
    statement_date = Column(Date)
    submission_date = Column(DateTime)
    
    # Financial Information
    total_charge_amount = Column(Numeric(10, 2), nullable=False)
    total_paid_amount = Column(Numeric(10, 2), default=0)
    patient_responsibility = Column(Numeric(10, 2), default=0)
    
    # EDI Information
    edi_transaction_id = Column(String(100))
    clearinghouse_id = Column(String(100))
    payer_claim_control_number = Column(String(100))
    
    # Additional Information
    diagnosis_codes = Column(Text)  # JSON array of ICD-10 codes
    place_of_service = Column(String(10))
    prior_authorization_number = Column(String(50))
    referring_provider_npi = Column(String(20))
    
    # Status Information
    rejection_reason = Column(Text)
    denial_reason = Column(Text)
    remittance_advice_number = Column(String(100))
    
    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    # Relationships
    patient = relationship("Patient")
    payer = relationship("InsurancePayer")
    provider = relationship("User")
    claim_lines = relationship("ClaimLine", back_populates="claim")

class ClaimLine(Base):
    __tablename__ = "claim_lines"

    id = Column(Integer, primary_key=True, index=True)
    claim_id = Column(Integer, ForeignKey("healthcare_claims.id"), nullable=False)
    line_number = Column(Integer, nullable=False)
    
    # Service Information
    procedure_code = Column(String(20), nullable=False)  # CPT/HCPCS code
    procedure_description = Column(Text)
    modifier_codes = Column(String(20))  # Up to 4 modifiers
    
    # Quantities and Amounts
    service_units = Column(Integer, default=1)
    unit_charge = Column(Numeric(10, 2), nullable=False)
    total_charge = Column(Numeric(10, 2), nullable=False)
    
    # Dates
    service_date = Column(Date, nullable=False)
    
    # Additional Information
    diagnosis_pointer = Column(String(4))  # Points to diagnosis in claim
    place_of_service = Column(String(10))
    revenue_code = Column(String(10))
    
    # Payment Information
    allowed_amount = Column(Numeric(10, 2))
    paid_amount = Column(Numeric(10, 2), default=0)
    adjustment_amount = Column(Numeric(10, 2), default=0)
    denial_reason_code = Column(String(10))
    
    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    # Relationships
    claim = relationship("HealthcareClaim", back_populates="claim_lines")
