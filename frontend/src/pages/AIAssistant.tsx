import { useState, useRef, useEffect } from "react";
import { useChatStore } from "../store";
import {
  Loader2,
  Send,
  Plus,
  X,
  MessageCircle,
  Clock,
} from "lucide-react";
import AnswerContent from "../components/AnswerContent";
import SourcePanel from "../components/SourcePanel";
import InsufficientEvidenceState from "../components/InsufficientEvidenceState";
import SuggestedQuestions from "../components/SuggestedQuestions";
import MachineInfo from "../components/MachineInfo";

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
  const {
    messages,
    addMessage,
    selectedMachine,
    setSelectedMachine,
    chatSessions,
    addChatSession,
    deleteChatSession,
  } = useChatStore();

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [newChatName, setNewChatName] = useState("");
  const [showNewChatInput, setShowNewChatInput] = useState(false);
  const [machineOptions] = useState([
    { id: "CNC-04", label: "CNC-04 (Haas VF-2)" },
    { id: "CNC-07", label: "CNC-07 (Fanuc Robodrill)" },
    { id: "CNC-11", label: "CNC-11 (Haas ST-20)" },
  ]);

  const answerScrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to latest message
  useEffect(() => {
    if (answerScrollRef.current) {
      answerScrollRef.current.scrollTop = answerScrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input;
    setInput("");

    // Add user message
    addMessage({
      role: "user",
      content: userMessage,
      machineId: selectedMachine,
    });

    setLoading(true);

    try {
      // Simulate API call - replace with real backend
      const response = (await simulateAssistantResponse()) as any;

      addMessage({
        role: "assistant",
        content: response.answer,
        machineId: selectedMachine,
        sources: response.sources,
        safety_verbatim: response.safety_verbatim,
        citation: response.citation,
        query_log_id: response.query_log_id,
        abstained: response.abstained,
      });
    } catch (error) {
      console.error("Error:", error);
      addMessage({
        role: "assistant",
        content: "Sorry, I encountered an error. Please try again.",
        machineId: selectedMachine,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleEscalate = async () => {
    alert("Escalating to engineer...");
    // Will integrate with backend later
  };

  const handleFeedback = async (queryLogId: number, rating: string) => {
    console.log(`Feedback: ${rating} for query ${queryLogId}`);
    // Will integrate with backend later
  };

  const machineDetails = MACHINE_INFO[selectedMachine as keyof typeof MACHINE_INFO];

  return (
    <div className="h-full flex overflow-hidden bg-gray-50">
      {/* Left Sidebar - Chat History & Sessions */}
      <div className="w-80 bg-white border-r border-gray-200 flex flex-col overflow-hidden">
        {/* Machine Selection */}
        <div className="p-4 border-b border-gray-200">
          <label className="text-xs font-semibold text-gray-500 uppercase mb-2 block">
            Machine Selection
          </label>
          <select
            value={selectedMachine}
            onChange={(e) => setSelectedMachine(e.target.value)}
            className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none text-sm font-semibold text-gray-900"
          >
            {machineOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
          {machineDetails && (
            <p className="text-xs text-gray-600 mt-2">
              {machineDetails.manufacturer} · Doc v{machineDetails.version}
            </p>
          )}
        </div>

        {/* Chat Sessions */}
        <div className="flex-1 overflow-y-auto p-4">
          {/* New Chat Button */}
          <button
            onClick={() => {
              setShowNewChatInput(true);
              setNewChatName("");
            }}
            className="w-full mb-4 px-3 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors font-semibold text-sm flex items-center justify-center gap-2"
          >
            <Plus size={16} />
            New Chat
          </button>

          {/* New Chat Input */}
          {showNewChatInput && (
            <div className="mb-4 p-3 bg-orange-50 rounded-lg border border-orange-200">
              <input
                type="text"
                value={newChatName}
                onChange={(e) => setNewChatName(e.target.value)}
                placeholder="Chat name (optional)"
                className="w-full px-2 py-2 border border-gray-300 rounded-lg text-sm mb-2 focus:outline-none focus:border-orange-500"
              />
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    const name = newChatName.trim() || `Chat ${new Date().toLocaleDateString()}`;
                    addChatSession(name);
                    setShowNewChatInput(false);
                  }}
                  className="flex-1 px-2 py-1 bg-orange-600 text-white text-xs rounded hover:bg-orange-700 font-semibold"
                >
                  Create
                </button>
                <button
                  onClick={() => setShowNewChatInput(false)}
                  className="flex-1 px-2 py-1 bg-gray-300 text-gray-700 text-xs rounded hover:bg-gray-400 font-semibold"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* Saved Sessions */}
          {chatSessions.length > 0 && (
            <div className="mb-6">
              <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Saved Chats</p>
              <div className="space-y-2">
                {chatSessions.map((session) => (
                  <div
                    key={session.id}
                    className="p-2 bg-gray-50 rounded-lg border border-gray-200 hover:border-orange-300 transition-colors group"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-gray-900 truncate">
                          {session.name}
                        </p>
                        <p className="text-xs text-gray-500 mt-0.5">
                          {session.messageCount} messages
                        </p>
                      </div>
                      <button
                        onClick={() => deleteChatSession(session.id)}
                        className="p-1 opacity-0 group-hover:opacity-100 hover:bg-red-100 rounded transition-all"
                        title="Delete chat"
                      >
                        <X size={14} className="text-red-600" />
                      </button>
                    </div>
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
                machineId={selectedMachine}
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
                          <InsufficientEvidenceState
                            question={messages.find((m) => m.id !== msg.id && m.role === "user")?.content || ""}
                            machine={selectedMachine}
                            onEscalate={handleEscalate}
                          />
                        ) : (
                          <div className="space-y-6">
                            {/* Answer Content with structured format */}
                            <AnswerContent
                              shortAnswer={msg.content}
                              procedure={[
                                "Step 1: Check coolant level using the sight glass",
                                "Step 2: Verify coolant circulation pump is running",
                                "Step 3: Inspect coolant filter for blockages",
                                "Step 4: If overheating persists, reduce spindle speed by 10%",
                              ]}
                              warnings={["Do not exceed spindle speed of 10,000 RPM", "Allow spindle to cool for 15 minutes before restarting"]}
                              relatedInfo="For detailed coolant specifications, refer to the maintenance manual section 4.2"
                            />

                            {/* Sources */}
                            {msg.sources && msg.sources.length > 0 && (
                              <div>
                                <SourcePanel
                                  sources={msg.sources}
                                  onOpenDocument={(source) =>
                                    console.log("Opening:", source)
                                  }
                                />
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
            </div>
          )}
        </div>

        {/* Bottom Section - Suggested Questions & Input */}
        <div className="bg-white border-t border-gray-200 space-y-4 p-4">
          {/* Suggested Questions */}
          {messages.length === 0 && (
            <SuggestedQuestions
              questions={SUGGESTED_QUESTIONS}
              onSelectQuestion={setInput}
              loading={loading}
            />
          )}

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

// Simulate assistant response (replace with real API call)
async function simulateAssistantResponse() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        answer:
          "To troubleshoot spindle overheating, start by checking the coolant level and circulation. Ensure the coolant pump is running smoothly and the filter is not blocked. If the issue persists, reduce the spindle speed and allow it to cool before resuming operation.",
        sources: [
          {
            doc: "CNC Maintenance Manual",
            page: 42,
            section: "5.3",
            version: "3.1",
          },
          {
            doc: "Spindle Systems Guide",
            page: 15,
            section: "2.1",
            version: "2.0",
          },
        ],
        safety_verbatim: "Do not exceed spindle speed of 10,000 RPM. Allow spindle to cool for 15 minutes before restarting.",
        query_log_id: Math.floor(Math.random() * 10000),
        abstained: false,
      });
    }, 2000);
  });
}
