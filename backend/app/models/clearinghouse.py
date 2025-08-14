from sqlalchemy import Column, Integer, String, Text, Boolean, Enum, DateTime, JSON
from sqlalchemy.sql import func
import enum

from ..core.database import Base

class ClearinghouseType(str, enum.Enum):
    CHANGE_HEALTHCARE = "change_healthcare"
    WAYSTAR = "waystar"
    AVAILITY = "availity"
    RELAY_HEALTH = "relay_health"
    EDI_NATION = "edi_nation"
    OFFICE_ALLY = "office_ally"
    CUSTOM = "custom"

class TransactionType(str, enum.Enum):
    CLAIMS_837P = "837P"  # Professional Claims
    CLAIMS_837I = "837I"  # Institutional Claims
    REMITTANCE_835 = "835"  # Electronic Remittance Advice
    ELIGIBILITY_270 = "270"  # Eligibility Inquiry
    ELIGIBILITY_271 = "271"  # Eligibility Response
    CLAIM_STATUS_276 = "276"  # Claim Status Request
    CLAIM_STATUS_277 = "277"  # Claim Status Response

class TransactionStatus(str, enum.Enum):
    PENDING = "pending"
    SENT = "sent"
    ACKNOWLEDGED = "acknowledged"
    ACCEPTED = "accepted"
    REJECTED = "rejected"
    ERROR = "error"

class ClearinghouseConfiguration(Base):
    __tablename__ = "clearinghouse_configurations"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    clearinghouse_type = Column(Enum(ClearinghouseType), nullable=False)
    
    # Connection Information
    api_url = Column(String(255))
    username = Column(String(100))
    password = Column(String(255))  # Should be encrypted
    api_key = Column(String(255))
    submitter_id = Column(String(50))
    receiver_id = Column(String(50))
    
    # Configuration
    supported_transactions = Column(JSON)  # List of supported transaction types
    test_mode = Column(Boolean, default=True)
    is_active = Column(Boolean, default=True)
    
    # Settings
    batch_size = Column(Integer, default=100)
    retry_attempts = Column(Integer, default=3)
    timeout_seconds = Column(Integer, default=30)
    
    # Additional Configuration
    trading_partner_agreements = Column(JSON)
    custom_mappings = Column(JSON)
    notes = Column(Text)
    
    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

class EDITransaction(Base):
    __tablename__ = "edi_transactions"

    id = Column(Integer, primary_key=True, index=True)
    transaction_id = Column(String(100), unique=True, nullable=False)
    clearinghouse_config_id = Column(Integer, nullable=False)
    
    # Transaction Information
    transaction_type = Column(Enum(TransactionType), nullable=False)
    status = Column(Enum(TransactionStatus), default=TransactionStatus.PENDING)
    direction = Column(String(10), nullable=False)  # 'inbound' or 'outbound'
    
    # Content
    edi_content = Column(Text)  # Raw EDI content
    json_content = Column(JSON)  # Parsed JSON representation
    
    # Related Records
    related_claim_ids = Column(JSON)  # List of claim IDs
    batch_id = Column(String(100))
    
    # Processing Information
    submission_time = Column(DateTime)
    acknowledgment_time = Column(DateTime)
    response_time = Column(DateTime)
    
    # Error Information
    error_codes = Column(JSON)
    error_messages = Column(Text)
    retry_count = Column(Integer, default=0)
    
    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
