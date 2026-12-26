from fastapi import FastAPI, Depends, UploadFile, File, HTTPException, Query, status
import os
import asyncio
from dotenv import load_dotenv
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import Optional

# Load environment variables
load_dotenv()

# Database imports
from database import engine, get_db, Base

# Model imports
from models import Document, DocumentVersion

# Service imports
from services import DocumentService
from rag_service import RAGService

# Optional Firestore service (may not be installed)
try:
    from firestore_service import FirestoreService
    FIRESTORE_AVAILABLE = True
except ImportError:
    FIRESTORE_AVAILABLE = False
    class FirestoreService:  # Stub if not available
        @staticmethod
        def save_feedback(*args, **kwargs):
            return True

# Auth imports
from email_roles import get_allowed_role_for_email
from role_validator import get_user_role

# Router imports
from knowledge_gaps import router as kg_router
from feedback import router as feedback_router
from escalations_routes import router as escalation_router

# Schema imports
from schemas import (
    DocumentUploadResponse,
    DocumentResponse,
    DocumentListResponse,
    DocumentUpdateRequest,
    VersionRollbackRequest,
    ProcessingStatus,
    DocumentVersionResponse,
    EngineerDocumentUploadRequest,
    MachineInfo,
    ChatRequest
)

# Create all database tables
Base.metadata.create_all(bind=engine)

# Initialize FastAPI app
app = FastAPI(title="ManufactIQ Backend", version="1.0.0")

# Add CORS middleware to allow frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3001", "http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(kg_router)
app.include_router(feedback_router)
app.include_router(escalation_router)


# ====== AUTH ENDPOINTS ======

class ValidateEmailRoleRequest(BaseModel):
    email: str
    role: str

class GetUserRoleRequest(BaseModel):
    email: str

@app.post("/api/auth/validate-email-role")
async def validate_email_role(
    request: ValidateEmailRoleRequest,
    db: Session = Depends(get_db)
):
    """
    Validate that an email is authorized for the requested role.
    
    Rules:
    - If email in ADMIN_EMAILS: can ONLY login as admin
    - If email in ENGINEER_EMAILS: can ONLY login as engineer
    - Any other email: can ONLY login as operator
    """
    email = request.email.lower().strip()
    role = request.role.lower().strip()
    
    # Get the allowed role for this email
    allowed_role = get_allowed_role_for_email(email)
    
    # Check if requested role matches allowed role
    if role != allowed_role:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail=f"Email '{email}' can only access as '{allowed_role}', not '{role}'."
        )
    
    return {
        "email": email,
        "role": allowed_role,
        "authorized": True
    }

@app.post("/api/auth/get-user-role")
async def get_user_role_endpoint(
    request: GetUserRoleRequest,
    db: Session = Depends(get_db)
):
    """
    Get the assigned role for a user's email.
    
    Rules:
    - If email in ADMIN_EMAILS: returns "admin"
    - If email in ENGINEER_EMAILS: returns "engineer"
    - Any other email: returns "operator"
    
    Everyone can login. Used during Google login to fetch the correct role.
    """
    email = request.email.lower().strip()
    
    # Get the allowed role for this email
    allowed_role = get_allowed_role_for_email(email)
    
    return {
        "email": email,
        "role": allowed_role
    }

@app.get("/api/auth/email-whitelist")
async def get_email_whitelist(db: Session = Depends(get_db)):
    """
    Get the email whitelist (admin endpoint).
    Consider adding authentication to this in production.
    """
    from email_roles import get_allowed_roles
    return {"whitelist": get_allowed_roles()}


# Health check endpoint
@app.get("/health")
async def health_check():
    return {"status": "ok", "version": "1.0.0"}


