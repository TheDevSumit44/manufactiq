import { useState, useRef, useEffect } from 'react';
import { Send, Loader, AlertCircle, CheckCircle, Zap } from 'lucide-react';
import { useRAGChat } from '../hooks/useRAGChat';

interface RAGChatAssistantProps {
  documentId: string;
  machineCode: string;
}

export default function RAGChatAssistant({ documentId, machineCode }: RAGChatAssistantProps) {
  const [query, setQuery] = useState('');
  const { messages, loading, error, sendMessage, checkIndexing, clearMessages } = useRAGChat();
  const [isIndexed, setIsIndexed] = useState(false);
  const [checkingIndexed, setCheckingIndexed] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Check if document is indexed
  useEffect(() => {
    const check = async () => {
      setCheckingIndexed(true);
      const indexed = await checkIndexing(documentId);
      setIsIndexed(indexed);
      setCheckingIndexed(false);
    };
    check();

    // Poll every 2 seconds if not yet indexed
    const interval = setInterval(check, 2000);
    return () => clearInterval(interval);
  }, [documentId, checkIndexing]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim() || !isIndexed || loading) return;

    const userQuery = query;
    setQuery('');
    await sendMessage(userQuery, documentId, machineCode);
  };

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl border border-gray-200 shadow-lg overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-600 to-orange-700 text-white p-6 border-b border-orange-700">
        <div className="flex items-center gap-3 mb-2">
          <Zap className="w-6 h-6" />
          <h2 className="text-2xl font-bold">CNC Troubleshooting Assistant</h2>
        </div>
        <p className="text-orange-100 text-sm">
          Ask questions about {machineCode} errors, maintenance, and troubleshooting
        </p>
      </div>

      {/* Status Bar */}
      <div className="bg-orange-50 border-b border-orange-200 px-6 py-3">
        {checkingIndexed ? (
          <div className="flex items-center gap-2 text-orange-700 text-sm">
            <Loader className="w-4 h-4 animate-spin" />
            Checking document status...
          </div>
        ) : isIndexed ? (
          <div className="flex items-center gap-2 text-green-700 text-sm">
            <CheckCircle className="w-4 h-4" />
            ✅ Manual indexed and ready. Ask your question below.
          </div>
        ) : (
          <div className="flex items-center gap-2 text-blue-700 text-sm">
            <Loader className="w-4 h-4 animate-spin" />
            Document is being indexed. Please wait...
          </div>
        )}
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-gray-500">
            <div className="text-center">
              <Zap className="w-12 h-12 text-orange-300 mx-auto mb-3" />
              <p className="font-semibold mb-1">No questions yet</p>
              <p className="text-sm">Ask about error codes, maintenance, or troubleshooting</p>
            </div>
          </div>
        ) : (
          messages.map((msg, idx) => (
            <div key={idx} className="space-y-3">
              {/* AI Response */}
              <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0">
                    <Zap className="w-4 h-4 text-orange-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900 text-sm mb-2">AI Assistant</p>
                    <div className="text-gray-700 text-sm whitespace-pre-wrap break-words leading-relaxed">
                      {msg.answer}
                    </div>
                  </div>
                </div>

                {/* Metadata Footer */}
                <div className="pt-3 border-t border-gray-100 flex flex-wrap gap-4 text-xs text-gray-600">
                  <div className="flex items-center gap-1">
                    <span className="font-semibold">Confidence:</span>
                    <span className="text-orange-600 font-bold">{(msg.confidence * 100).toFixed(0)}%</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="font-semibold">Chunks:</span>
                    <span>{msg.chunks_used}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="font-semibold">Model:</span>
                    <span>{msg.model}</span>
                  </div>
                </div>

                {/* Sources */}
                {msg.sources.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-gray-100">
                    <p className="text-xs font-semibold text-gray-600 mb-1">Sources:</p>
                    <div className="flex flex-wrap gap-2">
                      {msg.sources.map((source, i) => (
                        <span
                          key={i}
                          className="inline-block px-2 py-1 bg-orange-50 text-orange-700 rounded text-xs"
                        >
                          {source}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-red-900 text-sm">Error</p>
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="border-t border-gray-200 bg-white p-4">
        <form onSubmit={handleSendMessage} className="flex gap-3">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isIndexed
                ? "Ask about errors, maintenance, or troubleshooting..."
                : "Waiting for document to be indexed..."
            }
            disabled={!isIndexed || loading || checkingIndexed}
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 disabled:bg-gray-100 disabled:text-gray-500"
          />
          <button
            type="submit"
            disabled={!isIndexed || loading || checkingIndexed || !query.trim()}
            className="px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center gap-2 font-semibold"
          >
            {loading ? (
              <>
                <Loader className="w-4 h-4 animate-spin" />
                Thinking...
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                Ask
              </>
            )}
          </button>
        </form>

        {/* Quick Actions */}
        {messages.length > 0 && (
          <button
            onClick={clearMessages}
            className="mt-2 w-full px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded transition-colors"
          >
            Clear conversation
          </button>
        )}
      </div>
    </div>
  );
}
