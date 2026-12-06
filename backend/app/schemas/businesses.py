from decimal import Decimal
from pydantic import BaseModel, EmailStr, Field, ConfigDict

class BusinessesBase(BaseModel):
    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)
    
    businesses_name: str = Field(min_length=2, max_length=100)
    tax_code: str = Field(min_length=12, max_length=12)
    owner_name: str = Field(min_length=2, max_length=100)
    address: str = Field(min_length=2, max_length=200)
    businesses_type: str = Field(min_length=2, max_length=100)
    annual_revenue: Decimal = Field(default=Decimal("0.0"), ge = 0)
    
class  BusinessesCreate(BusinessesBase):
    pass

class BusinessesUpdate(BaseModel):
    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)
        
    businesses_name: str | None = Field(min_length=2, max_length=100)
    tax_code: str | None = Field(min_length=12, max_length=12)
    owner_name: str | None = Field(min_length=2, max_length=100)
    address: str | None = Field(min_length=2, max_length=200)
    businesses_type: str | None = Field(min_length=2, max_length=100)
    annual_revenue: Decimal | None = Field(default=Decimal("0.0"), ge = 0)
    
class BusinessesResponse(BusinessesBase):
    businesses_id: str
    created_at: str = Field(alias="created_at")