# Document Upload Endpoints
@app.post("/api/documents/upload", response_model=DocumentUploadResponse)
async def upload_document(
    file: UploadFile = File(...),
    machine_code: str = Query(None),
    created_by: str = Query("Engineer"),
    db: Session = Depends(get_db)
):
    """Upload a new document"""
    try:
        # Validate file
        is_valid, error_msg = DocumentService.validate_file(file)
        if not is_valid:
            raise HTTPException(status_code=400, detail=error_msg)

        # Save file and create document
        document = await DocumentService.save_upload_file(file, db, created_by, machine_code)

        # Start processing asynchronously (in production, use a task queue)
        import asyncio
        asyncio.create_task(DocumentService.process_document(document.id, db))

        return DocumentUploadResponse(
            id=document.id,
            original_filename=document.original_filename,
            status=document.status,
            processing_progress=document.processing_progress,
            created_at=document.created_at
        )

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# Get all documents
@app.get("/api/documents", response_model=list[DocumentListResponse])
async def get_documents(
    skip: int = Query(0, ge=0),
    limit: int = Query(10, ge=1, le=100),
    machine_code: str = Query(None),
    db: Session = Depends(get_db)
):
    """Get list of documents with pagination"""
    try:
        documents = DocumentService.get_documents(db, skip=skip, limit=limit, machine_code=machine_code)
        
        result = []
        for doc in documents:
            version_count = db.query(DocumentVersion).filter(
                DocumentVersion.document_id == doc.id
            ).count()
            
            result.append(DocumentListResponse(
                id=doc.id,
                original_filename=doc.original_filename,
                file_type=doc.file_type,
                file_size=doc.file_size,
                machine_code=doc.machine_code,
                category=doc.category,
                status=doc.status,
                processing_progress=doc.processing_progress,
                created_by=doc.created_by,
                created_at=doc.created_at,
                version_count=version_count
            ))
        
        return result

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# Get single document with full details
@app.get("/api/documents/{document_id}", response_model=DocumentResponse)
async def get_document(document_id: str, db: Session = Depends(get_db)):
    """Get document details with version history"""
    try:
        document = DocumentService.get_document(document_id, db)
        if not document:
            raise HTTPException(status_code=404, detail="Document not found")

        return DocumentResponse.from_orm(document)

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# Update document metadata
@app.patch("/api/documents/{document_id}", response_model=DocumentResponse)
async def update_document(
    document_id: str,
    update_data: DocumentUpdateRequest,
    db: Session = Depends(get_db)
):
    """Update document metadata"""
    try:
        document = DocumentService.get_document(document_id, db)
        if not document:
            raise HTTPException(status_code=404, detail="Document not found")

        if update_data.machine_code:
            document.machine_code = update_data.machine_code
        if update_data.category:
            document.category = update_data.category
        if update_data.description:
            document.description = update_data.description

        db.commit()
        db.refresh(document)

        return DocumentResponse.from_orm(document)

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# Get document processing status
@app.get("/api/documents/{document_id}/status", response_model=ProcessingStatus)
async def get_processing_status(document_id: str, db: Session = Depends(get_db)):
    """Get real-time processing status of a document"""
    try:
        document = DocumentService.get_document(document_id, db)
        if not document:
            raise HTTPException(status_code=404, detail="Document not found")

        return ProcessingStatus(
            id=document.id,
            status=document.status,
            processing_progress=document.processing_progress,
            error_message=document.error_message
        )

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# Get document version history
@app.get("/api/documents/{document_id}/versions")
async def get_version_history(document_id: str, db: Session = Depends(get_db)):
    """Get version history for a document"""
    try:
        document = DocumentService.get_document(document_id, db)
        if not document:
            raise HTTPException(status_code=404, detail="Document not found")

        versions = db.query(DocumentVersion).filter(
            DocumentVersion.document_id == document_id
        ).order_by(DocumentVersion.version_number.desc()).all()

        return [
            {
                "id": v.id,
                "version_number": v.version_number,
                "created_by": v.created_by,
                "created_at": v.created_at,
                "is_current": v.is_current,
                "change_summary": v.change_summary,
                "file_size": v.file_size
            }
            for v in versions
        ]

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# Rollback to previous version
@app.post("/api/documents/{document_id}/rollback", response_model=DocumentResponse)
async def rollback_document(
    document_id: str,
    rollback_data: VersionRollbackRequest,
    created_by: str = Query("Engineer"),
    db: Session = Depends(get_db)
):
    """Rollback document to a previous version"""
    try:
        new_version = await DocumentService.rollback_version(
            document_id,
            rollback_data.version_id,
            rollback_data.change_summary,
            db,
            created_by
        )

        document = DocumentService.get_document(document_id, db)
        return DocumentResponse.from_orm(document)

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# Delete document
@app.delete("/api/documents/{document_id}")
async def delete_document(document_id: str, db: Session = Depends(get_db)):
    """Delete a document and all its versions"""
    try:
        success = DocumentService.delete_document(document_id, db)
        if not success:
            raise HTTPException(status_code=404, detail="Document not found")

        return {"message": "Document deleted successfully", "id": document_id}

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# ====== DOCUMENT RE-INDEXING ENDPOINT ======

