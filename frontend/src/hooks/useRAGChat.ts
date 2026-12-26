import { useState, useCallback } from 'react';

interface ChatMessage {
  answer: string;
  confidence: number;
  sources: string[];
  chunks_used: number;
  model: string;
  error?: string;
}

interface UseRagChatReturn {
  messages: ChatMessage[];
  loading: boolean;
  error: string | null;
  sendMessage: (query: string, documentId: string, machineCode: string) => Promise<void>;
  checkIndexing: (documentId: string) => Promise<boolean>;
  clearMessages: () => void;
}

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000';

export function useRAGChat(): UseRagChatReturn {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const checkIndexing = useCallback(async (documentId: string): Promise<boolean> => {
    try {
      const response = await fetch(`${API_BASE}/api/documents/${documentId}/is-indexed`);
      if (!response.ok) throw new Error('Failed to check indexing status');
      
      const data = await response.json();
      return data.is_indexed;
    } catch (err) {
      console.error('Error checking indexing:', err);
      return false;
    }
  }, []);

  const sendMessage = useCallback(
    async (query: string, documentId: string, machineCode: string) => {
      setLoading(true);
      setError(null);

      try {
        // Check if document is indexed
        const isIndexed = await checkIndexing(documentId);
        if (!isIndexed) {
          throw new Error('Document is still being indexed. Please wait a moment.');
        }

        // Send query
        const response = await fetch(`${API_BASE}/api/chat`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            query,
            document_id: documentId,
            machine_code: machineCode,
          }),
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.detail || 'Failed to get response');
        }

        const data: ChatMessage = await response.json();
        setMessages((prev) => [...prev, data]);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'An error occurred';
        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    },
    [checkIndexing]
  );

  const clearMessages = useCallback(() => {
    setMessages([]);
    setError(null);
  }, []);

  return {
    messages,
    loading,
    error,
    sendMessage,
    checkIndexing,
    clearMessages,
  };
}
