from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from sqlalchemy import Column, String, Integer, Text, DateTime, Float
from database import get_db, Base
from datetime import datetime
import uuid

router = APIRouter(prefix="/api/feedback", tags=["feedback"])

class Feedback(Base):
    """User feedback on AI Assistant responses"""
    __tablename__ = "feedback"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    question = Column(Text, nullable=False)
    answer = Column(Text, nullable=False)
    rating = Column(Integer, nullable=False)  # 1-5 stars
    feedback_type = Column(String, nullable=False)  # helpful, not_helpful, escalated
    classification = Column(String, nullable=True)  # correct, incomplete, incorrect_retrieval, etc.
    comment = Column(Text, nullable=True)
    operator = Column(String, nullable=False)
    machine_code = Column(String, nullable=True)
    
    # Retrieved evidence
    retrieved_docs = Column(String, nullable=True)  # JSON array as string
    
    # Engineer review
    engineer_notes = Column(Text, nullable=True)
    reviewed_by = Column(String, nullable=True)
    review_status = Column(String, default="Pending")  # Pending, Reviewed, Acknowledged
    
    created_at = Column(DateTime, default=datetime.utcnow)
    reviewed_at = Column(DateTime, nullable=True)

@router.get("/")
async def get_feedback(
    skip: int = Query(0, ge=0),
    limit: int = Query(10, ge=1, le=100),
    feedback_type: str = Query(None),
    rating_min: int = Query(None),
    rating_max: int = Query(None),
    db: Session = Depends(get_db)
):
    """Get feedback with filtering"""
    query = db.query(Feedback)
    
    if feedback_type:
        query = query.filter(Feedback.feedback_type == feedback_type)
    if rating_min:
        query = query.filter(Feedback.rating >= rating_min)
    if rating_max:
        query = query.filter(Feedback.rating <= rating_max)
    
    total = query.count()
    feedback = query.order_by(Feedback.created_at.desc()).offset(skip).limit(limit).all()
    
    return {
        "total": total,
        "feedback": feedback,
        "skip": skip,
        "limit": limit
    }

@router.get("/{feedback_id}")
async def get_feedback_detail(feedback_id: str, db: Session = Depends(get_db)):
    """Get single feedback with full details"""
    feedback = db.query(Feedback).filter(Feedback.id == feedback_id).first()
    if not feedback:
        raise HTTPException(status_code=404, detail="Feedback not found")
    return feedback

@router.post("/")
async def create_feedback(
    question: str = Query(...),
    answer: str = Query(...),
    rating: int = Query(..., ge=1, le=5),
    feedback_type: str = Query(...),
    operator: str = Query(...),
    comment: str = Query(None),
    machine_code: str = Query(None),
    db: Session = Depends(get_db)
):
    """Create new feedback"""
    if feedback_type not in ["helpful", "not_helpful", "escalated"]:
        raise HTTPException(status_code=400, detail="Invalid feedback type")
    
    feedback = Feedback(
        question=question,
        answer=answer,
        rating=rating,
        feedback_type=feedback_type,
        operator=operator,
        comment=comment,
        machine_code=machine_code
    )
    
    db.add(feedback)
    db.commit()
    db.refresh(feedback)
    
    return feedback

@router.patch("/{feedback_id}/review")
async def review_feedback(
    feedback_id: str,
    classification: str = Query(...),
    engineer_notes: str = Query(None),
    reviewed_by: str = Query(...),
    db: Session = Depends(get_db)
):
    """Submit feedback review"""
    valid_classifications = [
        "correct_answer", "incomplete_answer", "incorrect_retrieval",
        "incorrect_citation", "outdated_documentation", "out_of_scope"
    ]
    
    if classification not in valid_classifications:
        raise HTTPException(status_code=400, detail="Invalid classification")
    
    feedback = db.query(Feedback).filter(Feedback.id == feedback_id).first()
    if not feedback:
        raise HTTPException(status_code=404, detail="Feedback not found")
    
    feedback.classification = classification
    feedback.engineer_notes = engineer_notes
    feedback.reviewed_by = reviewed_by
    feedback.review_status = "Reviewed"
    feedback.reviewed_at = datetime.utcnow()
    
    db.commit()
    db.refresh(feedback)
    
    return feedback

@router.get("/stats/summary")
async def get_feedback_stats(db: Session = Depends(get_db)):
    """Get feedback statistics"""
    total = db.query(Feedback).count()
    helpful = db.query(Feedback).filter(Feedback.feedback_type == "helpful").count()
    not_helpful = db.query(Feedback).filter(Feedback.feedback_type == "not_helpful").count()
    escalated = db.query(Feedback).filter(Feedback.feedback_type == "escalated").count()
    
    # Calculate average rating
    avg_rating_result = db.query(func.avg(Feedback.rating)).scalar()
    avg_rating = float(avg_rating_result) if avg_rating_result else 0
    
    return {
        "total_feedback": total,
        "helpful": helpful,
        "not_helpful": not_helpful,
        "escalated": escalated,
        "average_rating": round(avg_rating, 2)
    }
