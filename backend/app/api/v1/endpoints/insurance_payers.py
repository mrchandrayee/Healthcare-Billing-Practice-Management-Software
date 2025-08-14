from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from sqlalchemy import or_

from ....core.auth import get_current_user
from ....core.database import get_db
from ....models.insurance_payer import InsurancePayer, PayerType
from ....models.user import User
from ....schemas.insurance_payer import (
    InsurancePayerCreate, 
    InsurancePayerUpdate, 
    InsurancePayer as InsurancePayerSchema
)

router = APIRouter()

@router.post("/", response_model=InsurancePayerSchema)
async def create_insurance_payer(
    payer_data: InsurancePayerCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Create a new insurance payer"""
    
    # Check if payer_id already exists
    existing_payer = db.query(InsurancePayer).filter(
        InsurancePayer.payer_id == payer_data.payer_id
    ).first()
    
    if existing_payer:
        raise HTTPException(
            status_code=400, 
            detail=f"Payer ID {payer_data.payer_id} already exists"
        )
    
    db_payer = InsurancePayer(**payer_data.dict())
    db.add(db_payer)
    db.commit()
    db.refresh(db_payer)
    
    return db_payer

@router.get("/", response_model=List[InsurancePayerSchema])
async def get_insurance_payers(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=1000),
    payer_type: Optional[PayerType] = None,
    search: Optional[str] = None,
    is_active: Optional[bool] = True,
    accepts_electronic: Optional[bool] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Get insurance payers with filters"""
    
    query = db.query(InsurancePayer)
    
    if payer_type:
        query = query.filter(InsurancePayer.payer_type == payer_type)
    
    if is_active is not None:
        query = query.filter(InsurancePayer.is_active == is_active)
    
    if accepts_electronic is not None:
        query = query.filter(InsurancePayer.accepts_electronic_claims == accepts_electronic)
    
    if search:
        query = query.filter(
            or_(
                InsurancePayer.name.ilike(f"%{search}%"),
                InsurancePayer.payer_id.ilike(f"%{search}%"),
                InsurancePayer.electronic_payer_id.ilike(f"%{search}%")
            )
        )
    
    payers = query.offset(skip).limit(limit).all()
    return payers

@router.get("/{payer_id}", response_model=InsurancePayerSchema)
async def get_insurance_payer(
    payer_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Get a specific insurance payer"""
    
    payer = db.query(InsurancePayer).filter(InsurancePayer.id == payer_id).first()
    if not payer:
        raise HTTPException(status_code=404, detail="Insurance payer not found")
    
    return payer

@router.put("/{payer_id}", response_model=InsurancePayerSchema)
async def update_insurance_payer(
    payer_id: int,
    payer_data: InsurancePayerUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Update an insurance payer"""
    
    payer = db.query(InsurancePayer).filter(InsurancePayer.id == payer_id).first()
    if not payer:
        raise HTTPException(status_code=404, detail="Insurance payer not found")
    
    update_data = payer_data.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(payer, field, value)
    
    db.commit()
    db.refresh(payer)
    
    return payer

@router.delete("/{payer_id}")
async def delete_insurance_payer(
    payer_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Delete an insurance payer (soft delete by setting is_active to False)"""
    
    payer = db.query(InsurancePayer).filter(InsurancePayer.id == payer_id).first()
    if not payer:
        raise HTTPException(status_code=404, detail="Insurance payer not found")
    
    payer.is_active = False
    db.commit()
    
    return {"message": "Insurance payer deactivated successfully"}

@router.get("/lookup/{payer_identifier}")
async def lookup_payer(
    payer_identifier: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Lookup payer by payer_id or electronic_payer_id"""
    
    payer = db.query(InsurancePayer).filter(
        or_(
            InsurancePayer.payer_id == payer_identifier,
            InsurancePayer.electronic_payer_id == payer_identifier
        ),
        InsurancePayer.is_active == True
    ).first()
    
    if not payer:
        return {"found": False, "message": f"Payer {payer_identifier} not found"}
    
    return {
        "found": True,
        "payer": payer
    }
