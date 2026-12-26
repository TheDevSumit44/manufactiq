from pydantic import BaseModel
from datetime import datetime
from typing import Optional, List

# Document schemas
class DocumentVersionResponse(BaseModel):
    id: str
    version_number: int
    created_by: str
    created_at: datetime
    is_current: bool
    change_summary: Optional[str] = None
    file_size: int

    class Config:
        from_attributes = True


class DocumentResponse(BaseModel):
    id: str
    filename: str
    original_filename: str
    file_size: int
    file_type: str
    machine_code: Optional[str] = None
    machine_type: Optional[str] = None
    machine_name: Optional[str] = None
    machine_info: Optional[str] = None
    category: Optional[str] = None
    description: Optional[str] = None
    status: str
    processing_progress: float
    created_by: str
    created_at: datetime
    updated_at: datetime
    versions: List[DocumentVersionResponse] = []

    class Config:
        from_attributes = True


class DocumentUploadResponse(BaseModel):
    id: str
    original_filename: str
    status: str
    processing_progress: float
    created_at: datetime

    class Config:
        from_attributes = True


class DocumentListResponse(BaseModel):
    id: str
    original_filename: str
    file_type: str
    file_size: int
    machine_code: Optional[str] = None
    machine_type: Optional[str] = None
    machine_name: Optional[str] = None
    category: Optional[str] = None
    status: str
    processing_progress: float
    created_by: str
    created_at: datetime
    version_count: int

    class Config:
        from_attributes = True


class DocumentUpdateRequest(BaseModel):
    machine_code: Optional[str] = None
    machine_type: Optional[str] = None
    machine_name: Optional[str] = None
    machine_info: Optional[str] = None
    category: Optional[str] = None
    description: Optional[str] = None


class EngineerDocumentUploadRequest(BaseModel):
    machine_type: str  # CNC Lathe, CNC Mill, etc.
    machine_name: str  # Faas CNC Lathe, Haas Mini Mill, etc.
    machine_info: Optional[str] = None  # Basic specs
    category: Optional[str] = "operation_guide"  # maintenance_manual, operation_guide, etc.
    description: Optional[str] = None


class MachineInfo(BaseModel):
    machine_type: str
    machine_name: str
    document_count: int
    
    class Config:
        from_attributes = True


class ChatRequest(BaseModel):
    query: str  # The user's question
    document_id: str  # ID of the document to query
    machine_type: Optional[str] = None  # Machine type filter
    machine_name: Optional[str] = None  # Machine name filter


class VersionRollbackRequest(BaseModel):
    version_id: str
    change_summary: str


# Processing status schemas
class ProcessingStatus(BaseModel):
    id: str
    status: str
    processing_progress: float
    error_message: Optional[str] = None

    class Config:
        from_attributes = True
