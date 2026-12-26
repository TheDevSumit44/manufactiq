import { create } from "zustand";
import { persist } from "zustand/middleware";
import { authService, UserData } from "./services/authService";

export type UserRole = "operator" | "engineer" | "admin";
export type User = UserData;

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  loading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
  setError: (error: string | null) => void;
}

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

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      user: null,
      loading: false,
      error: null,

      login: async (email: string, password: string) => {
        set({ loading: true, error: null });
        try {
          const user = await authService.login(email, password);
          set({
            isAuthenticated: true,
            user,
            loading: false,
          });
        } catch (error: any) {
          set({
            isAuthenticated: false,
            error: error.message,
            loading: false,
          });
          throw error;
        }
      },

      loginWithGoogle: async () => {
        set({ loading: true, error: null });
        try {
          const user = await authService.loginWithGoogle();
          set({
            isAuthenticated: true,
            user,
            loading: false,
          });
        } catch (error: any) {
          set({
            isAuthenticated: false,
            error: error.message,
            loading: false,
          });
          throw error;
        }
      },

      register: async (email: string, password: string, name: string) => {
        set({ loading: true, error: null });
        try {
          const user = await authService.register(email, password, name);
          set({
            isAuthenticated: true,
            user,
            loading: false,
          });
        } catch (error: any) {
          set({
            isAuthenticated: false,
            error: error.message,
            loading: false,
          });
          throw error;
        }
      },

      logout: async () => {
        set({ loading: true });
        try {
          await authService.logout();
          set({
            isAuthenticated: false,
            user: null,
            loading: false,
            error: null,
          });
        } catch (error: any) {
          set({
            error: error.message,
            loading: false,
          });
        }
      },

      checkAuth: async () => {
        set({ loading: true });
        try {
          const user = await authService.getCurrentUser();
          set({
            isAuthenticated: !!user,
            user: user || null,
            loading: false,
          });
        } catch (error: any) {
          set({
            isAuthenticated: false,
            user: null,
            loading: false,
          });
        }
      },

      setError: (error: string | null) => set({ error }),
    }),
    {
      name: "auth-storage",
    }
  )
);

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: number;
  machineId?: string;
  sources?: Array<{
    chunk_id?: string | number;
    relevance_score?: number;
    content?: string;
    // Legacy format support
    doc?: string;
    page?: number;
    section?: string;
    version?: string;
    rerank_score?: number;
  }>;
  safety_verbatim?: string | null;
  citation?: string;
  query_log_id?: number;
  abstained?: boolean;
}

export interface ChatSession {
  id: string;
  name: string;
  timestamp: number;
  messageCount: number;
  messages: ChatMessage[];
}

export interface ChatState {
  messages: ChatMessage[];
  addMessage: (message: Omit<ChatMessage, "id" | "timestamp">) => void;
  updateMessage: (id: string, updates: Partial<ChatMessage>) => void;
  clearMessages: () => void;
  selectedMachine: string;
  setSelectedMachine: (machineId: string) => void;
  chatSessions: ChatSession[];
  addChatSession: (name: string) => void;
  loadChatSession: (sessionId: string) => void;
  deleteChatSession: (sessionId: string) => void;
  renameChatSession: (sessionId: string, newName: string) => void;
  currentSessionId: string | null;
  setCurrentSessionId: (sessionId: string | null) => void;
}

export const useChatStore = create<ChatState>()(
  persist(
    (set, get) => ({
      messages: [],
      selectedMachine: "CNC-04",
      chatSessions: [],
      currentSessionId: null,

      addMessage: (message) =>
        set((state) => {
          const newMessages = [
            ...state.messages,
            {
              id: Math.random().toString(36).substr(2, 9),
              timestamp: Date.now(),
              ...message,
            },
          ];

          // Update current session's messages if one is active
          if (state.currentSessionId) {
            return {
              messages: newMessages,
              chatSessions: state.chatSessions.map((session) =>
                session.id === state.currentSessionId
                  ? { ...session, messages: newMessages, messageCount: newMessages.length }
                  : session
              ),
            };
          }

          return { messages: newMessages };
        }),

      updateMessage: (id, updates) =>
        set((state) => ({
          messages: state.messages.map((msg) =>
            msg.id === id ? { ...msg, ...updates } : msg
          ),
        })),

      clearMessages: () => set({ messages: [] }),

      setSelectedMachine: (machineId) => set({ selectedMachine: machineId }),

      addChatSession: (name) =>
        set((state) => {
          const newSession: ChatSession = {
            id: Math.random().toString(36).substr(2, 9),
            name,
            timestamp: Date.now(),
            messageCount: 0,
            messages: [],
          };

          return {
            chatSessions: [newSession, ...state.chatSessions],
            messages: [],
            currentSessionId: newSession.id,
          };
        }),

      loadChatSession: (sessionId) => {
        set((state) => {
          const session = state.chatSessions.find((s) => s.id === sessionId);
          return {
            messages: session?.messages || [],
            currentSessionId: sessionId,
          };
        });
      },

      deleteChatSession: (sessionId) =>
        set((state) => ({
          chatSessions: state.chatSessions.filter((s) => s.id !== sessionId),
          currentSessionId: state.currentSessionId === sessionId ? null : state.currentSessionId,
          messages: state.currentSessionId === sessionId ? [] : state.messages,
        })),

      renameChatSession: (sessionId, newName) =>
        set((state) => ({
          chatSessions: state.chatSessions.map((session) =>
            session.id === sessionId ? { ...session, name: newName } : session
          ),
        })),

      setCurrentSessionId: (sessionId) => {
        set((state) => {
          if (sessionId) {
            const session = state.chatSessions.find((s) => s.id === sessionId);
            return {
              currentSessionId: sessionId,
              messages: session?.messages || [],
            };
          }
          return { currentSessionId: null };
        });
      },
    }),
    {
      name: "chat-storage",
    }
  )
);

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

export interface UIState {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      activeTab: "ai-assistant",
      setActiveTab: (tab) => set({ activeTab: tab }),
    }),
    {
      name: "ui-storage",
    }
  )
);
