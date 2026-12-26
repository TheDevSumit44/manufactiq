from sqlalchemy import Column, Integer, String, Text, DateTime, Boolean, Float, ForeignKey
from sqlalchemy.orm import relationship
from database import Base
from datetime import datetime
import uuid

class Document(Base):
    """Document model for storing uploaded files"""
    __tablename__ = "documents"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    filename = Column(String, nullable=False)
    original_filename = Column(String, nullable=False)
    file_path = Column(String, nullable=False)
    file_size = Column(Integer, nullable=False)
    file_type = Column(String, nullable=False)  # pdf, docx, txt, etc.
    
    # Metadata
    machine_code = Column(String, nullable=True)  # CNC-04, CNC-07, etc.
    machine_type = Column(String, nullable=True)  # CNC Lathe, CNC Mill, 3D Printer, etc.
    machine_name = Column(String, nullable=True)  # Faas CNC Lathe, Haas Mini Mill, etc.
    machine_info = Column(Text, nullable=True)  # Basic specs, model number, etc.
    category = Column(String, nullable=True)  # maintenance_manual, operation_guide, etc.
    description = Column(Text, nullable=True)
    
    # Processing status
    status = Column(String, default="processing")  # processing, indexed, failed
    processing_progress = Column(Float, default=0.0)  # 0-100
    error_message = Column(Text, nullable=True)
    
    # RAG indexing
    is_indexed = Column(Boolean, default=False)  # For RAG retrieval
    num_chunks = Column(Integer, nullable=True)  # Number of text chunks
    embedding_dim = Column(Integer, nullable=True)  # Embedding dimension
    
    # Timestamps
    created_by = Column(String, nullable=False)  # username/engineer name
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relationships
    versions = relationship("DocumentVersion", back_populates="document", cascade="all, delete-orphan")
    knowledge_entries = relationship("KnowledgeEntry", back_populates="document", cascade="all, delete-orphan")

    def __repr__(self):
        return f"<Document {self.id}: {self.original_filename}>"


class DocumentVersion(Base):
    """Track document versions for rollback and history"""
    __tablename__ = "document_versions"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    document_id = Column(String, ForeignKey("documents.id"), nullable=False)
    
    version_number = Column(Integer, nullable=False)
    filename = Column(String, nullable=False)
    file_path = Column(String, nullable=False)
    file_size = Column(Integer, nullable=False)
    
    # Changes summary
    change_summary = Column(Text, nullable=True)  # e.g., "Updated thermal compensation section"
    
    # Timestamps
    created_by = Column(String, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    is_current = Column(Boolean, default=False)
    
    # Relationships
    document = relationship("Document", back_populates="versions")

    def __repr__(self):
        return f"<DocumentVersion {self.document_id} v{self.version_number}>"


class KnowledgeEntry(Base):
    """Indexed knowledge entries extracted from documents"""
    __tablename__ = "knowledge_entries"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    document_id = Column(String, ForeignKey("documents.id"), nullable=False)
    
    # Content
    title = Column(String, nullable=False)
    content = Column(Text, nullable=False)
    keywords = Column(String, nullable=True)  # comma-separated
    
    # Metadata
    page_number = Column(Integer, nullable=True)
    section = Column(String, nullable=True)
    
    # Relationships
    document = relationship("Document", back_populates="knowledge_entries")
    created_at = Column(DateTime, default=datetime.utcnow)

    def __repr__(self):
        return f"<KnowledgeEntry {self.id}: {self.title}>"
