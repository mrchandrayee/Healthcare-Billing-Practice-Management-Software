"""
Healthcare Claims Processing Service
Handles EDI transactions and clearinghouse integrations
"""

import json
import uuid
from typing import List, Dict, Any, Optional
from datetime import datetime, date
from sqlalchemy.orm import Session

from ..models.healthcare_claim import HealthcareClaim, ClaimLine, ClaimStatus
from ..models.clearinghouse import EDITransaction, TransactionType, TransactionStatus
from ..models.patient import Patient
from ..models.insurance_payer import InsurancePayer
from ..models.user import User

class EDIGenerator:
    """Generate EDI X12 transactions for healthcare claims"""
    
    def __init__(self):
        self.interchange_control_number = 1
        self.group_control_number = 1
        self.transaction_control_number = 1
    
    def generate_837p_claim(self, claim: HealthcareClaim, db: Session) -> str:
        """
        Generate 837P (Professional) EDI transaction for a healthcare claim
        This is a simplified version - real implementation would be much more complex
        """
        
        # Get related data
        patient = db.query(Patient).filter(Patient.id == claim.patient_id).first()
        payer = db.query(InsurancePayer).filter(InsurancePayer.id == claim.payer_id).first()
        provider = db.query(User).filter(User.id == claim.provider_id).first()
        claim_lines = claim.claim_lines
        
        # ISA - Interchange Control Header
        isa_segment = self._create_isa_segment()
        
        # GS - Functional Group Header
        gs_segment = self._create_gs_segment("HC", "837")
        
        # ST - Transaction Set Header
        st_segment = f"ST*837*{self.transaction_control_number:04d}~"
        
        # BHT - Beginning of Hierarchical Transaction
        bht_segment = f"BHT*0019*00*{claim.claim_number}*{datetime.now().strftime('%Y%m%d')}*{datetime.now().strftime('%H%M')}*CH~"
        
        # REF - Transmission Type Identification
        ref_segment = "REF*87*004010X098A1~"
        
        # NM1 - Submitter Name
        nm1_41_segment = f"NM1*41*2*{provider.first_name} {provider.last_name}*****46*{provider.id}~"
        
        # PER - Submitter EDI Contact Information
        per_segment = f"PER*IC*{provider.first_name} {provider.last_name}*TE*555-1234~"
        
        # NM1 - Receiver Name
        nm1_40_segment = f"NM1*40*2*{payer.name}*****46*{payer.electronic_payer_id or payer.payer_id}~"
        
        # HL - Hierarchical Level (Billing Provider)
        hl_20_segment = "HL*1**20*1~"
        
        # PRV - Billing Provider Specialty Information
        prv_segment = "PRV*BI*PXC*207Q00000X~"  # Family Medicine
        
        # NM1 - Billing Provider Name
        nm1_85_segment = f"NM1*85*2*{provider.first_name} {provider.last_name}*****XX*{provider.id}~"
        
        # HL - Hierarchical Level (Subscriber)
        hl_22_segment = "HL*2*1*22*0~"
        
        # SBR - Subscriber Information
        sbr_segment = "SBR*P*18*******CI~"
        
        # NM1 - Subscriber Name
        nm1_il_segment = f"NM1*IL*1*{patient.last_name}*{patient.first_name}****MI*{patient.insurance_policy_number or ''}~"
        
        # DMG - Subscriber Demographic Information
        dmg_segment = f"DMG*D8*{patient.date_of_birth.strftime('%Y%m%d')}*{patient.gender.value.upper()}~"
        
        # CLM - Claim Information
        total_charge = sum(float(line.total_charge) for line in claim_lines)
        clm_segment = f"CLM*{claim.claim_number}*{total_charge:.2f}***{claim.place_of_service or '11'}:B:1*Y*A*Y*Y~"
        
        # DTP - Date - Service Date
        dtp_472_segment = f"DTP*472*RD8*{claim.service_date_from.strftime('%Y%m%d')}-{claim.service_date_to.strftime('%Y%m%d')}~"
        
        # HI - Health Care Diagnosis Code
        diagnosis_codes = json.loads(claim.diagnosis_codes) if claim.diagnosis_codes else []
        hi_segments = []
        for i, diag_code in enumerate(diagnosis_codes[:12]):  # Max 12 diagnosis codes
            pointer = "ABK" if i == 0 else "BF" if i < 8 else "BG"
            hi_segments.append(f"HI*{pointer}:{diag_code}~")
        
        # Service Lines
        service_segments = []
        for line_num, line in enumerate(claim_lines, 1):
            # LX - Service Line Number
            service_segments.append(f"LX*{line_num}~")
            
            # SV1 - Professional Service
            service_segments.append(f"SV1*HC:{line.procedure_code}*{line.total_charge:.2f}*UN*{line.service_units}***1~")
            
            # DTP - Service Date
            service_segments.append(f"DTP*472*D8*{line.service_date.strftime('%Y%m%d')}~")
        
        # SE - Transaction Set Trailer
        segment_count = 15 + len(hi_segments) + len(service_segments)  # Approximate count
        se_segment = f"SE*{segment_count}*{self.transaction_control_number:04d}~"
        
        # GE - Functional Group Trailer
        ge_segment = f"GE*1*{self.group_control_number}~"
        
        # IEA - Interchange Control Trailer
        iea_segment = f"IEA*1*{self.interchange_control_number:09d}~"
        
        # Combine all segments
        edi_content = (
            isa_segment + gs_segment + st_segment + bht_segment + ref_segment +
            nm1_41_segment + per_segment + nm1_40_segment +
            hl_20_segment + prv_segment + nm1_85_segment +
            hl_22_segment + sbr_segment + nm1_il_segment + dmg_segment +
            clm_segment + dtp_472_segment + "".join(hi_segments) +
            "".join(service_segments) +
            se_segment + ge_segment + iea_segment
        )
        
        # Increment control numbers
        self.transaction_control_number += 1
        self.group_control_number += 1
        self.interchange_control_number += 1
        
        return edi_content
    
    def _create_isa_segment(self) -> str:
        """Create ISA (Interchange Control Header) segment"""
        return f"ISA*00*          *00*          *ZZ*SUBMITTER_ID   *ZZ*RECEIVER_ID    *{datetime.now().strftime('%y%m%d')}*{datetime.now().strftime('%H%M')}*^*00501*{self.interchange_control_number:09d}*0*T*:~"
    
    def _create_gs_segment(self, functional_id: str, version: str) -> str:
        """Create GS (Functional Group Header) segment"""
        return f"GS*{functional_id}*SUBMITTER_ID*RECEIVER_ID*{datetime.now().strftime('%Y%m%d')}*{datetime.now().strftime('%H%M%S')}*{self.group_control_number}*X*{version}~"

