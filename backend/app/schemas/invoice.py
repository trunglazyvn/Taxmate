from enum import Enum
from decimal import Decimal
from datetime import date
from pydantic import BaseModel, Field, ConfigDict

class InvoiceType(str, Enum):
    SALE = "SALE"
    PURCHASE = "PURCHASE"
    
class VerificationStatus(str, Enum):
    PENDING = "PENDING"
    VERIFIED = "VERIFIED"
    REJECTED = "REJECTED"

class InvoiceItem(BaseModel):
    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)
    
    product_name: str = Field(min_length=1, max_length=200)
    quantity: Decimal = Field(gt=0)
    unit_price: Decimal = Field(ge=0)
    amount: Decimal = Field(ge=0)

class InvoiceCreate(BaseModel):
    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)
    
    document_id: str = Field(min_length=1)
    invoice_number: str = Field(min_length=8, max_length=20)
    invoice_type: InvoiceType
    
    seller_name: str = Field(min_length=2, max_length=200)
    buyer_name: str = Field(min_length=2, max_length=200)
    
    invoice_date: date
    
    subtotal: Decimal = Field(ge=0)
    vat_amount: Decimal = Field(ge=0)
    total_amount: Decimal = Field(ge=0)
    
    items: list[InvoiceItem] = Field(min_length=1)
    
    verification_status: VerificationStatus = VerificationStatus.PENDING
    
class InvoiceUpdate(BaseModel):
    model_config = ConfigDict(extra="forbid")
        
    invoice_number: str | None = Field(min_length=8, max_length=20)
    invoice_type: InvoiceType | None = None
        
    seller_name: str | None = Field(min_length=2, max_length=200)
    buyer_name: str | None = Field(min_length=2, max_length=200)
        
    invoice_date: date | None = None
        
    subtotal: Decimal | None = Field(ge=0)
    vat_amount: Decimal | None = Field(ge=0)
    total_amount: Decimal | None = Field(ge=0)
        
    items: list[InvoiceItem] | None = Field(min_length=1)
        
    verification_status: VerificationStatus | None = None 
    
class InvoiceResponse(BaseModel):
    businesses_id: str
    invoice_id: str
    document_id: str
    invoice_number: str
    invoice_type: InvoiceType

    seller_name: str
    buyer_name: str

    invoice_date: date

    subtotal: Decimal
    vat_amount: Decimal
    total_amount: Decimal

    items: list[InvoiceItem]
    verification_status: VerificationStatus