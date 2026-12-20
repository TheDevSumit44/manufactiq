from fastapi import FastAPI, Depends, UploadFile, File, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from database import engine, get_db, Base
from models import Document, DocumentVersion
from schemas import (
    DocumentResponse, DocumentUploadResponse, DocumentListResponse,
    ProcessingStatus, VersionRollbackRequest, DocumentUpdateRequest
)
from services import DocumentService
from knowledge_gaps import router as kg_router, KnowledgeGap
from feedback import router as feedback_router, Feedback
from escalations_routes import router as escalation_router, Escalation
import os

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


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
