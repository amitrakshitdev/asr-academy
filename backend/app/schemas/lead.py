from datetime import datetime

from pydantic import BaseModel, Field


class LeadCreate(BaseModel):
    parent_name: str = Field(..., min_length=1, max_length=120)
    student_class: str = Field(..., min_length=1, max_length=50)
    goal: str = Field(..., min_length=1, max_length=120)
    mode: str = Field(..., min_length=1, max_length=50)
    phone: str = Field(..., min_length=5, max_length=30)


class LeadResponse(LeadCreate):
    id: int
    status: str
    created_at: datetime

    model_config = {"from_attributes": True}
