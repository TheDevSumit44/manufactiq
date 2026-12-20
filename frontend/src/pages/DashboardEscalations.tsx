import { AlertCircle, MessageSquare, FileText, CheckCircle, X, Clock, User, Edit2, Loader2 } from "lucide-react";
import { useState } from "react";
import { useAuthStore } from "../store";

const escalations = [
  {
    id: "ESC-001",
    question: "How to fix error code 2847 on CNC-04?",
    machine: "CNC-04",
    operator: "John Doe",
    date: "2 hours ago",
    status: "Pending",
    engineer: "Unassigned",
    retrieved: [
      { doc: "Error Code Manual", passage: "2847 indicates spindle bearing failure...", score: 0.65 },
    ],
    notes: "Operator unable to continue work, urgent response needed",
    priority: "high",
  },
  {
    id: "ESC-002",
    question: "Advanced G-Code cycle configuration",
    machine: "CNC-11",
    operator: "Sarah Smith",
    date: "5 hours ago",
    status: "In Review",
    engineer: "Mike Engineer",
    retrieved: [],
    notes: "Complex cycling issue, needs technical expertise",
    priority: "medium",
  },
  {
    id: "ESC-003",
    question: "Network connectivity issues",
    machine: "All",
    operator: "Tom Wilson",
    date: "1 day ago",
    status: "Resolved",
    engineer: "Lisa Admin",
    retrieved: [],
    notes: "IT configured network settings successfully",
    priority: "low",
  },
  {
    id: "ESC-004",
    question: "Spindle bearing maintenance procedure",
    machine: "CNC-07",
    operator: "Alice Brown",
    date: "2 days ago",
    status: "Pending",
    engineer: "Mike Engineer",
    retrieved: [
      { doc: "Service Manual", passage: "Replace bearings every 10,000 hours...", score: 0.78 },
    ],
    notes: "Operator has basic knowledge, needs detailed walkthrough",
    priority: "medium",
  },
];

