import { AlertCircle, MessageSquare, FileText, CheckCircle, X, AlertTriangle, Zap, Loader2 } from "lucide-react";
import { useState } from "react";
import { useAuthStore } from "../store";

const knowledgeGaps = [
  {
    id: "GAP-001",
    topic: "Thermal Compensation Procedure",
    machine: "CNC-04",
    count: 12,
    questions: [
      "How to compensate for thermal expansion?",
      "What is the thermal offset procedure?",
      "Steps to calibrate thermal compensation",
    ],
    retrieved: [
      { doc: "CNC-04 Manual", passage: "Thermal compensation is performed automatically...", score: 0.65 },
      { doc: "Maintenance Guide", passage: "Check thermal sensors monthly...", score: 0.52 },
    ],
    status: "Pending",
    createdDate: "Dec 10, 2024",
  },
  {
    id: "GAP-002",
    topic: "Advanced G-Code Cycles",
    machine: "CNC-11",
    count: 8,
    questions: [
      "How to use G71 roughing cycle?",
      "G73 finishing cycle parameters?",
    ],
    retrieved: [],
    status: "Pending",
    createdDate: "Dec 8, 2024",
  },
  {
    id: "GAP-003",
    topic: "Network Configuration",
    machine: "All",
    count: 6,
    questions: [
      "How to configure machine IP address?",
      "Network troubleshooting steps?",
    ],
    retrieved: [
      { doc: "IT Guidelines", passage: "Contact IT department for network setup...", score: 0.48 },
    ],
    status: "Pending",
    createdDate: "Dec 5, 2024",
  },
  {
    id: "GAP-004",
    topic: "Spindle Bearing Maintenance",
    machine: "CNC-07",
    count: 4,
    questions: [
      "When to replace spindle bearings?",
      "Bearing replacement procedure?",
    ],
    retrieved: [
      { doc: "Service Manual", passage: "Replace bearings every 10,000 hours...", score: 0.78 },
      { doc: "Maintenance Checklist", passage: "Check bearing noise regularly...", score: 0.72 },
    ],
    status: "Pending",
    createdDate: "Dec 1, 2024",
  },
];