class ClaimsProcessor:
    """Process healthcare claims and manage EDI transactions"""
    
    def __init__(self, db: Session):
        self.db = db
        self.edi_generator = EDIGenerator()
    
    def submit_claim_to_clearinghouse(self, claim_id: int) -> Dict[str, Any]:
        """
        Submit a healthcare claim to the clearinghouse
        """
        
        claim = self.db.query(HealthcareClaim).filter(
            HealthcareClaim.id == claim_id
        ).first()
        
        if not claim:
            raise ValueError(f"Claim {claim_id} not found")
        
        if claim.status != ClaimStatus.READY_TO_SUBMIT:
            raise ValueError(f"Claim {claim_id} is not ready for submission")
        
        try:
            # Generate EDI content
            edi_content = self.edi_generator.generate_837p_claim(claim, self.db)
            
            # Create EDI transaction record
            transaction_id = str(uuid.uuid4())
            edi_transaction = EDITransaction(
                transaction_id=transaction_id,
                clearinghouse_config_id=1,  # Default clearinghouse
                transaction_type=TransactionType.CLAIMS_837P,
                status=TransactionStatus.PENDING,
                direction="outbound",
                edi_content=edi_content,
                json_content={
                    "claim_id": claim_id,
                    "claim_number": claim.claim_number,
                    "patient_id": claim.patient_id,
                    "payer_id": claim.payer_id,
                    "total_charge": float(claim.total_charge_amount)
                },
                related_claim_ids=[claim_id],
                submission_time=datetime.utcnow()
            )
            
            self.db.add(edi_transaction)
            
            # Update claim status
            claim.status = ClaimStatus.SUBMITTED
            claim.submission_date = datetime.utcnow()
            claim.edi_transaction_id = transaction_id
            
            # TODO: Actual clearinghouse submission would happen here
            # For now, simulate successful submission
            edi_transaction.status = TransactionStatus.SENT
            
            self.db.commit()
            
            return {
                "success": True,
                "message": "Claim submitted successfully",
                "transaction_id": transaction_id,
                "claim_id": claim_id
            }
            
        except Exception as e:
            self.db.rollback()
            return {
                "success": False,
                "message": f"Failed to submit claim: {str(e)}",
                "claim_id": claim_id
            }
    
    def process_remittance_advice(self, edi_835_content: str) -> Dict[str, Any]:
        """
        Process 835 (Electronic Remittance Advice) from payer
        This would parse the 835 and update claim payments
        """
        
        # TODO: Implement 835 parsing
        # This is a complex process that involves parsing the EDI 835 format
        # and updating claim payments, adjustments, and denials
        
        return {
            "success": True,
            "message": "Remittance advice processed (placeholder)",
            "claims_updated": 0
        }
    
    def check_claim_status(self, claim_number: str) -> Dict[str, Any]:
        """
        Generate 276 (Claim Status Request) and process 277 (Claim Status Response)
        """
        
        claim = self.db.query(HealthcareClaim).filter(
            HealthcareClaim.claim_number == claim_number
        ).first()
        
        if not claim:
            return {
                "success": False,
                "message": f"Claim {claim_number} not found"
            }
        
        # TODO: Generate 276 EDI transaction and submit to clearinghouse
        # TODO: Process 277 response when received
        
        return {
            "success": True,
            "message": "Status inquiry submitted (placeholder)",
            "claim_number": claim_number,
            "current_status": claim.status.value
        }

