from pydantic import BaseModel, ConfigDict, Field, EmailStr

class UserBase(BaseModel):
    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)
    
    full_name: str = Field(min_length=2, max_length=100)
    email: EmailStr
    phone: str = Field(min_length=9, max_length=15)
    
class UserCreate(UserBase):
    pass

class UserUpdate(BaseModel):
    model_config= ConfigDict(extra="forbid", str_strip_whitespace=True)
    
    full_name: str | None = Field(min_length=2, max_length=100)
    email: EmailStr | None = None
    phone: str | None = Field(min_length=9, max_length=15)
    
class UserResponse(UserBase):
    users_id: str
    create_atd: str 