const DetailModal = ({ gap, isOpen, onClose }: any) => {
  const { user } = useAuthStore();
  const [classification, setClassification] = useState<string | null>(null);
  const [reindexing, setReindexing] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  if (!isOpen || !gap) return null;

  const handleClassify = async () => {
    try {
      setSubmitting(true);
      setError("");
      
      const response = await fetch(
        `http://localhost:8000/api/knowledge-gaps/${gap.id}/classify?classification=${classification}`,
        { method: "POST" }
      );
      
      if (!response.ok) {
        throw new Error("Failed to classify knowledge gap");
      }
      
      setSuccess("Classification saved successfully!");
      setTimeout(() => onClose(), 1500);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error occurred");
    } finally {
      setSubmitting(false);
    }
  };

  const handleReindex = async () => {
    try {
      setReindexing(true);
      setError("");
      
      const response = await fetch(
        `http://localhost:8000/api/knowledge-gaps/${gap.id}/reindex`,
        { method: "POST" }
      );
      
      if (!response.ok) {
        throw new Error("Failed to start re-indexing");
      }
      
      setSuccess("Re-indexing started successfully!");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error occurred");
    } finally {
      setReindexing(false);
    }
  };

  const handleResolve = async () => {
    try {
      setSubmitting(true);
      setError("");
      
      const response = await fetch(
        `http://localhost:8000/api/knowledge-gaps/${gap.id}/resolve?resolved_by=${user?.name || "Engineer"}`,
        { method: "PATCH" }
      );
      
      if (!response.ok) {
        throw new Error("Failed to resolve knowledge gap");
      }
      
      setSuccess("Knowledge gap marked as resolved!");
      setTimeout(() => onClose(), 1500);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error occurred");
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl max-w-2xl w-full mx-4 max-h-96 overflow-y-auto">
        <div className="p-6 border-b border-gray-200 flex items-start justify-between sticky top-0 bg-white">
          <div>
            <h3 className="text-lg font-bold text-gray-900">{gap?.topic}</h3>
            <p className="text-sm text-gray-600 mt-1">{gap?.machine} · {gap?.count} unanswered questions</p>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-lg">
            <X size={20} className="text-gray-600" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Original Questions */}
          <div>
            <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
              <MessageSquare size={18} />
              Operator Questions ({gap?.questions.length})
            </h4>
            <div className="space-y-2">
              {gap?.questions.map((q: any, idx: any) => (
                <div key={idx} className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-sm text-gray-900">{q}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Retrieved Evidence */}
          <div>
            <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
              <FileText size={18} />
              Retrieved Evidence ({gap?.retrieved.length})
            </h4>
            {gap?.retrieved.length > 0 ? (
              <div className="space-y-2">
                {gap?.retrieved.map((item: any, idx: any) => (
                  <div key={idx} className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <span className="font-semibold text-sm text-gray-900">{item.doc}</span>
                      <span className="text-xs font-bold text-orange-600">{Math.round(item.score * 100)}%</span>
                    </div>
                    <p className="text-xs text-gray-700">{item.passage}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg text-center">
                <AlertTriangle size={18} className="mx-auto text-gray-400 mb-2" />
                <p className="text-sm text-gray-600">No matching documentation found</p>
              </div>
            )}
          </div>

          {/* Classification */}
          <div>
            <h4 className="font-bold text-gray-900 mb-3">Classification</h4>
            <div className="space-y-2">
              {[
                { value: "needs_doc", label: "Needs Documentation", desc: "Missing documentation to answer" },
                { value: "outdated", label: "Outdated Documentation", desc: "Documentation exists but is outdated" },
                { value: "out_of_scope", label: "Out of Scope", desc: "Not related to this system" },
                { value: "invalid_machine", label: "Invalid Machine Selection", desc: "Selected wrong machine" },
                { value: "retrieval_failure", label: "Retrieval Failure", desc: "System failed to find relevant docs" },
              ].map((option) => (
                <label key={option.value} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                  <input
                    type="radio"
                    name="classification"
                    value={option.value}
                    checked={classification === option.value}
                    onChange={() => setClassification(option.value)}
                    className="w-4 h-4"
                  />
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{option.label}</p>
                    <p className="text-xs text-gray-600">{option.desc}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-3 pt-4 border-t border-gray-200">
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-800">{error}</p>
              </div>
            )}
            
            {success && (
              <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-sm text-green-800">✓ {success}</p>
              </div>
            )}
            
            <div className="space-y-2">
              <label className="block font-semibold text-gray-900 text-sm mb-2">Save Classification Before Proceeding</label>
              {classification && (
                <button
                  onClick={handleClassify}
                  disabled={submitting}
                  className="w-full px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:bg-gray-400 disabled:cursor-not-allowed font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  {submitting ? <Loader2 size={16} className="animate-spin" /> : <CheckCircle size={16} />}
                  Save Classification
                </button>
              )}
            </div>

            {classification === "needs_doc" && (
              <button
                onClick={handleReindex}
                disabled={reindexing}
                className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                {reindexing ? <Loader2 size={16} className="animate-spin" /> : <Zap size={16} />}
                Re-index Affected Docs
              </button>
            )}
            
            <button
              onClick={handleResolve}
              disabled={submitting || !classification}
              className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
            >
              {submitting ? <Loader2 size={16} className="animate-spin" /> : <CheckCircle size={16} />}
              Mark as Resolved
            </button>
            
            <button
              onClick={onClose}
              className="px-4 py-2 border-2 border-gray-900 text-gray-900 rounded-lg hover:bg-gray-50 font-semibold text-sm transition-colors"
            >
              Cancel
            </button>
          </div>

          {reindexing && (
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-blue-900"><strong>✓ Reindexing started.</strong> Affected documents are being processed. This may take 5-10 minutes.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default function DashboardKnowledgeGaps() {
  const [selectedGap, setSelectedGap] = useState<any>(null);
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="p-6 overflow-y-auto h-full">
      <div className="max-w-full w-full space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Knowledge Gaps</h1>
          <p className="text-gray-600">Topics operators ask but system cannot answer. Work with engineers to close these gaps.</p>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-red-50 rounded-xl p-6 border border-red-200">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold text-red-600 uppercase mb-1">Total Gaps</p>
                <p className="text-3xl font-bold text-red-900">{knowledgeGaps.length}</p>
              </div>
              <AlertCircle size={24} className="text-red-600" />
            </div>
            <p className="text-xs text-red-700 mt-3">Affecting {knowledgeGaps.reduce((sum, g) => sum + g.count, 0)} operators</p>
          </div>

          <div className="bg-orange-50 rounded-xl p-6 border border-orange-200">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold text-orange-600 uppercase mb-1">No Evidence Found</p>
                <p className="text-3xl font-bold text-orange-900">{knowledgeGaps.filter(g => g.retrieved.length === 0).length}</p>
              </div>
              <AlertTriangle size={24} className="text-orange-600" />
            </div>
            <p className="text-xs text-orange-700 mt-3">Need new documentation</p>
          </div>

          <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold text-blue-600 uppercase mb-1">Partial Evidence</p>
                <p className="text-3xl font-bold text-blue-900">{knowledgeGaps.filter(g => g.retrieved.length > 0 && g.retrieved.length < 2).length}</p>
              </div>
              <FileText size={24} className="text-blue-600" />
            </div>
            <p className="text-xs text-blue-700 mt-3">Found but confidence low</p>
          </div>
        </div>

        {/* Knowledge Gaps List */}
        <div className="space-y-3">
          {knowledgeGaps.map((gap) => (
            <div
              key={gap.id}
              onClick={() => {
                setSelectedGap(gap);
                setShowModal(true);
              }}
              className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md hover:border-gray-300 cursor-pointer transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-sm font-bold text-gray-500">{gap.id}</span>
                    <h3 className="text-lg font-bold text-gray-900">{gap.topic}</h3>
                  </div>
                  <p className="text-sm text-gray-600">{gap.machine} · Created {gap.createdDate}</p>
                </div>
                <div className="text-right">
                  <div className="inline-block bg-red-100 text-red-900 px-3 py-1 rounded-full">
                    <span className="text-sm font-bold">{gap.count}</span>
                    <span className="text-xs text-red-700 ml-1">questions</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-xs text-blue-600 font-semibold mb-1">Questions</p>
                  <p className="text-lg font-bold text-blue-900">{gap.questions.length}</p>
                </div>
                <div className={`p-3 rounded-lg border ${gap.retrieved.length === 0 ? "bg-red-50 border-red-200" : "bg-green-50 border-green-200"}`}>
                  <p className={`text-xs font-semibold mb-1 ${gap.retrieved.length === 0 ? "text-red-600" : "text-green-600"}`}>Evidence Found</p>
                  <p className={`text-lg font-bold ${gap.retrieved.length === 0 ? "text-red-900" : "text-green-900"}`}>{gap.retrieved.length}</p>
                </div>
                <div className="p-3 bg-orange-50 rounded-lg border border-orange-200">
                  <p className="text-xs text-orange-600 font-semibold mb-1">Avg Confidence</p>
                  <p className="text-lg font-bold text-orange-900">
                    {gap.retrieved.length > 0
                      ? Math.round((gap.retrieved.reduce((sum, item) => sum + item.score, 0) / gap.retrieved.length) * 100)
                      : 0}%
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Detail Modal */}
        <DetailModal gap={selectedGap} isOpen={showModal} onClose={() => setShowModal(false)} />
      </div>
    </div>
  );
}