const DetailModal = ({ escalation, isOpen, onClose }: any) => {
  const { user } = useAuthStore();
  const [status, setStatus] = useState(escalation?.status);
  const [internalNotes, setInternalNotes] = useState("");
  const [showNotes, setShowNotes] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  if (!isOpen) return null;

  const getStatusColor = (s: any) => {
    switch (s) {
      case "Pending":
        return { bg: "bg-red-100", text: "text-red-800", badge: "bg-red-600" };
      case "In Review":
        return { bg: "bg-orange-100", text: "text-orange-800", badge: "bg-orange-600" };
      case "Resolved":
        return { bg: "bg-green-100", text: "text-green-800", badge: "bg-green-600" };
      default:
        return { bg: "bg-gray-100", text: "text-gray-800", badge: "bg-gray-600" };
    }
  };

  const handleUpdateNotes = async () => {
    try {
      setSubmitting(true);
      setError("");

      const response = await fetch(
        `http://localhost:8000/api/escalations/${escalation.id}/notes?internal_notes=${encodeURIComponent(internalNotes)}`,
        { method: "PATCH" }
      );

      if (!response.ok) {
        throw new Error("Failed to update notes");
      }

      setSuccess("Notes updated successfully!");
      setShowNotes(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error occurred");
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdateStatus = async () => {
    try {
      setSubmitting(true);
      setError("");

      const response = await fetch(
        `http://localhost:8000/api/escalations/${escalation.id}/status?status=${status}&engineer_assigned=${user?.name || "Engineer"}`,
        { method: "PATCH" }
      );

      if (!response.ok) {
        throw new Error("Failed to update status");
      }

      setSuccess("Status updated successfully!");
      setTimeout(() => onClose(), 1500);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error occurred");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl max-w-2xl w-full mx-4 max-h-screen overflow-y-auto">
        <div className="p-6 border-b border-gray-200 flex items-start justify-between sticky top-0 bg-white">
          <div>
            <h3 className="text-lg font-bold text-gray-900">{escalation?.id}</h3>
            <p className="text-sm text-gray-600 mt-1">{escalation?.question}</p>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-lg">
            <X size={20} className="text-gray-600" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Escalation Details */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Machine</p>
              <p className="text-sm font-bold text-gray-900">{escalation?.machine}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Operator</p>
              <p className="text-sm font-bold text-gray-900">{escalation?.operator}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Date</p>
              <p className="text-sm font-bold text-gray-900">{escalation?.date}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Priority</p>
              <span className={`inline-block px-2 py-1 rounded text-xs font-bold uppercase ${
                escalation?.priority === "high" ? "bg-red-100 text-red-800" :
                escalation?.priority === "medium" ? "bg-orange-100 text-orange-800" :
                "bg-blue-100 text-blue-800"
              }`}>{escalation?.priority}</span>
            </div>
          </div>

          {/* Original Question */}
          <div>
            <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
              <MessageSquare size={18} />
              Question
            </h4>
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-gray-900">{escalation?.question}</p>
            </div>
          </div>

          {/* Retrieved Evidence */}
          {escalation?.retrieved.length > 0 && (
            <div>
              <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                <FileText size={18} />
                Retrieved Evidence ({escalation?.retrieved.length})
              </h4>
              <div className="space-y-2">
                {escalation?.retrieved.map((item: any, idx: any) => (
                  <div key={idx} className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <span className="font-semibold text-sm text-gray-900">{item.doc}</span>
                      <span className="text-xs font-bold text-orange-600">{Math.round(item.score * 100)}%</span>
                    </div>
                    <p className="text-xs text-gray-700">{item.passage}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Status Dropdown */}
          <div>
            <h4 className="font-bold text-gray-900 mb-3">Status</h4>
            <div className="relative">
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none text-sm font-semibold"
              >
                <option>Pending</option>
                <option>In Review</option>
                <option>Resolved</option>
              </select>
            </div>
          </div>

          {/* Internal Notes */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-bold text-gray-900 flex items-center gap-2">
                <Edit2 size={18} />
                Internal Notes
              </h4>
              <button
                onClick={() => setShowNotes(!showNotes)}
                className="text-xs font-semibold text-orange-600 hover:text-orange-700"
              >
                {showNotes ? "Hide" : "Show"}
              </button>
            </div>
            {showNotes && (
              <div className="space-y-2">
                <p className="text-sm text-gray-700 p-3 bg-gray-50 border border-gray-200 rounded-lg">
                  {escalation?.notes}
                </p>
                <textarea
                  value={internalNotes}
                  onChange={(e) => setInternalNotes(e.target.value)}
                  placeholder="Add internal notes here..."
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none text-sm h-24 resize-none"
                />
                <button
                  onClick={handleUpdateNotes}
                  disabled={submitting || !internalNotes}
                  className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  {submitting ? <Loader2 size={16} className="animate-spin" /> : <CheckCircle size={16} />}
                  Save Notes
                </button>
              </div>
            )}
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

            <div className="flex gap-3">
              <button
                onClick={handleUpdateStatus}
                disabled={submitting}
                className="flex-1 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:bg-gray-400 disabled:cursor-not-allowed font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                {submitting ? <Loader2 size={16} className="animate-spin" /> : <Clock size={16} />}
                Update Status
              </button>
              <button
                onClick={onClose}
                className="px-4 py-2 border-2 border-gray-900 text-gray-900 rounded-lg hover:bg-gray-50 font-semibold text-sm transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function DashboardEscalations() {
  const [selectedEscalation, setSelectedEscalation] = useState<any>(null);
  const [showModal, setShowModal] = useState(false);
  const [filterStatus, setFilterStatus] = useState("all");

  const getStatusColor = (s: any): any => {
    switch (s) {
      case "Pending":
        return { bg: "bg-red-100", text: "text-red-800", badge: "bg-red-600", icon: Clock };
      case "In Review":
        return { bg: "bg-orange-100", text: "text-orange-800", badge: "bg-orange-600", icon: User };
      case "Resolved":
        return { bg: "bg-green-100", text: "text-green-800", badge: "bg-green-600", icon: CheckCircle };
      default:
        return { bg: "bg-gray-100", text: "text-gray-800", badge: "bg-gray-600", icon: AlertCircle };
    }
  };

  const filteredEscalations = filterStatus === "all" 
    ? escalations 
    : escalations.filter(e => e.status === filterStatus);

  const statusCounts: Record<string, number> = {
    all: escalations.length,
    Pending: escalations.filter(e => e.status === "Pending").length,
    "In Review": escalations.filter(e => e.status === "In Review").length,
    Resolved: escalations.filter(e => e.status === "Resolved").length,
  };

  return (
    <div className="p-6 overflow-y-auto h-full">
      <div className="max-w-full w-full space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Escalations</h1>
          <p className="text-gray-600">Questions that require engineer review and response. Track status and manage resolutions.</p>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "All", key: "all", bg: "bg-blue-50", text: "text-blue-900", icon: AlertCircle },
            { label: "Pending", key: "Pending", bg: "bg-red-50", text: "text-red-900", icon: Clock },
            { label: "In Review", key: "In Review", bg: "bg-orange-50", text: "text-orange-900", icon: User },
            { label: "Resolved", key: "Resolved", bg: "bg-green-50", text: "text-green-900", icon: CheckCircle },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.key}
                onClick={() => setFilterStatus(item.key)}
                className={`p-4 rounded-lg border-2 transition-all text-left ${
                  filterStatus === item.key
                    ? `${item.bg} border-current`
                    : "bg-white border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <p className={`text-xs font-semibold uppercase ${item.text}`}>{item.label}</p>
                  <Icon size={18} className={item.text} />
                </div>
                <p className={`text-2xl font-bold ${item.text}`}>{statusCounts[item.key]}</p>
              </button>
            );
          })}
        </div>

        {/* Escalations List */}
        <div className="space-y-3">
          {filteredEscalations.map((esc) => {
            const colors = getStatusColor(esc.status);
            const StatusIcon = colors.icon;
            return (
              <div
                key={esc.id}
                onClick={() => {
                  setSelectedEscalation(esc);
                  setShowModal(true);
                }}
                className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md hover:border-gray-300 cursor-pointer transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-sm font-bold text-gray-500">{esc.id}</span>
                      <h3 className="text-lg font-bold text-gray-900">{esc.question}</h3>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <User size={14} />
                        {esc.operator}
                      </span>
                      <span>•</span>
                      <span>{esc.machine}</span>
                      <span>•</span>
                      <span>{esc.date}</span>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0 ml-4">
                    <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full font-semibold text-xs ${colors.bg} ${colors.text}`}>
                      <StatusIcon size={14} />
                      {esc.status}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
                  <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="text-xs text-blue-600 font-semibold mb-1">Engineer</p>
                    <p className="text-sm font-bold text-blue-900 truncate">{esc.engineer}</p>
                  </div>
                  <div className={`p-3 rounded-lg border ${
                    esc.priority === "high" ? "bg-red-50 border-red-200" :
                    esc.priority === "medium" ? "bg-orange-50 border-orange-200" :
                    "bg-blue-50 border-blue-200"
                  }`}>
                    <p className={`text-xs font-semibold mb-1 ${
                      esc.priority === "high" ? "text-red-600" :
                      esc.priority === "medium" ? "text-orange-600" :
                      "text-blue-600"
                    }`}>Priority</p>
                    <p className={`text-sm font-bold uppercase ${
                      esc.priority === "high" ? "text-red-900" :
                      esc.priority === "medium" ? "text-orange-900" :
                      "text-blue-900"
                    }`}>{esc.priority}</p>
                  </div>
                  <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                    <p className="text-xs text-green-600 font-semibold mb-1">Evidence</p>
                    <p className="text-sm font-bold text-green-900">{esc.retrieved.length} doc(s)</p>
                  </div>
                  <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                    <p className="text-xs text-purple-600 font-semibold mb-1">Status</p>
                    <p className="text-sm font-bold text-purple-900 truncate">{esc.status}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredEscalations.length === 0 && (
          <div className="text-center py-12 bg-gray-50 rounded-lg border border-gray-200">
            <AlertCircle size={32} className="mx-auto text-gray-400 mb-3" />
            <p className="text-gray-600">No escalations with status "{filterStatus}"</p>
          </div>
        )}

        {/* Detail Modal */}
        <DetailModal escalation={selectedEscalation} isOpen={showModal} onClose={() => setShowModal(false)} />
      </div>
    </div>
  );
}
