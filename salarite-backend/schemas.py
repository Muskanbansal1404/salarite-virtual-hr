from pydantic import BaseModel, Field

class TaskCreate(BaseModel):
    title: str = Field(min_length=1)
    candidate_name: str = Field(min_length=1)
    priority: str = Field(min_length=1)
    status: str