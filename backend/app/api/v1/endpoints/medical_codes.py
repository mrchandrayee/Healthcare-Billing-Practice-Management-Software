from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from sqlalchemy import or_

from ....core.auth import get_current_user
from ....core.database import get_db
from ....models.medical_codes import MedicalCode, CodeType
from ....models.user import User
from ....schemas.medical_codes import (
    MedicalCodeCreate, 
    MedicalCodeUpdate, 
    MedicalCode as MedicalCodeSchema
)

router = APIRouter()

@router.post("/", response_model=MedicalCodeSchema)
async def create_medical_code(
    code_data: MedicalCodeCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Create a new medical code"""
    
    # Check if code already exists
    existing_code = db.query(MedicalCode).filter(
        MedicalCode.code == code_data.code,
        MedicalCode.code_type == code_data.code_type
    ).first()
    
    if existing_code:
        raise HTTPException(
            status_code=400, 
            detail=f"Code {code_data.code} already exists for type {code_data.code_type}"
        )
    
    db_code = MedicalCode(**code_data.dict())
    db.add(db_code)
    db.commit()
    db.refresh(db_code)
    
    return db_code

@router.get("/", response_model=List[MedicalCodeSchema])
async def get_medical_codes(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=1000),
    code_type: Optional[CodeType] = None,
    search: Optional[str] = None,
    is_active: Optional[bool] = True,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Get medical codes with filters"""
    
    query = db.query(MedicalCode)
    
    if code_type:
        query = query.filter(MedicalCode.code_type == code_type)
    
    if is_active is not None:
        query = query.filter(MedicalCode.is_active == is_active)
    
    if search:
        query = query.filter(
            or_(
                MedicalCode.code.ilike(f"%{search}%"),
                MedicalCode.description.ilike(f"%{search}%"),
                MedicalCode.category.ilike(f"%{search}%")
            )
        )
    
    codes = query.offset(skip).limit(limit).all()
    return codes

@router.get("/{code_id}", response_model=MedicalCodeSchema)
async def get_medical_code(
    code_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Get a specific medical code"""
    
    code = db.query(MedicalCode).filter(MedicalCode.id == code_id).first()
    if not code:
        raise HTTPException(status_code=404, detail="Medical code not found")
    
    return code

@router.put("/{code_id}", response_model=MedicalCodeSchema)
async def update_medical_code(
    code_id: int,
    code_data: MedicalCodeUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Update a medical code"""
    
    code = db.query(MedicalCode).filter(MedicalCode.id == code_id).first()
    if not code:
        raise HTTPException(status_code=404, detail="Medical code not found")
    
    update_data = code_data.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(code, field, value)
    
    db.commit()
    db.refresh(code)
    
    return code

@router.delete("/{code_id}")
async def delete_medical_code(
    code_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Delete a medical code (soft delete by setting is_active to False)"""
    
    code = db.query(MedicalCode).filter(MedicalCode.id == code_id).first()
    if not code:
        raise HTTPException(status_code=404, detail="Medical code not found")
    
    code.is_active = False
    db.commit()
    
    return {"message": "Medical code deactivated successfully"}

@router.get("/search/{code_value}")
async def search_code_by_value(
    code_value: str,
    code_type: CodeType,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Search for a specific code by its value and type"""
    
    code = db.query(MedicalCode).filter(
        MedicalCode.code == code_value,
        MedicalCode.code_type == code_type,
        MedicalCode.is_active == True
    ).first()
    
    if not code:
        return {"found": False, "message": f"Code {code_value} not found for type {code_type}"}
    
    return {
        "found": True,
        "code": code
    }
