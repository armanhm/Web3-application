from fastapi import FastAPI, Depends, HTTPException, BackgroundTasks
from sqlalchemy.orm import Session
from typing import List
from . import models, schemas, database
from .services.ai_service import ai_service
from .services.ipfs_service import ipfs_service

models.Base.metadata.create_all(bind=database.engine)

app = FastAPI(title="Web3 AI Social Backend")

@app.post("/posts/prepare", response_model=dict)
async def prepare_post(post: schemas.PostCreate, db: Session = Depends(database.get_db)):
    """
    Upload content to IPFS and return the CID/Hash for the frontend to sign.
    """
    # 1. Upload to IPFS
    cid = await ipfs_service.upload_json({"content": post.content_text})
    
    # 2. Analyze content (Async)
    # We can pre-calculate AI stuff here or wait for the on-chain event.
    # For now, let's just return the CID.
    
    return {"content_hash": cid}

@app.get("/posts", response_model=List[schemas.PostResponse])
def read_posts(skip: int = 0, limit: int = 100, db: Session = Depends(database.get_db)):
    posts = db.query(models.Post).offset(skip).limit(limit).all()
    return posts

@app.post("/ai/summarize")
async def summarize_post(request: schemas.AIAnalysisRequest):
    summary = await ai_service.summarize(request.text)
    return {"summary": summary}

@app.post("/ai/sentiment")
async def analyze_sentiment(request: schemas.AIAnalysisRequest):
    sentiment = await ai_service.analyze_sentiment(request.text)
    return {"sentiment": sentiment}

@app.post("/webhook/event")
async def handle_event(event_data: dict, db: Session = Depends(database.get_db)):
    """
    Endpoint to receive events from a separate indexer or the frontend.
    In a real app, we'd have a background worker listening to the chain.
    """
    # Mock implementation of event handling
    # Expects: { "postId": 1, "author": "0x...", "contentHash": "Qm...", "timestamp": 123 }
    
    # Check if post exists
    existing_post = db.query(models.Post).filter(models.Post.chain_id == event_data.get("postId")).first()
    if existing_post:
        return {"status": "already_indexed"}

    # Fetch content from IPFS (Mock)
    content_data = await ipfs_service.get_json(event_data.get("contentHash"))
    content_text = content_data.get("content", "")

    # Run AI Analysis
    summary = await ai_service.summarize(content_text)
    sentiment = await ai_service.analyze_sentiment(content_text)
    is_spam = await ai_service.detect_spam(content_text)

    new_post = models.Post(
        chain_id=event_data.get("postId"),
        author=event_data.get("author"),
        content_hash=event_data.get("contentHash"),
        content_text=content_text,
        summary=summary,
        sentiment=sentiment,
        is_spam=is_spam
    )
    db.add(new_post)
    db.commit()
    db.refresh(new_post)
    return {"status": "indexed", "post_id": new_post.id}
