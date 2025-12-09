from sqlalchemy import Column, Integer, String, DateTime, Text, Boolean
from .database import Base
import datetime

class Post(Base):
    __tablename__ = "posts"

    id = Column(Integer, primary_key=True, index=True)
    chain_id = Column(Integer, unique=True, index=True, nullable=True) # ID on the blockchain
    author = Column(String, index=True)
    content_hash = Column(String, index=True)
    content_text = Column(Text)
    timestamp = Column(DateTime, default=datetime.datetime.utcnow)
    
    # AI Analysis fields
    summary = Column(Text, nullable=True)
    sentiment = Column(String, nullable=True)
    is_spam = Column(Boolean, default=False)