class ReIndexRequest(BaseModel):
    document_id: str

class ReIndexResponse(BaseModel):
    document_id: str
    status: str
    message: str

@app.post("/api/documents/{document_id}/reindex", response_model=ReIndexResponse)
async def reindex_document(
    document_id: str,
    db: Session = Depends(get_db)
):
    """
    Re-index an already uploaded document.
    Use this when manual has been updated and you want fresh answers.
    
    Flow:
    1. Finds the document
    2. Marks it as "reprocessing"
    3. Deletes old indices (FAISS + BM25)
    4. Re-processes the PDF
    5. Generates new indices
    6. Updates status to "indexed"
    
    Result: Next queries will use updated manual
    """
    try:
        document = db.query(Document).filter(Document.id == document_id).first()
        if not document:
            raise HTTPException(status_code=404, detail="Document not found")
        
        # Update status
        document.status = "reprocessing"
        document.is_indexed = False
        document.processing_progress = 0.0
        db.commit()
        
        # Trigger async re-processing
        asyncio.create_task(DocumentService.process_document(document_id, db))
        
        return ReIndexResponse(
            document_id=document_id,
            status="reprocessing",
            message="Document queued for re-indexing. Fresh indices will be ready in 5-15 seconds."
        )
        
    except HTTPException:
        raise
    except Exception as e:
        print(f"Error re-indexing document: {e}")
        raise HTTPException(status_code=500, detail=str(e))


# ====== ENGINEER-ONLY DOCUMENT MANAGEMENT ======

@app.post("/api/documents/upload-engineer", response_model=DocumentUploadResponse)
async def upload_document_engineer(
    file: UploadFile = File(...),
    machine_type: str = Query(..., description="Machine type"),
    machine_name: str = Query(..., description="Machine name"),
    machine_info: Optional[str] = Query(None, description="Machine info"),
    category: str = Query("operation_guide", description="Document category"),
    description: Optional[str] = Query(None, description="Document description"),
    created_by: str = Query("Engineer", description="Created by"),
    db: Session = Depends(get_db),
):
    """
    Engineer-only endpoint to upload and categorize machine manuals.
    """
    try:
        # Validate file
        is_valid, error_msg = DocumentService.validate_file(file)
        if not is_valid:
            raise HTTPException(status_code=400, detail=error_msg)

        # Save file and create document with metadata
        document = await DocumentService.save_upload_file(
            file, db, created_by, machine_code=None
        )
        
        # Update with engineer-provided metadata
        document.machine_type = machine_type
        document.machine_name = machine_name
        document.machine_info = machine_info
        document.category = category
        document.description = description
        db.commit()
        db.refresh(document)

        # Start processing asynchronously
        asyncio.create_task(DocumentService.process_document(document.id, db))

        return DocumentUploadResponse(
            id=document.id,
            original_filename=document.original_filename,
            status=document.status,
            processing_progress=document.processing_progress,
            created_at=document.created_at
        )

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/machines")
async def get_available_machines(db: Session = Depends(get_db)):
    """
    Get list of all unique machines with documents.
    Used by operators to select which machine's manual to query.
    
    Returns: List of machines with document counts
    """
    try:
        # Get all unique machine types and names
        machines = db.query(
            Document.machine_type,
            Document.machine_name
        ).filter(
            Document.is_indexed == True,
            Document.status == "indexed"
        ).distinct().all()
        
        result = []
        for machine_type, machine_name in machines:
            if machine_type:  # Only include documents with machine_type set
                doc_count = db.query(Document).filter(
                    Document.machine_type == machine_type,
                    Document.machine_name == machine_name,
                    Document.is_indexed == True,
                    Document.status == "indexed"
                ).count()
                
                result.append({
                    "machine_type": machine_type,
                    "machine_name": machine_name,
                    "document_count": doc_count
                })
        
        return {"machines": result}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/documents-by-machine")
async def get_documents_by_machine(
    machine_type: str = Query(...),
    machine_name: str = Query(...),
    db: Session = Depends(get_db)
):
    """
    Get all documents for a specific machine.
    Used by operators to see available manuals before querying.
    """
    try:
        documents = db.query(Document).filter(
            Document.machine_type == machine_type,
            Document.machine_name == machine_name,
            Document.is_indexed == True,
            Document.status == "indexed"
        ).all()
        
        result = []
        for doc in documents:
            result.append({
                "id": doc.id,
                "filename": doc.original_filename,
                "category": doc.category,
                "description": doc.description,
                "machine_info": doc.machine_info,
                "created_by": doc.created_by,
                "created_at": doc.created_at
            })
        
        return {"documents": result, "total": len(result)}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# ====== RAG CHAT ENDPOINTS ======

