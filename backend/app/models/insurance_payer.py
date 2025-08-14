from sqlalchemy import Column, Integer, String, Text, Boolean, Enum
from sqlalchemy.sql import func
from sqlalchemy import DateTime
import enum

from ..core.database import Base

class PayerType(str, enum.Enum):
    COMMERCIAL = "commercial"
    MEDICARE = "medicare"
    MEDICAID = "medicaid"
    WORKERS_COMP = "workers_comp"
    AUTO = "auto"
    OTHER = "other"

class InsurancePayer(Base):
    __tablename__ = "insurance_payers"

    id = Column(Integer, primary_key=True, index=True)
    payer_id = Column(String(50), unique=True, nullable=False)  # EDI Payer ID
    name = Column(String(200), nullable=False)
    payer_type = Column(Enum(PayerType), nullable=False)
    address = Column(Text)
    contact_phone = Column(String(20))
    contact_email = Column(String(100))
    claims_address = Column(Text)
    electronic_payer_id = Column(String(50))  # For electronic submissions
    clearinghouse_id = Column(String(50))
    is_active = Column(Boolean, default=True)
    accepts_electronic_claims = Column(Boolean, default=True)
    claim_submission_url = Column(String(255))
    notes = Column(Text)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
