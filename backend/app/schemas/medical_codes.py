from pydantic import BaseModel
from typing import Optional
from datetime import datetime
from ..models.medical_codes import CodeType

class MedicalCodeBase(BaseModel):
    code: str
    code_type: CodeType
    description: str
    category: Optional[str] = None
    is_active: bool = True
    effective_date: Optional[datetime] = None
    termination_date: Optional[datetime] = None

class MedicalCodeCreate(MedicalCodeBase):
    pass

class MedicalCodeUpdate(BaseModel):
    code: Optional[str] = None
    code_type: Optional[CodeType] = None
    description: Optional[str] = None
    category: Optional[str] = None
    is_active: Optional[bool] = None
    effective_date: Optional[datetime] = None
    termination_date: Optional[datetime] = None

class MedicalCode(MedicalCodeBase):
    id: int
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True
