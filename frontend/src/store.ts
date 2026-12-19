import { create } from "zustand";
import { persist } from "zustand/middleware";

export type UserRole = "operator" | "engineer" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  machineId?: string;
  lineId?: string;
  department?: string;
  avatar?: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
}

// Role-based permissions
export const rolePermissions = {
  operator: {
    canViewDashboard: true,
    canViewAI: true,
    canViewDocuments: true,
    canUploadDocuments: false,
    canViewAnalytics: false,
    canManageUsers: false,
    canViewSettings: true,
    canEditSettings: false,
    canViewKnowledgeGaps: true,
    canViewFeedback: true,
    canViewEvaluation: false,
    canEditMachine: false,
  },
  engineer: {
    canViewDashboard: true,
    canViewAI: true,
    canViewDocuments: true,
    canUploadDocuments: true,
    canViewAnalytics: true,
    canManageUsers: false,
    canViewSettings: true,
    canEditSettings: true,
    canViewKnowledgeGaps: true,
    canViewFeedback: true,
    canViewEvaluation: true,
    canEditMachine: true,
  },
  admin: {
    canViewDashboard: true,
    canViewAI: true,
    canViewDocuments: true,
    canUploadDocuments: true,
    canViewAnalytics: true,
    canManageUsers: true,
    canViewSettings: true,
    canEditSettings: true,
    canViewKnowledgeGaps: true,
    canViewFeedback: true,
    canViewEvaluation: true,
    canEditMachine: true,
  },
};

export const useAuthStore = create<AuthState>(
  persist(
    (set) => ({
      isAuthenticated: false,
      user: null,
      login: (user: User) => {
        localStorage.setItem("user", JSON.stringify(user));
        set({ isAuthenticated: true, user });
      },
      logout: () => {
        localStorage.removeItem("user");
        set({ isAuthenticated: false, user: null });
      },
    }),
    { name: "auth-storage" }
  )
);

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: number;
  machineId?: string;
  sources?: Array<{
    doc: string;
    page: number;
    section: string;
    version: string;
    rerank_score: number;
  }>;
  safety_verbatim?: string | null;
  citation?: string;
  query_log_id?: number;
  abstained?: boolean;
}

export interface ChatState {
  messages: ChatMessage[];
  addMessage: (message: Omit<ChatMessage, "id" | "timestamp">) => void;
  updateMessage: (id: string, updates: Partial<ChatMessage>) => void;
  clearMessages: () => void;
  selectedMachine: string;
  setSelectedMachine: (machineId: string) => void;
  chatSessions: Array<{ id: string; name: string; timestamp: number; messageCount: number }>;
  addChatSession: (name: string) => void;
  loadChatSession: (sessionId: string) => void;
  deleteChatSession: (sessionId: string) => void;
}

export const useChatStore = create<ChatState>((set) => ({
  messages: [],
  selectedMachine: "CNC-04",
  chatSessions: [],

  addMessage: (message) =>
    set((state) => ({
      messages: [
        ...state.messages,
        {
          id: Math.random().toString(36).substr(2, 9),
          timestamp: Date.now(),
          ...message,
        },
      ],
    })),

  updateMessage: (id, updates) =>
    set((state) => ({
      messages: state.messages.map((msg) =>
        msg.id === id ? { ...msg, ...updates } : msg
      ),
    })),

  clearMessages: () => set({ messages: [] }),
  
  setSelectedMachine: (machineId) => set({ selectedMachine: machineId }),

  addChatSession: (name) =>
    set((state) => ({
      chatSessions: [
        {
          id: Math.random().toString(36).substr(2, 9),
          name,
          timestamp: Date.now(),
          messageCount: state.messages.length,
        },
        ...state.chatSessions,
      ],
      messages: [],
    })),

  loadChatSession: (sessionId) => {
    // This would load from storage in a real app
    set({ messages: [] });
  },

  deleteChatSession: (sessionId) =>
    set((state) => ({
      chatSessions: state.chatSessions.filter((s) => s.id !== sessionId),
    })),
}));

export interface Document {
  id: number;
  filename: string;
  machine_id: string;
  version: string;
  latest_version: boolean;
  uploaded_at: string;
}

export interface DocumentState {
  documents: Document[];
  loading: boolean;
  error: string | null;
  addDocument: (doc: Document) => void;
  setDocuments: (docs: Document[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useDocumentStore = create<DocumentState>((set) => ({
  documents: [],
  loading: false,
  error: null,
  addDocument: (doc) =>
    set((state) => ({
      documents: [doc, ...state.documents],
    })),
  setDocuments: (docs) => set({ documents: docs }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
}));
