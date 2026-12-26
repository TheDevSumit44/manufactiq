import { useState, useRef, useEffect } from "react";
import axios from "axios";
import { useAuth } from "../contexts/AuthContext";
import { useChatStore } from "../store";
import {
  Loader2,
  Send,
  Plus,
  X,
  MessageCircle,
  Clock,
  Edit2,
  Trash2,
  Eye,
} from "lucide-react";
import MachineInfo from "../components/MachineInfo";
import MachineSelector from "../components/MachineSelector";
import SourceModal from "../components/SourceModal";
import RichTextRenderer from "../components/RichTextRenderer";
import { saveChat, submitFeedback } from "../utils/firestore";

const SUGGESTED_QUESTIONS = [
  "What should I check if spindle overheats?",
  "How to adjust tool offset?",
  "Coolant replacement procedure",
  "Emergency shutdown process",
  "Alarm E-217 explanation",
  "Tool change maintenance steps",
];

const MACHINE_INFO = {
  "CNC-04": { manufacturer: "Haas", model: "VF-2", version: "3.1" },
  "CNC-07": { manufacturer: "Fanuc", model: "Robodrill", version: "2.0" },
  "CNC-11": { manufacturer: "Haas", model: "ST-20", version: "3.1" },
};

export default function AIAssistant() {
  const { currentUser } = useAuth();
  const {
    messages,
    addMessage,
    chatSessions,
    addChatSession,
    deleteChatSession,
    renameChatSession,
    currentSessionId,
    setCurrentSessionId,
  } = useChatStore();

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedDocumentId, setSelectedDocumentId] = useState<string>("");
  const [selectedMachineType, setSelectedMachineType] = useState<string>("");
  const [selectedMachineName, setSelectedMachineName] = useState<string>("");
  const [editingSessionId, setEditingSessionId] = useState<string | null>(null);
  const [editingSessionName, setEditingSessionName] = useState("");
  const [sourceModalOpen, setSourceModalOpen] = useState(false);
  const [selectedSourceChunks, setSelectedSourceChunks] = useState<any[]>([]);
  const [chatIdMap, setChatIdMap] = useState<Map<number, string>>(new Map()); // Map query_log_id to firestore chat_id

  const answerScrollRef = useRef<HTMLDivElement>(null);

  // Handle machine selection from MachineSelector
  const handleMachineSelect = (machineType: string, machineName: string, documentId: string) => {
    setSelectedMachineType(machineType);
    setSelectedMachineName(machineName);
    setSelectedDocumentId(documentId);
  };

  // Auto-scroll to latest message
  useEffect(() => {
    if (answerScrollRef.current) {
      answerScrollRef.current.scrollTop = answerScrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleNewChat = () => {
    const chatName = `Chat ${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`;
    addChatSession(chatName);
  };

  const handleDeleteSession = (sessionId: string) => {
    if (confirm("Are you sure you want to delete this chat?")) {
      deleteChatSession(sessionId);
    }
  };

  const handleRenameSession = (sessionId: string, currentName: string) => {
    setEditingSessionId(sessionId);
    setEditingSessionName(currentName);
  };

  const saveSessionName = (sessionId: string) => {
    if (editingSessionName.trim()) {
      renameChatSession(sessionId, editingSessionName);
    }
    setEditingSessionId(null);
    setEditingSessionName("");
  };

  const handleLoadSession = (sessionId: string) => {
    setCurrentSessionId(sessionId);
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading || !selectedDocumentId) {
      if (!selectedDocumentId) {
        alert("Please select a machine and document first.");
      }
      return;
    }

    const userMessage = input;
    setInput("");

    // Add user message
    addMessage({
      role: "user",
      content: userMessage,
      machineId: selectedMachineName,
    });

    setLoading(true);
    const startTime = Date.now();

    try {
      // Call real backend RAG endpoint
      const response = await axios.post("http://localhost:8000/api/chat", {
        query: userMessage,
        document_id: selectedDocumentId,
        machine_type: selectedMachineType,
        machine_name: selectedMachineName,
      });

      const data = response.data;
      const responseTimeMs = Date.now() - startTime;

      const assistantMessage = {
        role: "assistant" as const,
        content: data.answer || data.response || "No answer generated",
        machineId: selectedMachineName,
        sources: data.source_chunks || [],
        safety_verbatim: data.safety_warnings,
        citation: data.citation,
        query_log_id: data.query_log_id || Math.floor(Math.random() * 10000),
        abstained: data.abstained || false,
      };

      addMessage(assistantMessage);

      // Save to Firestore
      if (currentUser) {
        try {
          const firestoreChatId = await saveChat(
            currentUser.uid,
            selectedDocumentId,
            selectedMachineType,
            selectedMachineName,
            userMessage,
            data.answer || data.response || "",
            data.source_chunks || [],
            responseTimeMs
          );
          
          // Map query_log_id to firestore chat_id for feedback
          const newMap = new Map(chatIdMap);
          newMap.set(assistantMessage.query_log_id as number, firestoreChatId);
          setChatIdMap(newMap);
        } catch (err) {
          // Firestore optional
        }
      }
    } catch (error) {
      // Handle error
    } finally {
      setLoading(false);
    }
  };

  const handleEscalate = async () => {
    alert("Escalating to engineer...");
  };

  const handleFeedback = async (queryLogId: number, rating: string) => {
    console.log(`Feedback: ${rating} for query ${queryLogId}`);
    
    if (!currentUser) {
      alert("Must be logged in to provide feedback");
      return;
    }

    const chatId = chatIdMap.get(queryLogId);
    if (!chatId) {
      alert("Could not find chat to submit feedback");
      return;
    }

    try {
      // Map UI rating to backend format
      let mappedRating: 'helpful' | 'unhelpful' | 'escalated' = 'helpful';
      
      if (rating === 'not_helpful') {
        mappedRating = 'unhelpful';
      } else if (rating === 'escalated') {
        mappedRating = 'escalated';
      } else if (rating === 'helpful') {
        mappedRating = 'helpful';
      }

      await submitFeedback(
        chatId,
        currentUser.uid,
        selectedDocumentId,
        selectedMachineType,
        selectedMachineName,
        mappedRating
      );

      alert(`✅ Feedback recorded as ${rating}`);
    } catch (err) {
      console.error("Error submitting feedback:", err);
      alert("Failed to submit feedback");
    }
  };

  const machineDetails = MACHINE_INFO[selectedMachineName as keyof typeof MACHINE_INFO];

  return (
    <div className="h-full flex overflow-hidden bg-gray-50">
      {/* Left Sidebar - Chat History & Sessions */}
      <div className="w-80 bg-white border-r border-gray-200 flex flex-col overflow-hidden">
        {/* Machine Selection */}
        <div className="p-4 border-b border-gray-200">
          <MachineSelector
            onMachineSelect={handleMachineSelect}
            selectedDocumentId={selectedDocumentId}
          />
        </div>

        {/* Chat Sessions */}
        <div className="flex-1 overflow-y-auto p-4">
          {/* New Chat Button */}
          <button
            onClick={handleNewChat}
            className="w-full mb-4 px-3 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors font-semibold text-sm flex items-center justify-center gap-2"
          >
            <Plus size={16} />
            New Chat
          </button>

          {/* Saved Sessions */}
          {chatSessions.length > 0 && (
            <div className="mb-6">
              <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Saved Chats</p>
              <div className="space-y-2">
                {chatSessions.map((session) => (
                  <div
                    key={session.id}
                    className={`p-3 rounded-lg border transition-all group cursor-pointer ${
                      currentSessionId === session.id
                        ? "bg-orange-50 border-orange-300"
                        : "bg-gray-50 border-gray-200 hover:border-orange-300"
                    }`}
                  >
                    {editingSessionId === session.id ? (
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={editingSessionName}
                          onChange={(e) => setEditingSessionName(e.target.value)}
                          className="flex-1 px-2 py-1 border border-gray-300 rounded text-xs focus:outline-none focus:border-orange-500"
                          autoFocus
                          onKeyDown={(e) => {
                            if (e.key === "Enter") saveSessionName(session.id);
                            if (e.key === "Escape") setEditingSessionId(null);
                          }}
                        />
                        <button
                          onClick={() => saveSessionName(session.id)}
                          className="px-2 py-1 bg-green-600 text-white text-xs rounded hover:bg-green-700"
                        >
                          Save
                        </button>
                      </div>
                    ) : (
                      <div
                        onClick={() => handleLoadSession(session.id)}
                        className="flex items-start justify-between gap-2"
                      >
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-gray-900 truncate">
                            {session.name}
                          </p>
                          <p className="text-xs text-gray-500 mt-0.5">
                            {session.messageCount} messages
                          </p>
                        </div>
                        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleRenameSession(session.id, session.name);
                            }}
                            className="p-1 hover:bg-blue-100 rounded transition-all"
                            title="Rename"
                          >
                            <Edit2 size={12} className="text-blue-600" />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteSession(session.id);
                            }}
                            className="p-1 hover:bg-red-100 rounded transition-all"
                            title="Delete"
                          >
                            <Trash2 size={12} className="text-red-600" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Current Chat History */}
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Current Session</p>
            {messages.length === 0 ? (
              <p className="text-xs text-gray-500">No questions yet. Start by asking something!</p>
            ) : (
              <div className="space-y-2">
                {messages
                  .filter((m) => m.role === "user")
                  .map((msg) => (
                    <div
                      key={msg.id}
                      className="p-2 text-xs text-gray-700 hover:bg-orange-50 rounded-lg transition-colors border border-transparent hover:border-orange-200 cursor-pointer"
                      title={msg.content}
                    >
                      <p className="line-clamp-2">{msg.content}</p>
                      <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                        <Clock size={12} />
                        {new Date(msg.timestamp).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                  ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Right Section - Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Answer Display Area */}
        <div
          ref={answerScrollRef}
          className="flex-1 overflow-y-auto p-6 border-b border-gray-200 space-y-6"
        >
          {loading ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <Loader2 className="animate-spin text-orange-600 mx-auto mb-4" size={48} />
                <p className="text-gray-600 font-semibold">Processing your question...</p>
                <p className="text-sm text-gray-500 mt-2">
                  Searching documentation and preparing response
                </p>
              </div>
            </div>
          ) : messages.length === 0 ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <MessageCircle className="text-gray-300 mx-auto mb-4" size={64} />
                <p className="text-2xl font-bold text-gray-900">Ask a question</p>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Machine Info */}
              <MachineInfo
                machineId={selectedMachineName}
                manufacturer={machineDetails?.manufacturer}
                model={machineDetails?.model}
                documentVersion={`v${machineDetails?.version || "Latest"}`}
              />

              {/* Chat Messages */}
              {messages.map((msg) => (
                <div key={msg.id}>
                  {msg.role === "user" ? (
                    <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
                      <p className="text-xs font-semibold text-blue-900 mb-1">Your Question</p>
                      <p className="text-sm text-blue-900">{msg.content}</p>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-sm font-bold text-gray-900 mb-4">Assistant Response</h3>

                        {/* Check if answer is abstained */}
                        {msg.abstained ? (
                          <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-r-lg">
                            <p className="text-xs font-semibold text-yellow-900 mb-2">⚠️ Insufficient Evidence</p>
                            <p className="text-sm text-yellow-900 mb-4">
                              I couldn't find enough information in the manual to answer this question accurately.
                            </p>
                            <button
                              onClick={handleEscalate}
                              className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 text-sm font-semibold"
                            >
                              Escalate to Engineer
                            </button>
                          </div>
                        ) : (
                          <div className="space-y-6">
                            {/* Answer Content with Rich Text Rendering */}
                            <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded-r-lg">
                              <p className="text-xs font-semibold text-green-900 mb-3">📋 Answer from Manual</p>
                              <div className="text-sm text-green-900">
                                <RichTextRenderer content={msg.content} />
                              </div>
                            </div>

                            {/* Source References - Clickable */}
                            {msg.sources && msg.sources.length > 0 && (
                              <div>
                                <div className="flex items-center justify-between mb-3">
                                  <h4 className="text-sm font-semibold text-gray-900">
                                    📚 Source References ({msg.sources.length} chunks)
                                  </h4>
                                  <button
                                    onClick={() => {
                                      setSelectedSourceChunks(msg.sources || []);
                                      setSourceModalOpen(true);
                                    }}
                                    className="inline-flex items-center gap-2 px-3 py-1 text-xs font-medium text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors"
                                  >
                                    <Eye size={16} />
                                    View All
                                  </button>
                                </div>

                                {/* Preview of first chunk */}
                                {msg.sources && msg.sources.length > 0 && (
                                  <div
                                    onClick={() => {
                                      setSelectedSourceChunks(msg.sources || []);
                                      setSourceModalOpen(true);
                                    }}
                                    className="bg-blue-50 border border-blue-200 rounded-lg p-3 cursor-pointer hover:shadow-md hover:border-blue-300 transition-all"
                                  >
                                    <div className="flex items-center justify-between mb-2">
                                      <span className="text-xs font-semibold text-blue-900">
                                        Chunk {msg.sources[0]?.chunk_id || msg.sources[0]?.doc} Preview
                                      </span>
                                      <span className="text-xs bg-blue-200 text-blue-900 px-2 py-0.5 rounded">
                                        {((msg.sources[0]?.relevance_score || msg.sources[0]?.rerank_score || 0) * 100).toFixed(1)}% relevant
                                      </span>
                                    </div>
                                    <p className="text-xs text-blue-800 line-clamp-2">
                                      {msg.sources[0]?.content || msg.sources[0]?.section || 'No content'}
                                    </p>
                                    <p className="text-xs text-blue-600 mt-2 font-medium">
                                      Click to view all {msg.sources.length} source chunks →
                                    </p>
                                  </div>
                                )}
                              </div>
                            )}

                            {/* Feedback Actions */}
                            <div className="flex gap-3 pt-4 border-t border-gray-200">
                              <button
                                onClick={() =>
                                  handleFeedback(msg.query_log_id || 0, "helpful")
                                }
                                className="flex-1 px-4 py-2.5 rounded-lg border-2 border-green-300 text-green-700 hover:bg-green-50 transition-colors text-sm font-semibold"
                              >
                                ✓ Helpful
                              </button>
                              <button
                                onClick={() =>
                                  handleFeedback(msg.query_log_id || 0, "not_helpful")
                                }
                                className="flex-1 px-4 py-2.5 rounded-lg border-2 border-red-300 text-red-700 hover:bg-red-50 transition-colors text-sm font-semibold"
                              >
                                ✗ Not Helpful
                              </button>
                              <button
                                onClick={handleEscalate}
                                className="flex-1 px-4 py-2.5 rounded-lg border-2 border-orange-300 text-orange-700 hover:bg-orange-50 transition-colors text-sm font-semibold"
                              >
                                ⬆ Escalate
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}

              {/* Source Modal - Viewable in full */}
              <SourceModal
                chunks={selectedSourceChunks}
                isOpen={sourceModalOpen}
                onClose={() => setSourceModalOpen(false)}
              />
            </div>
          )}
        </div>

        {/* Bottom Section - Suggested Questions & Input */}
        <div className="bg-white border-t border-gray-200 space-y-4 p-4">
          {/* Question Input */}
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase mb-2 block">
              Your Question
            </label>
            <form onSubmit={handleSendMessage} className="flex gap-2">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="What should I check if the spindle overheats?"
                disabled={loading}
                className="flex-1 px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none disabled:bg-gray-100 text-sm resize-none h-10"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:bg-gray-300 transition-colors flex items-center justify-center h-10 w-10 flex-shrink-0"
                title={loading ? "Processing..." : "Send question"}
              >
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

