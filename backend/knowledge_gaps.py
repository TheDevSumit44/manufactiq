from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from sqlalchemy import Column, String, Integer, Text, DateTime, List, func
from database import get_db, Base
from datetime import datetime
import uuid

router = APIRouter(prefix="/api/knowledge-gaps", tags=["knowledge-gaps"])

class KnowledgeGap(Base):
    """Knowledge gap model"""
    __tablename__ = "knowledge_gaps"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    topic = Column(String, nullable=False)
    machine_code = Column(String, nullable=False)
    operator_questions = Column(String, nullable=False)  # JSON array as string
    retrieved_docs = Column(String, nullable=False)  # JSON array as string
    classification = Column(String, nullable=True)  # needs_doc, outdated, out_of_scope, invalid_machine, retrieval_failure
    status = Column(String, default="Pending")  # Pending, Resolved, In Progress
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    resolved_by = Column(String, nullable=True)
    resolved_at = Column(DateTime, nullable=True)

@router.get("/")
async def get_knowledge_gaps(
    skip: int = Query(0, ge=0),
    limit: int = Query(10, ge=1, le=100),
    status: str = Query(None),
    machine_code: str = Query(None),
    db: Session = Depends(get_db)
):
    """Get knowledge gaps with filtering"""
    query = db.query(KnowledgeGap)
    
    if status:
        query = query.filter(KnowledgeGap.status == status)
    if machine_code:
        query = query.filter(KnowledgeGap.machine_code == machine_code)
    
    total = query.count()
    gaps = query.order_by(KnowledgeGap.created_at.desc()).offset(skip).limit(limit).all()
    
    return {
        "total": total,
        "gaps": gaps,
        "skip": skip,
        "limit": limit
    }

@router.get("/{gap_id}")
async def get_knowledge_gap(gap_id: str, db: Session = Depends(get_db)):
    """Get single knowledge gap"""
    gap = db.query(KnowledgeGap).filter(KnowledgeGap.id == gap_id).first()
    if not gap:
        raise HTTPException(status_code=404, detail="Knowledge gap not found")
    return gap

@router.post("/{gap_id}/classify")
async def classify_gap(
    gap_id: str,
    classification: str = Query(...),
    db: Session = Depends(get_db)
):
    """Classify a knowledge gap"""
    valid_classifications = [
        "needs_doc", "outdated", "out_of_scope", 
        "invalid_machine", "retrieval_failure"
    ]
    
    if classification not in valid_classifications:
        raise HTTPException(status_code=400, detail="Invalid classification")
    
    gap = db.query(KnowledgeGap).filter(KnowledgeGap.id == gap_id).first()
    if not gap:
        raise HTTPException(status_code=404, detail="Knowledge gap not found")
    
    gap.classification = classification
    gap.updated_at = datetime.utcnow()
    db.commit()
    db.refresh(gap)
    
    return gap

@router.post("/{gap_id}/reindex")
async def reindex_gap(gap_id: str, db: Session = Depends(get_db)):
    """Trigger re-indexing for a gap"""
    gap = db.query(KnowledgeGap).filter(KnowledgeGap.id == gap_id).first()
    if not gap:
        raise HTTPException(status_code=404, detail="Knowledge gap not found")
    
    gap.status = "In Progress"
    gap.updated_at = datetime.utcnow()
    db.commit()
    
    # In production, this would trigger a background task to re-index documents
    return {
        "message": "Re-indexing started",
        "gap_id": gap_id,
        "status": "In Progress"
    }

@router.patch("/{gap_id}/resolve")
async def resolve_gap(
    gap_id: str,
    resolved_by: str = Query(...),
    db: Session = Depends(get_db)
):
    """Mark knowledge gap as resolved"""
    gap = db.query(KnowledgeGap).filter(KnowledgeGap.id == gap_id).first()
    if not gap:
        raise HTTPException(status_code=404, detail="Knowledge gap not found")
    
    gap.status = "Resolved"
    gap.resolved_by = resolved_by
    gap.resolved_at = datetime.utcnow()
    gap.updated_at = datetime.utcnow()
    db.commit()
    db.refresh(gap)
    
    return gap

@router.get("/stats/summary")
async def get_gap_stats(db: Session = Depends(get_db)):
    """Get knowledge gap statistics"""
    total = db.query(KnowledgeGap).count()
    pending = db.query(KnowledgeGap).filter(KnowledgeGap.status == "Pending").count()
    resolved = db.query(KnowledgeGap).filter(KnowledgeGap.status == "Resolved").count()
    
    return {
        "total_gaps": total,
        "pending": pending,
        "resolved": resolved,
        "in_progress": total - pending - resolved
    }
