from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session, joinedload
from sqlalchemy import and_, func, case
from datetime import date, datetime, timedelta

from ....core.auth import get_current_user
from ....core.database import get_db
from ....models.healthcare_claim import HealthcareClaim, ClaimLine, ClaimStatus
from ....models.patient import Patient
from ....models.insurance_payer import InsurancePayer
from ....models.user import User
from ....schemas.healthcare_claim import (
    HealthcareClaimCreate, 
    HealthcareClaimUpdate, 
    HealthcareClaim as HealthcareClaimSchema,
    ClaimSummary,
    ClaimAnalytics
)

router = APIRouter()

def generate_claim_number(db: Session) -> str:
    """Generate unique claim number"""
    last_claim = db.query(HealthcareClaim).order_by(HealthcareClaim.id.desc()).first()
    if last_claim and last_claim.claim_number.startswith('CLM'):
        last_number = int(last_claim.claim_number[3:])
        return f"CLM{last_number + 1:06d}"
    return "CLM000001"

@router.post("/", response_model=HealthcareClaimSchema)
async def create_claim(
    claim_data: HealthcareClaimCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Create a new healthcare claim"""
    
    # Verify patient exists
    patient = db.query(Patient).filter(Patient.id == claim_data.patient_id).first()
    if not patient:
        raise HTTPException(status_code=404, detail="Patient not found")
    
    # Verify payer exists
    payer = db.query(InsurancePayer).filter(InsurancePayer.id == claim_data.payer_id).first()
    if not payer:
        raise HTTPException(status_code=404, detail="Insurance payer not found")
    
    # Create claim
    claim_number = generate_claim_number(db)
    claim_dict = claim_data.dict(exclude={'claim_lines'})
    claim_dict['claim_number'] = claim_number
    
    db_claim = HealthcareClaim(**claim_dict)
    db.add(db_claim)
    db.flush()  # Get the claim ID
    
    # Create claim lines
    for line_data in claim_data.claim_lines:
        line_dict = line_data.dict()
        line_dict['claim_id'] = db_claim.id
        db_line = ClaimLine(**line_dict)
        db.add(db_line)
    
    db.commit()
    db.refresh(db_claim)
    
    return db_claim

@router.get("/", response_model=List[ClaimSummary])
async def get_claims(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=1000),
    status: Optional[ClaimStatus] = None,
    patient_id: Optional[int] = None,
    payer_id: Optional[int] = None,
    date_from: Optional[date] = None,
    date_to: Optional[date] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Get healthcare claims with filters"""
    
    query = db.query(
        HealthcareClaim,
        (Patient.first_name + ' ' + Patient.last_name).label('patient_name'),
        InsurancePayer.name.label('payer_name')
    ).join(Patient).join(InsurancePayer)
    
    if status:
        query = query.filter(HealthcareClaim.status == status)
    if patient_id:
        query = query.filter(HealthcareClaim.patient_id == patient_id)
    if payer_id:
        query = query.filter(HealthcareClaim.payer_id == payer_id)
    if date_from:
        query = query.filter(HealthcareClaim.service_date_from >= date_from)
    if date_to:
        query = query.filter(HealthcareClaim.service_date_to <= date_to)
    
    claims = query.offset(skip).limit(limit).all()
    
    return [
        ClaimSummary(
            id=claim[0].id,
            claim_number=claim[0].claim_number,
            patient_name=claim.patient_name,
            payer_name=claim.payer_name,
            service_date_from=claim[0].service_date_from,
            service_date_to=claim[0].service_date_to,
            total_charge_amount=float(claim[0].total_charge_amount),
            total_paid_amount=float(claim[0].total_paid_amount),
            status=claim[0].status,
            created_at=claim[0].created_at
        )
        for claim in claims
    ]

@router.get("/{claim_id}", response_model=HealthcareClaimSchema)
async def get_claim(
    claim_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Get a specific healthcare claim"""
    
    claim = db.query(HealthcareClaim).options(
        joinedload(HealthcareClaim.claim_lines)
    ).filter(HealthcareClaim.id == claim_id).first()
    
    if not claim:
        raise HTTPException(status_code=404, detail="Claim not found")
    
    return claim

@router.put("/{claim_id}", response_model=HealthcareClaimSchema)
async def update_claim(
    claim_id: int,
    claim_data: HealthcareClaimUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Update a healthcare claim"""
    
    claim = db.query(HealthcareClaim).filter(HealthcareClaim.id == claim_id).first()
    if not claim:
        raise HTTPException(status_code=404, detail="Claim not found")
    
    # Don't allow updates to submitted claims unless changing status
    if claim.status in [ClaimStatus.SUBMITTED, ClaimStatus.IN_PROCESS] and claim_data.status != claim.status:
        if claim_data.status not in [ClaimStatus.DENIED, ClaimStatus.PAID, ClaimStatus.REJECTED]:
            raise HTTPException(
                status_code=400, 
                detail="Cannot modify submitted claims except to update status"
            )
    
    update_data = claim_data.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(claim, field, value)
    
    db.commit()
    db.refresh(claim)
    
    return claim

@router.post("/{claim_id}/submit")
async def submit_claim(
    claim_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Submit claim to clearinghouse"""
    
    claim = db.query(HealthcareClaim).filter(HealthcareClaim.id == claim_id).first()
    if not claim:
        raise HTTPException(status_code=404, detail="Claim not found")
    
    if claim.status != ClaimStatus.READY_TO_SUBMIT:
        raise HTTPException(
            status_code=400, 
            detail="Claim must be in 'ready_to_submit' status"
        )
    
    # TODO: Implement actual clearinghouse submission
    # For now, just update status
    claim.status = ClaimStatus.SUBMITTED
    claim.submission_date = datetime.utcnow()
    
    db.commit()
    
    return {"message": "Claim submitted successfully", "claim_id": claim_id}

@router.get("/analytics/summary", response_model=ClaimAnalytics)
async def get_claims_analytics(
    date_from: Optional[date] = Query(None),
    date_to: Optional[date] = Query(None),
    payer_id: Optional[int] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Get claims analytics and summary"""
    
    query = db.query(HealthcareClaim)
    
    if date_from:
        query = query.filter(HealthcareClaim.service_date_from >= date_from)
    if date_to:
        query = query.filter(HealthcareClaim.service_date_to <= date_to)
    if payer_id:
        query = query.filter(HealthcareClaim.payer_id == payer_id)
    
    # Basic counts and amounts
    total_claims = query.count()
    total_charge_amount = query.with_entities(
        func.sum(HealthcareClaim.total_charge_amount)
    ).scalar() or 0
    total_paid_amount = query.with_entities(
        func.sum(HealthcareClaim.total_paid_amount)
    ).scalar() or 0
    
    # Status counts
    status_counts = query.with_entities(
        HealthcareClaim.status,
        func.count(HealthcareClaim.id)
    ).group_by(HealthcareClaim.status).all()
    
    status_dict = {status: count for status, count in status_counts}
    pending_claims = status_dict.get(ClaimStatus.SUBMITTED, 0) + status_dict.get(ClaimStatus.IN_PROCESS, 0)
    denied_claims = status_dict.get(ClaimStatus.DENIED, 0)
    paid_claims = status_dict.get(ClaimStatus.PAID, 0)
    
    # Calculate rates
    denial_rate = (denied_claims / total_claims * 100) if total_claims > 0 else 0
    collection_rate = (float(total_paid_amount) / float(total_charge_amount) * 100) if total_charge_amount > 0 else 0
    
    # Average days to payment (simplified calculation)
    paid_claims_query = query.filter(HealthcareClaim.status == ClaimStatus.PAID)
    avg_days = paid_claims_query.with_entities(
        func.avg(
            func.date_part('day', HealthcareClaim.updated_at - HealthcareClaim.submission_date)
        )
    ).scalar() or 0
    
    return ClaimAnalytics(
        total_claims=total_claims,
        total_charge_amount=float(total_charge_amount),
        total_paid_amount=float(total_paid_amount),
        pending_claims=pending_claims,
        denied_claims=denied_claims,
        paid_claims=paid_claims,
        average_days_to_payment=float(avg_days),
        denial_rate=denial_rate,
        collection_rate=collection_rate
    )
