import { FileText, Download, Trash2, Eye, Search, Upload, X, CheckCircle, Clock } from "lucide-react";
import { useState, useEffect } from "react";
import { useAuthStore } from "../store";
import { useAuth } from "../contexts/AuthContext";
import { checkPermission } from "../utils/permissions";
import DocumentAPI from "../services/api";
import DocumentUploadManager from "../components/DocumentUploadManager";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  ScatterChart,
  Scatter,
} from "recharts";

const docUsageData = [
  { doc: "CNC-04 Manual", queries: 342, accuracy: 94, queries7d: 42 },
  { doc: "Safety Guide", queries: 289, accuracy: 98, queries7d: 35 },
  { doc: "Maintenance", queries: 198, accuracy: 91, queries7d: 28 },
  { doc: "Troubleshooting", queries: 156, accuracy: 89, queries7d: 18 },
  { doc: "Operations", queries: 128, accuracy: 86, queries7d: 12 },
];

const docTrendData = [
  { day: "Mon", queries: 42, newDocs: 0, updates: 1 },
  { day: "Tue", queries: 48, newDocs: 1, updates: 0 },
  { day: "Wed", queries: 52, newDocs: 0, updates: 2 },
  { day: "Thu", queries: 56, newDocs: 2, updates: 1 },
  { day: "Fri", queries: 61, newDocs: 1, updates: 0 },
  { day: "Sat", queries: 38, newDocs: 0, updates: 0 },
  { day: "Sun", queries: 35, newDocs: 0, updates: 1 },
];

const ProcessingModal = ({ doc, isOpen, onClose, progress = 0 }: any) => {
  if (!isOpen) return null;

  const steps = [
    { label: "Uploaded", status: progress > 0 ? "complete" : "pending" },
    { label: "Extracted", status: progress > 20 ? "complete" : progress > 0 ? "in-progress" : "pending" },
    { label: "Analyzed", status: progress > 40 ? "complete" : progress > 20 ? "in-progress" : "pending" },
    { label: "Indexed", status: progress > 70 ? "complete" : progress > 40 ? "in-progress" : "pending" },
    { label: "Complete", status: progress >= 100 ? "complete" : progress > 70 ? "in-progress" : "pending" },
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-8 max-w-md w-full mx-4">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h3 className="text-lg font-bold text-gray-900">Processing Status</h3>
            <p className="text-sm text-gray-600 mt-1">{doc?.original_filename}</p>
          </div>
          {progress >= 100 && (
            <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-lg">
              <X size={20} className="text-gray-600" />
            </button>
          )}
        </div>

        <div className="space-y-4 mb-6">
          {steps.map((step, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <div className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center bg-gray-200">
                {step.status === "complete" && <CheckCircle size={16} className="text-green-600" />}
                {step.status === "in-progress" && <Clock size={16} className="text-orange-600 animate-spin" />}
                {step.status === "pending" && <div className="w-2 h-2 bg-gray-400 rounded-full" />}
              </div>
              <span className={`text-sm font-medium ${
                step.status === "complete" ? "text-green-600" :
                step.status === "in-progress" ? "text-orange-600" :
                "text-gray-500"
              }`}>{step.label}</span>
            </div>
          ))}
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden mb-4">
          <div 
            className="h-full bg-orange-600 transition-all duration-300" 
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="text-xs text-gray-600 mb-6 text-center">{Math.round(progress)}% Complete</p>

        <div className="p-4 bg-blue-50 rounded-lg border border-blue-200 mb-6">
          <p className="text-xs text-blue-800"><strong>Tip:</strong> Processing usually takes 2-5 minutes. You can close this window and check back later.</p>
        </div>

        <button
          onClick={onClose}
          disabled={progress < 100}
          className="w-full px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:bg-gray-400 disabled:cursor-not-allowed font-semibold text-sm transition-colors"
        >
          {progress < 100 ? "Processing..." : "Done"}
        </button>
      </div>
    </div>
  );
};

