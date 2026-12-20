const API_BASE_URL = "http://localhost:8000/api";

export interface Document {
  id: string;
  original_filename: string;
  file_type: string;
  file_size: number;
  machine_code?: string;
  category?: string;
  status: string;
  processing_progress: number;
  created_by: string;
  created_at: string;
  version_count: number;
}

export interface DocumentDetail {
  id: string;
  filename: string;
  original_filename: string;
  file_size: number;
  file_type: string;
  machine_code?: string;
  category?: string;
  description?: string;
  status: string;
  processing_progress: number;
  created_by: string;
  created_at: string;
  updated_at: string;
  versions: DocumentVersion[];
}

export interface DocumentVersion {
  id: string;
  version_number: number;
  created_by: string;
  created_at: string;
  is_current: boolean;
  change_summary?: string;
  file_size: number;
}

export interface ProcessingStatus {
  id: string;
  status: string;
  processing_progress: number;
  error_message?: string;
}

class DocumentAPI {
  /**
   * Upload a new document
   */
  static async uploadDocument(
    file: File,
    machineCode?: string,
    createdBy: string = "Engineer"
  ): Promise<Document> {
    const formData = new FormData();
    formData.append("file", file);

    const params = new URLSearchParams();
    if (machineCode) params.append("machine_code", machineCode);
    params.append("created_by", createdBy);

    const response = await fetch(
      `${API_BASE_URL}/documents/upload?${params.toString()}`,
      {
        method: "POST",
        body: formData,
      }
    );

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || "Upload failed");
    }

    return response.json();
  }

  /**
   * Get all documents
   */
  static async getDocuments(
    skip: number = 0,
    limit: number = 10,
    machineCode?: string
  ): Promise<Document[]> {
    const params = new URLSearchParams();
    params.append("skip", skip.toString());
    params.append("limit", limit.toString());
    if (machineCode) params.append("machine_code", machineCode);

    const response = await fetch(
      `${API_BASE_URL}/documents?${params.toString()}`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch documents");
    }

    return response.json();
  }

  /**
   * Get document details
   */
  static async getDocument(documentId: string): Promise<DocumentDetail> {
    const response = await fetch(`${API_BASE_URL}/documents/${documentId}`);

    if (!response.ok) {
      throw new Error("Failed to fetch document");
    }

    return response.json();
  }

  /**
   * Get processing status
   */
  static async getProcessingStatus(
    documentId: string
  ): Promise<ProcessingStatus> {
    const response = await fetch(
      `${API_BASE_URL}/documents/${documentId}/status`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch processing status");
    }

    return response.json();
  }

  /**
   * Get version history
   */
  static async getVersionHistory(documentId: string): Promise<DocumentVersion[]> {
    const response = await fetch(
      `${API_BASE_URL}/documents/${documentId}/versions`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch version history");
    }

    return response.json();
  }

  /**
   * Rollback to previous version
   */
  static async rollbackVersion(
    documentId: string,
    versionId: string,
    changeSummary: string,
    createdBy: string = "Engineer"
  ): Promise<DocumentDetail> {
    const params = new URLSearchParams();
    params.append("created_by", createdBy);

    const response = await fetch(
      `${API_BASE_URL}/documents/${documentId}/rollback?${params.toString()}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          version_id: versionId,
          change_summary: changeSummary,
        }),
      }
    );

    if (!response.ok) {
      throw new Error("Failed to rollback version");
    }

    return response.json();
  }

  /**
   * Update document metadata
   */
  static async updateDocument(
    documentId: string,
    data: {
      machine_code?: string;
      category?: string;
      description?: string;
    }
  ): Promise<DocumentDetail> {
    const response = await fetch(`${API_BASE_URL}/documents/${documentId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error("Failed to update document");
    }

    return response.json();
  }

  /**
   * Delete document
   */
  static async deleteDocument(documentId: string): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/documents/${documentId}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error("Failed to delete document");
    }
  }

  /**
   * Check backend health
   */
  static async checkHealth(): Promise<boolean> {
    try {
      const response = await fetch(
        "http://localhost:8000/health"
      );
      return response.ok;
    } catch {
      return false;
    }
  }
}

export default DocumentAPI;