class ChatRequest(BaseModel):
    query: str
    document_id: str
    machine_type: Optional[str] = None  # Optional for filtering
    machine_name: Optional[str] = None  # Optional for filtering

class ChatResponse(BaseModel):
    answer: str
    confidence: float
    sources: list
    chunks_used: int
    model: str

@app.post("/api/chat")
async def chat_with_manual(
    request: ChatRequest,
    db: Session = Depends(get_db)
):
    """
    Chat with CNC machine manual using RAG
    
    Flow:
    1. Retrieve relevant chunks from manual
    2. Rerank with cross-encoder
    3. Generate answer using Groq
    
    Request:
    {
        "query": "What should I do for E-404 error?",
        "document_id": "uuid-of-manual",
        "machine_type": "CNC Lathe",  # Optional, for filtering
        "machine_name": "Faas CNC Lathe"  # Optional, for filtering
    }
    """
    try:
        # Verify document exists and is indexed
        document = db.query(Document).filter(Document.id == request.document_id).first()
        if not document:
            raise HTTPException(status_code=404, detail="Document not found")
        
        if not document.is_indexed:
            raise HTTPException(
                status_code=400,
                detail="Document is still being indexed. Please try again in a moment."
            )
        
        # Verify machine type matches if provided (normalize for comparison)
        request_machine_type = (request.machine_type or "").strip().lower()
        doc_machine_type = (document.machine_type or "").strip().lower()
        
        if request_machine_type and doc_machine_type and request_machine_type != doc_machine_type:
            raise HTTPException(
                status_code=400,
                detail=f"Machine type mismatch. Document is for {document.machine_type}"
            )
        
        # Run RAG pipeline
        response = await RAGService.chat(
            request.query,
            request.document_id,
            document.machine_type or "unknown"
        )
        
        return response
        
    except HTTPException:
        raise
    except Exception as e:
        print(f"Error in chat endpoint: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/documents/{document_id}/is-indexed")
async def check_indexing_status(document_id: str, db: Session = Depends(get_db)):
    """Check if document is indexed and ready for RAG queries"""
    try:
        document = db.query(Document).filter(Document.id == document_id).first()
        if not document:
            raise HTTPException(status_code=404, detail="Document not found")
        
        return {
            "document_id": document_id,
            "is_indexed": document.is_indexed,
            "num_chunks": document.num_chunks,
            "embedding_dim": document.embedding_dim,
            "status": document.status,
            "progress": document.processing_progress
        }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# ====== FEEDBACK ENDPOINT ======

class FeedbackRequest(BaseModel):
    chat_id: str
    operator_uid: str
    document_id: str
    machine_type: str
    machine_name: str
    rating: str  # 'helpful', 'unhelpful', 'escalated'

@app.post("/api/feedback")
async def submit_feedback(
    request: FeedbackRequest,
    db: Session = Depends(get_db)
):
    """
    Submit feedback on an AI response.
    Saves to Firestore and updates analytics.
    
    Request:
    {
        "chat_id": "uuid",
        "operator_uid": "firebase-uid",
        "document_id": "uuid",
        "machine_type": "CNC Lathe",
        "machine_name": "Faas CNC Lathe",
        "rating": "helpful|unhelpful|escalated"
    }
    """
    try:
        # Validate rating
        if request.rating not in ['helpful', 'unhelpful', 'escalated']:
            raise HTTPException(
                status_code=400,
                detail="Rating must be 'helpful', 'unhelpful', or 'escalated'"
            )
        
        # Save to Firestore
        success = FirestoreService.save_feedback(
            request.chat_id,
            request.operator_uid,
            request.document_id,
            request.machine_type,
            request.machine_name,
            request.rating
        )
        
        if not success:
            raise HTTPException(status_code=500, detail="Failed to save feedback")
        
        return {
            "success": True,
            "message": f"Feedback recorded as {request.rating}",
            "chat_id": request.chat_id
        }
        
    except HTTPException:
        raise
    except Exception as e:
        print(f"Error submitting feedback: {e}")
        raise HTTPException(status_code=500, detail=str(e))


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
