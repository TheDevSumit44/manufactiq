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
    category: Optional[str] = None
    description: Optional[str] = None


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
