import { useState, useRef, useEffect } from "react";
import { Upload, FileText, Loader2, CheckCircle, AlertCircle, Trash2, RotateCcw, Package } from "lucide-react";
import axios from "axios";

interface Machine {
  machine_type: string;
  machine_name: string;
  document_count: number;
}

interface UploadedDoc {
  id: string;
  filename: string;
  machine_type: string;
  machine_name: string;
  category: string;
  status: "processing" | "indexed" | "failed";
  progress: number;
  created_at: string;
}

export default function DocumentUploadManager() {
  const [step, setStep] = useState<"select" | "upload" | "review">("select");
  const [machineType, setMachineType] = useState("");
  const [machineName, setMachineName] = useState("");
  const [machineInfo, setMachineInfo] = useState("");
  const [category, setCategory] = useState("operation_guide");
  const [description, setDescription] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [uploadedDocs, setUploadedDocs] = useState<UploadedDoc[]>([]);
  const [availableMachines, setAvailableMachines] = useState<Machine[]>([]);
  const [loadingDocs, setLoadingDocs] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const API_BASE = "http://localhost:8000/api";

  const fetchAvailableMachines = async () => {
    try {
      const response = await axios.get(`${API_BASE}/machines`);
      setAvailableMachines(response.data.machines || []);
    } catch (err) {
      console.error("Error fetching machines:", err);
    }
  };

  const fetchUploadedDocuments = async () => {
    setLoadingDocs(true);
    try {
      const response = await axios.get(`${API_BASE}/documents`);
      const docs = response.data.map((doc: any) => ({
        id: doc.id,
        filename: doc.original_filename,
        machine_type: doc.machine_type || "Unknown",
        machine_name: doc.machine_name || "Unknown",
        category: doc.category || "Unknown",
        status: doc.status,
        progress: doc.processing_progress,
        created_at: new Date(doc.created_at).toLocaleDateString(),
      }));
      
      // Poll for status updates on processing documents
      const processingDocs = docs.filter((d: any) => d.status === "processing");
      if (processingDocs.length > 0) {
        for (const doc of processingDocs) {
          const statusInterval = setInterval(async () => {
            try {
              const statusRes = await axios.get(`${API_BASE}/documents/${doc.id}/status`);
              setUploadedDocs((prevDocs) =>
                prevDocs.map((d) =>
                  d.id === doc.id
                    ? {
                        ...d,
                        status: statusRes.data.status,
                        progress: statusRes.data.processing_progress,
                      }
                    : d
                )
              );
              
              // Stop polling when done
              if (statusRes.data.status !== "processing") {
                clearInterval(statusInterval);
              }
            } catch (err) {
              clearInterval(statusInterval);
            }
          }, 2000); // Poll every 2 seconds
        }
      }
      
      setUploadedDocs(docs);
      console.log("📄 Fetched documents:", docs);
    } catch (err) {
      console.error("Error fetching documents:", err);
      setError("Failed to load documents. Please try again.");
    } finally {
      setLoadingDocs(false);
    }
  };

  // Auto-load documents when step changes to "review"
  useEffect(() => {
    if (step === "review") {
      fetchUploadedDocuments();
    }
  }, [step]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === "application/pdf") {
      setSelectedFile(file);
      setError(null);
    } else {
      setError("Please select a valid PDF file");
      setSelectedFile(null);
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile || !machineType || !machineName) {
      setError("Please fill all required fields");
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const formData = new FormData();
      formData.append("file", selectedFile);

      // Send as multipart with query parameters
      const uploadUrl = new URL(`${API_BASE}/documents/upload-engineer`);
      uploadUrl.searchParams.append("machine_type", machineType);
      uploadUrl.searchParams.append("machine_name", machineName);
      uploadUrl.searchParams.append("machine_info", machineInfo || "");
      uploadUrl.searchParams.append("category", category);
      uploadUrl.searchParams.append("description", description || "");
      uploadUrl.searchParams.append("created_by", "Engineer");

      const response = await axios.post(uploadUrl.toString(), formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setSuccess(
        `✅ Successfully uploaded "${selectedFile.name}" for ${machineType} - ${machineName}`
      );

      // Reset form
      setSelectedFile(null);
      setMachineType("");
      setMachineName("");
      setMachineInfo("");
      setCategory("operation_guide");
      setDescription("");
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      // Refresh lists
      fetchAvailableMachines();
      fetchUploadedDocuments();

      // Auto go back to select after 2 seconds
      setTimeout(() => {
        setStep("select");
        setSuccess(null);
      }, 2000);
    } catch (err: any) {
      setError(
        err.response?.data?.detail ||
        "Failed to upload document. Check backend connection."
      );
      console.error("Upload error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteDocument = async (docId: string) => {
    if (!window.confirm("Are you sure you want to delete this document?")) return;

    try {
      await axios.delete(`${API_BASE}/documents/${docId}`);
      setSuccess("Document deleted successfully");
      fetchUploadedDocuments();
    } catch (err) {
      setError("Failed to delete document");
      console.error(err);
    }
  };

  const handleReindex = async (docId: string) => {
    try {
      await axios.post(`${API_BASE}/documents/${docId}/reindex`);
      setSuccess("Document queued for re-indexing. It will be ready in 5-15 seconds.");
      setTimeout(() => fetchUploadedDocuments(), 2000);
    } catch (err) {
      setError("Failed to re-index document");
      console.error(err);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <Package size={28} />
          Document Management
        </h2>
        <p className="text-blue-100 text-sm mt-1">
          Upload and categorize machine manuals (Engineer Only)
        </p>
      </div>

      <div className="p-6">
        {/* Step Indicator */}
        <div className="flex gap-2 mb-6">
          {(["select", "upload", "review"] as const).map((s) => (
            <button
              key={s}
              onClick={() => setStep(s)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                step === s
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {s === "select" && "1. Select Machine"}
              {s === "upload" && "2. Upload PDF"}
              {s === "review" && "3. Review Docs"}
            </button>
          ))}
        </div>

        {/* Step 1: Select Machine */}
        {step === "select" && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <Package size={20} />
              Step 1: Machine Information
            </h3>

            <div className="grid md:grid-cols-2 gap-4">
              {/* Machine Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Machine Type *
                </label>
                <input
                  type="text"
                  value={machineType}
                  onChange={(e) => setMachineType(e.target.value)}
                  placeholder="e.g., CNC Lathe, CNC Mill, 3D Printer"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <p className="text-xs text-gray-500 mt-1">Type of machine (required)</p>
              </div>

              {/* Machine Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Machine Name/Model *
                </label>
                <input
                  type="text"
                  value={machineName}
                  onChange={(e) => setMachineName(e.target.value)}
                  placeholder="e.g., Faas CNC Lathe, Haas Mini Mill"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <p className="text-xs text-gray-500 mt-1">Specific machine model (required)</p>
              </div>
            </div>

            {/* Machine Info */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Machine Info (Optional)
              </label>
              <textarea
                value={machineInfo}
                onChange={(e) => setMachineInfo(e.target.value)}
                placeholder="e.g., Serial #, specifications, year of manufacture..."
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Document Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="operation_guide">Operation Guide</option>
                <option value="maintenance_manual">Maintenance Manual</option>
                <option value="troubleshooting">Troubleshooting Guide</option>
                <option value="parts_list">Parts List</option>
                <option value="safety_manual">Safety Manual</option>
              </select>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description (Optional)
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Brief description of the manual content..."
                rows={2}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Action Button */}
            <button
              onClick={() => setStep("upload")}
              disabled={!machineType || !machineName}
              className="w-full bg-blue-600 text-white font-medium py-3 rounded-lg hover:bg-blue-700 disabled:bg-gray-300 transition-colors"
            >
              Continue to Upload
            </button>
          </div>
        )}

        {/* Step 2: Upload PDF */}
        {step === "upload" && (
          <form onSubmit={handleUpload} className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <Upload size={20} />
              Step 2: Upload PDF for {machineType} - {machineName}
            </h3>

            {/* File Input */}
            <div
              className="border-2 border-dashed border-blue-300 rounded-lg p-8 text-center cursor-pointer hover:border-blue-500 transition-colors"
              onClick={() => fileInputRef.current?.click()}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="application/pdf"
                onChange={handleFileSelect}
                className="hidden"
              />

              {selectedFile ? (
                <div className="space-y-2">
                  <CheckCircle size={40} className="text-green-500 mx-auto" />
                  <p className="font-medium text-gray-900">{selectedFile.name}</p>
                  <p className="text-sm text-gray-500">
                    {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  <Upload size={40} className="text-blue-400 mx-auto" />
                  <p className="font-medium text-gray-900">Click to select PDF</p>
                  <p className="text-sm text-gray-500">or drag and drop</p>
                </div>
              )}
            </div>

            {/* Machine Summary */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm font-medium text-gray-900 flex items-center gap-2">
                <FileText size={18} className="text-blue-600" />
                Machine: <span className="text-blue-600">{machineType} - {machineName}</span>
              </p>
              {machineInfo && (
                <p className="text-sm text-gray-600 mt-1 flex items-center gap-2">
                  <Package size={18} className="text-blue-600" />
                  Info: <span>{machineInfo}</span>
                </p>
              )}
              <p className="text-sm text-gray-600 mt-1 flex items-center gap-2">
                <FileText size={18} className="text-blue-600" />
                Category: <span>{category}</span>
              </p>
            </div>

            {/* Error/Success Messages */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex gap-3">
                <AlertCircle size={20} className="text-red-600 flex-shrink-0" />
                <p className="text-sm text-red-700">{String(error)}</p>
              </div>
            )}

            {success && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex gap-3">
                <CheckCircle size={20} className="text-green-600 flex-shrink-0" />
                <p className="text-sm text-green-700">{success}</p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStep("select")}
                className="flex-1 bg-gray-200 text-gray-900 font-medium py-3 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Back
              </button>
              <button
                type="submit"
                disabled={!selectedFile || loading}
                className="flex-1 bg-blue-600 text-white font-medium py-3 rounded-lg hover:bg-blue-700 disabled:bg-gray-300 transition-colors flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 size={20} className="animate-spin" />
                    Uploading...
                  </>
                ) : (
                  <>
                    <Upload size={20} />
                    Upload & Process
                  </>
                )}
              </button>
            </div>
          </form>
        )}

        {/* Step 3: Review Documents */}
        {step === "review" && (
          <div className="space-y-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <FileText size={20} />
                Step 3: Uploaded Documents
              </h3>
              <button
                onClick={() => {
                  fetchUploadedDocuments();
                  fetchAvailableMachines();
                }}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
              >
                <RotateCcw size={16} />
                Refresh
              </button>
            </div>

            {/* Loading State */}
            {loadingDocs && uploadedDocs.length === 0 ? (
              <div className="text-center py-8">
                <Loader2 size={40} className="mx-auto mb-2 text-blue-600 animate-spin" />
                <p className="text-gray-600 font-medium">Loading documents...</p>
              </div>
            ) : uploadedDocs.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <FileText size={40} className="mx-auto mb-2 opacity-50" />
                <p>No documents uploaded yet</p>
              </div>
            ) : (
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {uploadedDocs.map((doc) => (
                  <div
                    key={doc.id}
                    className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <p className="font-medium text-gray-900 flex items-center gap-2">
                          <FileText size={18} className="text-blue-600" />
                          {doc.filename}
                        </p>
                        <p className="text-sm text-gray-600 mt-1">
                          {doc.machine_type} - {doc.machine_name}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {doc.category} • {doc.created_at}
                        </p>
                      </div>

                      {/* Status Badge */}
                      <div className="ml-4">
                        {doc.status === "indexed" ? (
                          <span className="inline-flex items-center gap-1 bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium">
                            <CheckCircle size={14} />
                            Ready
                          </span>
                        ) : doc.status === "processing" ? (
                          <span className="inline-flex items-center gap-1 bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-medium">
                            <Loader2 size={14} className="animate-spin" />
                            {Math.round(doc.progress)}%
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 bg-red-100 text-red-800 px-3 py-1 rounded-full text-xs font-medium">
                            <AlertCircle size={14} />
                            Failed
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Progress Bar */}
                    {doc.status === "processing" && (
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full transition-all"
                          style={{ width: `${doc.progress}%` }}
                        ></div>
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex gap-2 mt-3">
                      <button
                        onClick={() => handleReindex(doc.id)}
                        className="text-xs bg-blue-50 text-blue-600 hover:bg-blue-100 px-3 py-1 rounded transition-colors flex items-center gap-1"
                      >
                        <RotateCcw size={14} />
                        Re-index
                      </button>
                      <button
                        onClick={() => handleDeleteDocument(doc.id)}
                        className="text-xs bg-red-50 text-red-600 hover:bg-red-100 px-3 py-1 rounded transition-colors flex items-center gap-1 ml-auto"
                      >
                        <Trash2 size={14} />
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
