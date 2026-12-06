from pydantic import BaseModel, ConfigDict, Field
from enum import Enum
from typing import Literal

class BusinessesRole(str, Enum):
    OWNER = "OWNER"
    MEMBER = "MEMBER"
    VIEWER = "VIEWER"

class AssignableRole(str, Enum):
    MEMBER = "MEMBER"
    VIEWER = "VIEWER"

class BusinessesUserCreate(BaseModel):
    model_config = ConfigDict(extra="forbid")
    
    users_id: str = Field(min_length=1)
    businesses_id: str= Field(min_length=1)
    
    role: AssignableRole = AssignableRole.MEMBER
    
class BusinessesUserUpdate(BaseModel):
    model_config = ConfigDict(extra="forbid")
    
    role: AssignableRole
    
class BusinessesUserResponse(BaseModel):
    users_id: str
    businesses_id: str
    role: BusinessesRole
    joined_at: str