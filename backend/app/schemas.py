from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class PostBase(BaseModel):
    content_text: str

class PostCreate(PostBase):
    pass

class PostResponse(PostBase):
    id: int
    chain_id: Optional[int] = None
    author: str
    content_hash: str
    timestamp: datetime
    summary: Optional[str] = None
    sentiment: Optional[str] = None
    is_spam: bool

    class Config:
        from_attributes = True

class AIAnalysisRequest(BaseModel):
    text: str
