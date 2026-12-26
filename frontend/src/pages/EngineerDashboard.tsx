import { useState, useRef } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useDocumentStore } from "../store";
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
import DocumentUploadManager from "../components/DocumentUploadManager";

export default function EngineerDashboard() {
  const { userProfile } = useAuth();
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

        {/* New Document Upload Manager */}
        <DocumentUploadManager />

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
