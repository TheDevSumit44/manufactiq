import { useState, useRef } from "react";
import { useAuthStore, useDocumentStore } from "../store";
import { api } from "../api";
import {
  Upload,
  FileText,
  Loader2,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  BarChart3,
  HardDrive,
} from "lucide-react";

export default function EngineerDashboard() {
  const { user } = useAuthStore();
  const { loading, setLoading, setError, error } = useDocumentStore();
  const [machineId, setMachineId] = useState("CNC-04");
  const [version, setVersion] = useState("v1.0");
  const [sectionHint, setSectionHint] = useState("SOP / Manual");
  const [uploadedFiles, setUploadedFiles] = useState<
    Array<{
      filename: string;
      machine_id: string;
      version: string;
      chunks_created: number;
    }>
  >([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [healthData, setHealthData] = useState({
    indexed_chunks: 0,
    llm_model: "unknown",
    llm_provider: "unknown",
  });

  const fetchHealth = async () => {
    try {
      const health = await api.checkHealth();
      setHealthData({
        indexed_chunks: health.indexed_chunks,
        llm_model: health.llm_model,
        llm_provider: health.llm_provider,
      });
    } catch (error) {
      console.error("Error fetching health:", error);
    }
  };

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
    if (!selectedFile) {
      setError("Please select a file first");
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("file", selectedFile);
      formData.append("machine_id", machineId);
      formData.append("version", version);
      formData.append("section_hint", sectionHint);

      const response = await api.uploadDocument(formData);

      setUploadedFiles((prev) => [
        {
          filename: response.filename,
          machine_id: response.machine_id,
          version: response.version,
          chunks_created: response.chunks_created,
        },
        ...prev,
      ]);

      setSelectedFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
      setVersion("v1.0");
      setSectionHint("SOP / Manual");

      // Refresh health data
      fetchHealth();

      alert(
        `✅ Uploaded ${response.filename}\n- Machine: ${response.machine_id}\n- Version: ${response.version}\n- Chunks: ${response.chunks_created}`
      );
    } catch (err) {
      setError("Failed to upload document. Check backend connection.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Engineer Dashboard
            </h1>
            <p className="text-gray-600 mt-1">
              Manage machine manuals and system analytics
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* System Status */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div
            className="bg-white p-6 rounded-xl shadow border border-gray-200 cursor-pointer hover:shadow-lg transition-shadow"
            onClick={fetchHealth}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Indexed Chunks</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {healthData.indexed_chunks}
                </p>
              </div>
              <HardDrive className="text-primary-500" size={32} />
            </div>
            <p className="text-xs text-gray-500 mt-4">Click to refresh</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">LLM Provider</p>
                <p className="text-2xl font-bold text-gray-900 mt-2">
                  {healthData.llm_provider}
                </p>
              </div>
              <TrendingUp className="text-green-500" size={32} />
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Model</p>
                <p className="text-lg font-bold text-gray-900 mt-2 truncate">
                  {healthData.llm_model}
                </p>
              </div>
              <BarChart3 className="text-blue-500" size={32} />
            </div>
          </div>
        </div>

        {/* Upload Section */}
        <div className="bg-white rounded-xl shadow border border-gray-200 p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Upload Manual or SOP
          </h2>

          <form onSubmit={handleUpload} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Machine ID */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Machine ID
                </label>
                <select
                  value={machineId}
                  onChange={(e) => setMachineId(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary-500 focus:outline-none"
                >
                  <option value="CNC-04">CNC-04 (Haas VF-2)</option>
                  <option value="CNC-07">CNC-07 (Fanuc Robodrill)</option>
                  <option value="CNC-11">CNC-11 (Haas ST-20)</option>
                </select>
              </div>

              {/* Version */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Version
                </label>
                <input
                  type="text"
                  value={version}
                  onChange={(e) => setVersion(e.target.value)}
                  placeholder="v1.0"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Section Hint */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Section/Category
              </label>
              <input
                type="text"
                value={sectionHint}
                onChange={(e) => setSectionHint(e.target.value)}
                placeholder="e.g., Maintenance & Faults, Safety Procedures"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary-500 focus:outline-none"
              />
            </div>

            {/* File Upload */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                PDF File
              </label>
              <div
                className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:border-primary-500 transition-colors"
                onClick={() => fileInputRef.current?.click()}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf"
                  onChange={handleFileSelect}
                  className="hidden"
                />
                <Upload className="mx-auto text-gray-400 mb-3" size={32} />
                <p className="text-sm font-semibold text-gray-900">
                  {selectedFile ? selectedFile.name : "Click to select PDF"}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  or drag and drop your file
                </p>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded flex items-start gap-3">
                <AlertCircle className="text-red-500 flex-shrink-0 mt-0.5" size={20} />
                <div>
                  <p className="font-semibold text-red-900">{error}</p>
                </div>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading || !selectedFile}
              className="w-full bg-primary-500 hover:bg-primary-600 disabled:bg-gray-400 text-white font-bold py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  Uploading...
                </>
              ) : (
                <>
                  <Upload size={20} />
                  Upload Document
                </>
              )}
            </button>
          </form>
        </div>

        {/* Uploaded Files */}
        {uploadedFiles.length > 0 && (
          <div className="bg-white rounded-xl shadow border border-gray-200 p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Recently Uploaded
            </h2>
            <div className="space-y-4">
              {uploadedFiles.map((file, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-4 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <FileText className="text-primary-500 flex-shrink-0 mt-1" size={24} />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-semibold text-gray-900">
                        {file.filename}
                      </p>
                      <CheckCircle className="text-green-500" size={18} />
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm text-gray-600 mt-2">
                      <div>
                        <span className="text-xs text-gray-500">Machine</span>
                        <p className="font-semibold text-gray-900">
                          {file.machine_id}
                        </p>
                      </div>
                      <div>
                        <span className="text-xs text-gray-500">Version</span>
                        <p className="font-semibold text-gray-900">
                          {file.version}
                        </p>
                      </div>
                      <div>
                        <span className="text-xs text-gray-500">Chunks</span>
                        <p className="font-semibold text-gray-900">
                          {file.chunks_created}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Info Section */}
        <div className="mt-8 grid md:grid-cols-2 gap-6">
          <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded">
            <h3 className="font-bold text-blue-900 mb-2">📋 Version Control</h3>
            <p className="text-sm text-blue-800">
              When you upload v2.0 for a machine, the previous version is
              automatically deprecated. Operators always get answers from the
              latest version.
            </p>
          </div>
          <div className="bg-purple-50 border-l-4 border-purple-500 p-6 rounded">
            <h3 className="font-bold text-purple-900 mb-2">🧠 Auto-Indexing</h3>
            <p className="text-sm text-purple-800">
              PDFs are automatically parsed, chunked, and indexed with FAISS +
              BM25. No configuration needed!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
