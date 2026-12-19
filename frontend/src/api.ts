import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:8000";

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 60000,
  headers: {
    "Content-Type": "application/json",
  },
});

export interface AskResponse {
  abstained: boolean;
  answer: string;
  safety_verbatim: string | null;
  citation: string;
  raw_excerpt: string;
  sources: Array<{
    doc: string;
    page: number;
    section: string;
    version: string;
    rerank_score: number;
  }>;
  query_log_id: number;
}

export interface HealthResponse {
  status: string;
  indexed_chunks: number;
  llm_provider: string;
  llm_model: string;
}

export interface UploadResponse {
  status: string;
  filename: string;
  machine_id: string;
  version: string;
  chunks_created: number;
  total_indexed_chunks: number;
}

export const api = {
  // Chat - Ask question
  askQuestion: async (machineId: string, query: string): Promise<AskResponse> => {
    const response = await apiClient.post<AskResponse>("/api/ask", {
      machine_id: machineId,
      query,
    });
    return response.data;
  },

  // Documents - Upload PDF
  uploadDocument: async (
    formData: FormData
  ): Promise<UploadResponse> => {
    const response = await apiClient.post<UploadResponse>(
      "/api/upload",
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
      }
    );
    return response.data;
  },

  // Feedback - Submit rating
  submitFeedback: async (
    queryLogId: number,
    rating: "helpful" | "not_helpful" | "escalated"
  ): Promise<{ status: string; query_log_id: number; rating: string }> => {
    const response = await apiClient.post("/api/feedback", {
      query_log_id: queryLogId,
      rating,
    });
    return response.data;
  },

  // Health check
  checkHealth: async (): Promise<HealthResponse> => {
    const response = await apiClient.get<HealthResponse>("/health");
    return response.data;
  },
};
