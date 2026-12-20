import os
import shutil
from pathlib import Path
from datetime import datetime
from fastapi import UploadFile
from sqlalchemy.orm import Session
from models import Document, DocumentVersion, KnowledgeEntry
import uuid

UPLOAD_DIR = os.getenv("UPLOAD_DIR", "./uploads")
ALLOWED_EXTENSIONS = os.getenv("ALLOWED_EXTENSIONS", "pdf,docx,doc,txt,md").split(",")
MAX_FILE_SIZE = int(os.getenv("MAX_FILE_SIZE", 52428800))  # 50MB default

# Ensure upload directory exists
Path(UPLOAD_DIR).mkdir(parents=True, exist_ok=True)


class DocumentService:
    @staticmethod
    def validate_file(file: UploadFile) -> tuple[bool, str]:
        """Validate file before upload"""
        # Check file extension
        file_ext = file.filename.split(".")[-1].lower()
        if file_ext not in ALLOWED_EXTENSIONS:
            return False, f"File type .{file_ext} not allowed. Allowed: {', '.join(ALLOWED_EXTENSIONS)}"
        
        return True, ""

    @staticmethod
    def get_file_type(filename: str) -> str:
        """Extract file type from filename"""
        return filename.split(".")[-1].lower()

    @staticmethod
    async def save_upload_file(file: UploadFile, db: Session, created_by: str, machine_code: str = None) -> Document:
        """Save uploaded file and create document record"""
        try:
            # Generate unique filename
            file_ext = DocumentService.get_file_type(file.filename)
            unique_filename = f"{uuid.uuid4()}.{file_ext}"
            file_path = os.path.join(UPLOAD_DIR, unique_filename)

            # Save file to disk
            contents = await file.read()
            file_size = len(contents)
            
            with open(file_path, "wb") as f:
                f.write(contents)

            # Create document record
            document = Document(
                filename=unique_filename,
                original_filename=file.filename,
                file_path=file_path,
                file_size=file_size,
                file_type=file_ext,
                machine_code=machine_code,
                created_by=created_by,
                status="processing",
                processing_progress=0.0
            )
            db.add(document)
            db.commit()
            db.refresh(document)

            # Create initial version
            version = DocumentVersion(
                document_id=document.id,
                version_number=1,
                filename=unique_filename,
                file_path=file_path,
                file_size=file_size,
                created_by=created_by,
                is_current=True,
                change_summary="Initial upload"
            )
            db.add(version)
            db.commit()

            return document

        except Exception as e:
            raise Exception(f"Error saving file: {str(e)}")

    @staticmethod
    async def process_document(document_id: str, db: Session) -> None:
        """Simulate document processing (indexing)"""
        document = db.query(Document).filter(Document.id == document_id).first()
        if not document:
            return

        try:
            # Step 1: Extract content (10%)
            document.processing_progress = 10.0
            db.commit()
            await DocumentService._simulate_processing_delay(0.5)

            # Step 2: Analyze structure (30%)
            document.processing_progress = 30.0
            db.commit()
            await DocumentService._simulate_processing_delay(0.5)

            # Step 3: Extract knowledge (60%)
            document.processing_progress = 60.0
            db.commit()
            await DocumentService._simulate_processing_delay(0.5)

            # Step 4: Index content (90%)
            document.processing_progress = 90.0
            db.commit()
            await DocumentService._simulate_processing_delay(0.5)

            # Step 5: Complete (100%)
            document.processing_progress = 100.0
            document.status = "indexed"
            db.commit()

        except Exception as e:
            document.status = "failed"
            document.error_message = str(e)
            db.commit()

    @staticmethod
    async def _simulate_processing_delay(seconds: float) -> None:
        """Simulate processing time"""
        import asyncio
        await asyncio.sleep(seconds)

    @staticmethod
    def get_document(document_id: str, db: Session) -> Document:
        """Get document by ID"""
        return db.query(Document).filter(Document.id == document_id).first()

    @staticmethod
    def get_documents(db: Session, skip: int = 0, limit: int = 10, machine_code: str = None) -> list:
        """Get documents with optional filtering"""
        query = db.query(Document)
        
        if machine_code:
            query = query.filter(Document.machine_code == machine_code)
        
        return query.order_by(Document.created_at.desc()).offset(skip).limit(limit).all()

    @staticmethod
    def delete_document(document_id: str, db: Session) -> bool:
        """Delete document and its file"""
        document = db.query(Document).filter(Document.id == document_id).first()
        if not document:
            return False

        try:
            # Delete file from disk
            if os.path.exists(document.file_path):
                os.remove(document.file_path)
            
            # Delete all versions
            db.query(DocumentVersion).filter(DocumentVersion.document_id == document_id).delete()
            
            # Delete document record
            db.delete(document)
            db.commit()
            return True

        except Exception as e:
            db.rollback()
            raise Exception(f"Error deleting document: {str(e)}")

    @staticmethod
    async def rollback_version(document_id: str, version_id: str, change_summary: str, db: Session, created_by: str) -> DocumentVersion:
        """Rollback to a previous version"""
        document = db.query(Document).filter(Document.id == document_id).first()
        if not document:
            raise Exception("Document not found")

        version = db.query(DocumentVersion).filter(DocumentVersion.id == version_id).first()
        if not version:
            raise Exception("Version not found")

        try:
            # Mark current version as not current
            current = db.query(DocumentVersion).filter(
                DocumentVersion.document_id == document_id,
                DocumentVersion.is_current == True
            ).first()
            if current:
                current.is_current = False

            # Get latest version number
            latest_version = db.query(DocumentVersion).filter(
                DocumentVersion.document_id == document_id
            ).order_by(DocumentVersion.version_number.desc()).first()

            # Create new version from rolled-back content
            new_version = DocumentVersion(
                document_id=document_id,
                version_number=latest_version.version_number + 1,
                filename=version.filename,
                file_path=version.file_path,
                file_size=version.file_size,
                created_by=created_by,
                is_current=True,
                change_summary=change_summary
            )
            db.add(new_version)
            db.commit()
            db.refresh(new_version)

            return new_version

        except Exception as e:
            db.rollback()
            raise Exception(f"Error rolling back version: {str(e)}")