const VersionHistoryModal = ({ doc, isOpen, onClose, versions = [], onRollback }: any) => {
  const [selectedVersion, setSelectedVersion] = useState<string | null>(null);
  const [changeSummary, setChangeSummary] = useState("");
  const [isRollingBack, setIsRollingBack] = useState(false);

  if (!isOpen) return null;

  const handleRollback = async () => {
    if (!selectedVersion) return;
    
    try {
      setIsRollingBack(true);
      await onRollback(selectedVersion, changeSummary);
      setSelectedVersion(null);
      setChangeSummary("");
      setIsRollingBack(false);
      onClose();
    } catch (error) {
      console.error("Rollback error:", error);
      setIsRollingBack(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-8 max-w-2xl w-full mx-4 max-h-96 overflow-y-auto">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h3 className="text-lg font-bold text-gray-900">Version History</h3>
            <p className="text-sm text-gray-600 mt-1">{doc?.original_filename}</p>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-lg">
            <X size={20} className="text-gray-600" />
          </button>
        </div>

        {versions.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500">No version history available</p>
          </div>
        ) : (
          <>
            <div className="space-y-3 mb-6">
              {versions.map((v: any) => (
                <div 
                  key={v.id} 
                  onClick={() => !v.is_current && setSelectedVersion(v.id)}
                  className={`p-4 border border-gray-200 rounded-lg cursor-pointer transition-all ${
                    selectedVersion === v.id ? "border-orange-500 bg-orange-50" : "hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-gray-900">v{v.version_number}</span>
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${
                          v.is_current ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"
                        }`}>{v.is_current ? "Current" : "Previous"}</span>
                      </div>
                      <p className="text-xs text-gray-600 mt-1">Uploaded {new Date(v.created_at).toLocaleDateString()} by {v.created_by}</p>
                      {v.change_summary && <p className="text-xs text-gray-500 mt-1">{v.change_summary}</p>}
                    </div>
                  </div>
                  <p className="text-xs text-gray-500">{(v.file_size / 1024 / 1024).toFixed(2)} MB</p>
                </div>
              ))}
            </div>

            {selectedVersion && !versions.find((v: any) => v.id === selectedVersion)?.is_current && (
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Rollback Reason</label>
                <textarea
                  value={changeSummary}
                  onChange={(e) => setChangeSummary(e.target.value)}
                  placeholder="Why are you rolling back to this version?"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none text-sm resize-none h-20"
                />
                <div className="flex gap-2 mt-4">
                  <button
                    onClick={() => setSelectedVersion(null)}
                    className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 font-semibold text-sm"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleRollback}
                    disabled={!changeSummary || isRollingBack}
                    className="flex-1 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:bg-gray-400 disabled:cursor-not-allowed font-semibold text-sm"
                  >
                    {isRollingBack ? "Rolling back..." : "Confirm Rollback"}
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default function DashboardDocuments() {
  const { user } = useAuthStore();
  const { userProfile } = useAuth();
  const canUpload = checkPermission(user?.role!, "canUploadDocuments") || userProfile?.role === "engineer";
  const canDelete = checkPermission(user?.role!, "canEditSettings") || userProfile?.role === "engineer";
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [dragActive, setDragActive] = useState(false);
  const [documents, setDocuments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  
  const [selectedDoc, setSelectedDoc] = useState<any>(null);
  const [showProcessingModal, setShowProcessingModal] = useState(false);
  const [showVersionModal, setShowVersionModal] = useState(false);
  const [processingProgress, setProcessingProgress] = useState(0);
  const [versionHistory, setVersionHistory] = useState<any[]>([]);
  const [uploadingDocId, setUploadingDocId] = useState<string | null>(null);

  // Load documents on mount
  useEffect(() => {
    loadDocuments();
  }, []);

  // Poll for processing status if document is uploading
  useEffect(() => {
    if (!uploadingDocId) return;

    const interval = setInterval(async () => {
      try {
        const status = await DocumentAPI.getProcessingStatus(uploadingDocId);
        setProcessingProgress(status.processing_progress);

        if (status.status === "indexed" || status.status === "failed") {
          setUploadingDocId(null);
          loadDocuments();
        }
      } catch (error) {
        console.error("Error checking status:", error);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [uploadingDocId]);

  const loadDocuments = async () => {
    try {
      setLoading(true);
      setError("");
      const docs = await DocumentAPI.getDocuments(0, 100);
      setDocuments(docs);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load documents");
      console.error("Error loading documents:", err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "indexed":
      case "published":
        return { bg: "bg-green-100", text: "text-green-700", badge: "bg-green-500" };
      case "processing":
        return { bg: "bg-blue-100", text: "text-blue-700", badge: "bg-blue-500" };
      case "failed":
        return { bg: "bg-red-100", text: "text-red-700", badge: "bg-red-500" };
      default:
        return { bg: "bg-gray-100", text: "text-gray-700", badge: "bg-gray-500" };
    }
  };

  const getStatusCount = (status: string) => {
    if (status === "all") return documents.length;
    return documents.filter(d => d.status.toLowerCase() === status.toLowerCase()).length;
  };

  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = doc.original_filename.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         doc.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || doc.status.toLowerCase() === statusFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  const handleDrag = (e: any) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = async (e: any) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    const files = e.dataTransfer.files;
    if (files && files[0]) {
      await handleFileUpload(files[0]);
    }
  };

  const handleFileUpload = async (file: File) => {
    try {
      setProcessingProgress(0);
      const doc = await DocumentAPI.uploadDocument(
        file,
        undefined,
        user?.name || "Engineer"
      );
      
      setSelectedDoc(doc);
      setUploadingDocId(doc.id);
      setShowProcessingModal(true);
      setProcessingProgress(5);
    } catch (err) {
      alert("Upload failed: " + (err instanceof Error ? err.message : "Unknown error"));
    }
  };

  const handleViewVersions = async (doc: any) => {
    try {
      const versions = await DocumentAPI.getVersionHistory(doc.id);
      setVersionHistory(versions);
      setSelectedDoc(doc);
      setShowVersionModal(true);
    } catch (err) {
      alert("Failed to load version history");
    }
  };

  const handleRollback = async (versionId: string, changeSummary: string) => {
    try {
      await DocumentAPI.rollbackVersion(
        selectedDoc!.id,
        versionId,
        changeSummary,
        user?.name || "Engineer"
      );
      await loadDocuments();
    } catch (err) {
      alert("Rollback failed: " + (err instanceof Error ? err.message : "Unknown error"));
    }
  };

  const handleDeleteDocument = async (docId: string) => {
    if (!confirm("Are you sure you want to delete this document?")) return;

    try {
      await DocumentAPI.deleteDocument(docId);
      await loadDocuments();
    } catch (err) {
      alert("Delete failed: " + (err instanceof Error ? err.message : "Unknown error"));
    }
  };

  return (
    <div className="p-6 overflow-y-auto h-full flex justify-center">
      <div className="max-w-full w-full space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Document Library</h1>
          <p className="text-gray-600">Manage documents and track versions. All uploads are automatically processed and indexed.</p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 p-4 rounded-lg">
            <p className="text-sm text-red-800">{error}</p>
          </div>
        )}

        {/* Status Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Total Documents", key: "all", bg: "bg-blue-100", text: "text-blue-900" },
            { label: "Processing", key: "processing", bg: "bg-blue-100", text: "text-blue-900" },
            { label: "Indexed", key: "indexed", bg: "bg-green-100", text: "text-green-900" },
            { label: "Failed", key: "failed", bg: "bg-red-100", text: "text-red-900" },
          ].map((item) => (
            <button
              key={item.key}
              onClick={() => setStatusFilter(item.key)}
              className={`p-4 rounded-lg border-2 transition-all ${
                statusFilter === item.key
                  ? `${item.bg} border-current`
                  : "bg-white border-gray-200 hover:border-gray-300"
              }`}
            >
              <p className="text-xs font-semibold text-gray-600 uppercase mb-1">{item.label}</p>
              <p className={`text-2xl font-bold ${item.text}`}>{getStatusCount(item.key)}</p>
            </button>
          ))}
        </div>

        {/* Drag & Drop Upload Zone */}
        {canUpload ? (
          <>
            {/* For Engineers: Show DocumentUploadManager */}
            {userProfile?.role === "engineer" ? (
              <>
                <div className="mb-6">
                  <DocumentUploadManager />
                </div>
              </>
            ) : (
              // For Admins: Show generic drag-drop upload
              <div
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-all ${
                  dragActive
                    ? "border-orange-500 bg-orange-50"
                    : "border-gray-300 bg-gray-50 hover:border-gray-400"
                }`}
              >
                <Upload size={32} className={`mx-auto mb-3 ${dragActive ? "text-orange-600" : "text-gray-400"}`} />
                <p className="text-sm font-semibold text-gray-900">Drag and drop documents here or click to browse</p>
                <p className="text-xs text-gray-600 mt-1">Supported: PDF, DOCX, TXT, MD (Max 50 MB)</p>
              </div>
            )}
          </>
        ) : null}

        {/* Search & Filters */}
        <div className="bg-white rounded-lg border border-gray-200 p-4 space-y-4">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search documents..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none text-sm"
              />
            </div>
          </div>
        </div>

        {/* Documents Table */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            {loading ? (
              <div className="p-8 text-center">
                <p className="text-gray-500">Loading documents...</p>
              </div>
            ) : filteredDocuments.length === 0 ? (
              <div className="p-8 text-center">
                <p className="text-gray-500">No documents found</p>
              </div>
            ) : (
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Doc ID</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Title</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Type</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Progress</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Owner</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredDocuments.map((doc) => {
                    const colors = getStatusColor(doc.status);
                    return (
                      <tr key={doc.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4">
                          <span className="font-semibold text-orange-600 text-sm">{doc.id}</span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-start gap-2">
                            <FileText className="text-orange-600 flex-shrink-0" size={18} />
                            <div>
                              <p className="font-semibold text-gray-900 text-sm">{doc.original_filename}</p>
                              <p className="text-xs text-gray-500">{(doc.file_size / 1024 / 1024).toFixed(2)} MB</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded">
                            {doc.file_type.toUpperCase()}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${colors.bg} ${colors.text}`}>
                            {doc.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-orange-600 transition-all duration-300" 
                                style={{ width: `${doc.processing_progress}%` }}
                              />
                            </div>
                            <span className="text-xs text-gray-600">{Math.round(doc.processing_progress)}%</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">{doc.created_by}</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <button 
                              onClick={() => handleViewVersions(doc)}
                              className="p-1.5 hover:bg-blue-100 rounded-lg transition-colors" 
                              title="View Versions"
                            >
                              <Eye size={18} className="text-blue-600" />
                            </button>
                            <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors" title="Download">
                              <Download size={18} className="text-gray-600" />
                            </button>
                            {canDelete && (
                              <button 
                                onClick={() => handleDeleteDocument(doc.id)}
                                className="p-1.5 hover:bg-red-100 rounded-lg transition-colors" 
                                title="Delete"
                              >
                                <Trash2 size={18} className="text-red-600" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* Document Usage Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Top Documents Bar Chart */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Top Documents by Queries</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={docUsageData}
                layout="vertical"
                margin={{ top: 5, right: 30, left: 200, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis type="number" stroke="#9ca3af" />
                <YAxis dataKey="doc" type="category" stroke="#9ca3af" width={190} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1f2937",
                    border: "1px solid #374151",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                />
                <Bar dataKey="queries" fill="#EA580C" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Document Accuracy vs Usage */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Document Quality: Accuracy vs Queries</h3>
            <ResponsiveContainer width="100%" height={300}>
              <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="queries" name="Queries" stroke="#9ca3af" />
                <YAxis dataKey="accuracy" name="Accuracy %" stroke="#9ca3af" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1f2937",
                    border: "1px solid #374151",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                  cursor={{ strokeDasharray: "3 3" }}
                />
                <Scatter name="Documents" data={docUsageData} fill="#EA580C" />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Weekly Activity Trend */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Weekly Activity: Queries & Document Updates</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={docTrendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="day" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1f2937",
                  border: "1px solid #374151",
                  borderRadius: "8px",
                  color: "#fff",
                }}
              />
              <Legend />
              <Line type="monotone" dataKey="queries" stroke="#EA580C" strokeWidth={2} name="Queries" />
              <Line type="monotone" dataKey="updates" stroke="#10b981" strokeWidth={2} name="Updates" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Modals */}
        <ProcessingModal 
          doc={selectedDoc} 
          isOpen={showProcessingModal} 
          onClose={() => setShowProcessingModal(false)} 
          progress={processingProgress}
        />
        <VersionHistoryModal 
          doc={selectedDoc} 
          isOpen={showVersionModal} 
          onClose={() => setShowVersionModal(false)} 
          versions={versionHistory}
          onRollback={handleRollback}
        />
      </div>
    </div>
  );
}
