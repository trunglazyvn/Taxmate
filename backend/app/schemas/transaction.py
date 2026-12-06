from enum import Enum
from decimal import Decimal
from datetime import date
from pydantic import BaseModel, ConfigDict, Field

class TransactionType(str, Enum):
    INCOME = "INCOME"
    EXPENSE = "EXPENSE"
    
class TransactionSource(str, Enum):
    MANUAL = "MANUAL"
    OCR = "OCR"
    IMPORT = "IMPORT"
    
class TransactionStatus(str, Enum):
    PENDING = " PENDING"
    CONFIRMED = "CONFIRMED"
    REJECTED = "REJECTED"
    
class TransactionCreate(BaseModel):
    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)
    
    transaction_type:TransactionType
    category: str = Field(min_length=2, max_length=100)
    amount: Decimal = Field(gt=0)
    transaction_date: date
    source: TransactionSource = TransactionSource.MANUAL
    
class TransactionUpdate(BaseModel):
    model_config = ConfigDict(extra="forbid")
        
    transaction_type: TransactionType |None = None
    category: str | None = Field(min_length=2, max_length=100)
    amount: Decimal | None = Field(default="0", gt=0)
    transaction_date: date | None = None
    status: TransactionStatus | None = None
    
class TransactionResponse(BaseModel):
    businesses_id: str
    transaction_id: str
    transaction_type: TransactionType
    category: str
    amount: Decimal
    transaction_date: date
    source: TransactionSource
    status: TransactionStatus