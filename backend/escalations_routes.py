from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from sqlalchemy import Column, String, Text, DateTime
from database import get_db, Base
from datetime import datetime
import uuid

router = APIRouter(prefix="/api/escalations", tags=["escalations"])

class Escalation(Base):
    """Escalation model for complex issues"""
    __tablename__ = "escalations"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    question = Column(Text, nullable=False)
    machine_code = Column(String, nullable=False)
    operator = Column(String, nullable=False)
    status = Column(String, default="Pending")  # Pending, In Review, Resolved
    engineer_assigned = Column(String, nullable=True)
    priority = Column(String, default="medium")  # low, medium, high
    
    # Context
    retrieved_docs = Column(String, nullable=True)  # JSON array as string
    escalation_reason = Column(Text, nullable=None)
    
    # Resolution
    internal_notes = Column(Text, nullable=True)
    resolution_summary = Column(Text, nullable=True)
    
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    resolved_at = Column(DateTime, nullable=True)

@router.get("/")
async def get_escalations(
    skip: int = Query(0, ge=0),
    limit: int = Query(10, ge=1, le=100),
    status: str = Query(None),
    priority: str = Query(None),
    db: Session = Depends(get_db)
):
    """Get escalations with filtering"""
    query = db.query(Escalation)
    
    if status:
        query = query.filter(Escalation.status == status)
    if priority:
        query = query.filter(Escalation.priority == priority)
    
    total = query.count()
    escalations = query.order_by(Escalation.created_at.desc()).offset(skip).limit(limit).all()
    
    return {
        "total": total,
        "escalations": escalations,
        "skip": skip,
        "limit": limit
    }

@router.get("/{escalation_id}")
async def get_escalation(escalation_id: str, db: Session = Depends(get_db)):
    """Get single escalation with full details"""
    escalation = db.query(Escalation).filter(Escalation.id == escalation_id).first()
    if not escalation:
        raise HTTPException(status_code=404, detail="Escalation not found")
    return escalation

@router.post("/")
async def create_escalation(
    question: str = Query(...),
    machine_code: str = Query(...),
    operator: str = Query(...),
    escalation_reason: str = Query(None),
    priority: str = Query("medium"),
    db: Session = Depends(get_db)
):
    """Create new escalation"""
    if priority not in ["low", "medium", "high"]:
        raise HTTPException(status_code=400, detail="Invalid priority")
    
    escalation = Escalation(
        question=question,
        machine_code=machine_code,
        operator=operator,
        escalation_reason=escalation_reason,
        priority=priority
    )
    
    db.add(escalation)
    db.commit()
    db.refresh(escalation)
    
    return escalation

@router.patch("/{escalation_id}/notes")
async def update_escalation_notes(
    escalation_id: str,
    internal_notes: str = Query(...),
    db: Session = Depends(get_db)
):
    """Update internal notes for escalation"""
    escalation = db.query(Escalation).filter(Escalation.id == escalation_id).first()
    if not escalation:
        raise HTTPException(status_code=404, detail="Escalation not found")
    
    escalation.internal_notes = internal_notes
    escalation.updated_at = datetime.utcnow()
    db.commit()
    db.refresh(escalation)
    
    return escalation

@router.patch("/{escalation_id}/status")
async def update_escalation_status(
    escalation_id: str,
    status: str = Query(...),
    engineer_assigned: str = Query(None),
    resolution_summary: str = Query(None),
    db: Session = Depends(get_db)
):
    """Update escalation status"""
    if status not in ["Pending", "In Review", "Resolved"]:
        raise HTTPException(status_code=400, detail="Invalid status")
    
    escalation = db.query(Escalation).filter(Escalation.id == escalation_id).first()
    if not escalation:
        raise HTTPException(status_code=404, detail="Escalation not found")
    
    escalation.status = status
    if engineer_assigned:
        escalation.engineer_assigned = engineer_assigned
    if resolution_summary:
        escalation.resolution_summary = resolution_summary
    if status == "Resolved":
        escalation.resolved_at = datetime.utcnow()
    
    escalation.updated_at = datetime.utcnow()
    db.commit()
    db.refresh(escalation)
    
    return escalation

@router.get("/stats/summary")
async def get_escalation_stats(db: Session = Depends(get_db)):
    """Get escalation statistics"""
    total = db.query(Escalation).count()
    pending = db.query(Escalation).filter(Escalation.status == "Pending").count()
    in_review = db.query(Escalation).filter(Escalation.status == "In Review").count()
    resolved = db.query(Escalation).filter(Escalation.status == "Resolved").count()
    
    high_priority = db.query(Escalation).filter(Escalation.priority == "high").count()
    
    return {
        "total_escalations": total,
        "pending": pending,
        "in_review": in_review,
        "resolved": resolved,
        "high_priority": high_priority
    }
