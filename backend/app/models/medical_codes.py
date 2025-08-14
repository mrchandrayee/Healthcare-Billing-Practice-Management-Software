from sqlalchemy import Column, Integer, String, Text, Boolean, Enum
from sqlalchemy.sql import func
from sqlalchemy import DateTime
import enum

from ..core.database import Base

class CodeType(str, enum.Enum):
    CPT = "cpt"
    ICD10 = "icd10"
    HCPCS = "hcpcs"

class MedicalCode(Base):
    __tablename__ = "medical_codes"

    id = Column(Integer, primary_key=True, index=True)
    code = Column(String(20), unique=True, nullable=False, index=True)
    code_type = Column(Enum(CodeType), nullable=False)
    description = Column(Text, nullable=False)
    category = Column(String(100))
    is_active = Column(Boolean, default=True)
    effective_date = Column(DateTime)
    termination_date = Column(DateTime)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