class ClaimsAnalytics:
    """Generate analytics and reports for healthcare claims"""
    
    def __init__(self, db: Session):
        self.db = db
    
    def get_denial_analysis(self, date_from: Optional[date] = None, date_to: Optional[date] = None) -> Dict[str, Any]:
        """Analyze claim denials by reason codes"""
        
        query = self.db.query(HealthcareClaim).filter(
            HealthcareClaim.status == ClaimStatus.DENIED
        )
        
        if date_from:
            query = query.filter(HealthcareClaim.service_date_from >= date_from)
        if date_to:
            query = query.filter(HealthcareClaim.service_date_to <= date_to)
        
        denied_claims = query.all()
        
        # Analyze denial reasons (simplified)
        denial_reasons = {}
        for claim in denied_claims:
            reason = claim.denial_reason or "Unknown"
            denial_reasons[reason] = denial_reasons.get(reason, 0) + 1
        
        return {
            "total_denied_claims": len(denied_claims),
            "denial_reasons": denial_reasons,
            "top_denial_reason": max(denial_reasons.items(), key=lambda x: x[1])[0] if denial_reasons else None
        }
    
    def get_payer_performance(self, payer_id: Optional[int] = None) -> Dict[str, Any]:
        """Analyze payer performance metrics"""
        
        query = self.db.query(HealthcareClaim)
        
        if payer_id:
            query = query.filter(HealthcareClaim.payer_id == payer_id)
        
        claims = query.all()
        
        if not claims:
            return {"message": "No claims found"}
        
        total_claims = len(claims)
        paid_claims = len([c for c in claims if c.status == ClaimStatus.PAID])
        denied_claims = len([c for c in claims if c.status == ClaimStatus.DENIED])
        
        total_charged = sum(float(c.total_charge_amount) for c in claims)
        total_paid = sum(float(c.total_paid_amount) for c in claims)
        
        return {
            "total_claims": total_claims,
            "paid_claims": paid_claims,
            "denied_claims": denied_claims,
            "approval_rate": (paid_claims / total_claims * 100) if total_claims > 0 else 0,
            "denial_rate": (denied_claims / total_claims * 100) if total_claims > 0 else 0,
            "total_charged": total_charged,
            "total_paid": total_paid,
            "collection_rate": (total_paid / total_charged * 100) if total_charged > 0 else 0
        }
