import { useState, useEffect } from "react";
import { ChevronDown, Loader2, Zap, CheckCircle, RotateCcw } from "lucide-react";
import axios from "axios";

interface Machine {
  machine_type: string;
  machine_name: string;
  document_count: number;
}

interface Document {
  id: string;
  filename: string;
  category: string;
  description?: string;
  machine_info?: string;
  created_by: string;
  created_at: string;
}

interface MachineSelectorsProps {
  onMachineSelect: (machineType: string, machineName: string, documentId: string) => void;
  selectedMachineType?: string;
  selectedMachineName?: string;
  selectedDocumentId?: string;
}

export default function MachineSelector({
  onMachineSelect,
  selectedMachineType: propMachineType,
  selectedMachineName: propMachineName,
  selectedDocumentId: propDocumentId,
}: MachineSelectorsProps) {
  const [machines, setMachines] = useState<Machine[]>([]);
  const [documents, setDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [showDocuments, setShowDocuments] = useState(false);
  const [selectedMachineType, setSelectedMachineType] = useState<string>(propMachineType || "");
  const [selectedMachineName, setSelectedMachineName] = useState<string>(propMachineName || "");
  const [selectedDocumentId, setSelectedDocumentId] = useState<string>(propDocumentId || "");

  const API_BASE = "http://localhost:8000/api";

  useEffect(() => {
    fetchMachines();
  }, []);

  const fetchMachines = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_BASE}/machines`);
      setMachines(response.data.machines || []);
    } catch (error) {
      console.error("Error fetching machines:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchDocuments = async (machineType: string, machineName: string) => {
    try {
      const response = await axios.get(`${API_BASE}/documents-by-machine`, {
        params: { machine_type: machineType, machine_name: machineName },
      });
      setDocuments(response.data.documents || []);
    } catch (error) {
      console.error("Error fetching documents:", error);
    }
  };

  const handleMachineSelect = (machine: Machine) => {
    setSelectedMachineType(machine.machine_type);
    setSelectedMachineName(machine.machine_name);
    fetchDocuments(machine.machine_type, machine.machine_name);
    setShowDropdown(false);
    setShowDocuments(true);
  };

  const handleDocumentSelect = (doc: Document) => {
    setSelectedDocumentId(doc.id);
    onMachineSelect(selectedMachineType, selectedMachineName, doc.id);
    setShowDocuments(false);
    setShowDropdown(false);
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
      <h3 className="text-sm font-semibold text-gray-900 mb-4 flex items-center gap-2">
        <Zap size={18} className="text-blue-600" />
        Select Machine to Query
      </h3>

      {/* Machine Selector */}
      <div className="relative mb-4">
        <button
          onClick={() => {
            setShowDropdown(!showDropdown);
            setShowDocuments(false);
          }}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white text-left flex justify-between items-center hover:border-gray-400 transition-colors"
        >
          <span className="text-sm font-medium text-gray-900">
            {selectedMachineType && selectedMachineName
              ? `${selectedMachineType} - ${selectedMachineName}`
              : "Select a Machine..."}
          </span>
          <ChevronDown
            size={20}
            className={`text-gray-600 transition-transform ${
              showDropdown ? "rotate-180" : ""
            }`}
          />
        </button>

        {/* Machine Dropdown */}
        {showDropdown && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-300 rounded-lg shadow-lg z-50">
            {loading ? (
              <div className="p-4 flex items-center justify-center gap-2 text-gray-600">
                <Loader2 size={18} className="animate-spin" />
                Loading machines...
              </div>
            ) : machines.length === 0 ? (
              <div className="p-4 text-sm text-gray-600 text-center">
                No machines available. Upload a document first.
              </div>
            ) : (
              <div className="max-h-64 overflow-y-auto">
                {machines.map((machine, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleMachineSelect(machine)}
                    className="w-full px-4 py-3 text-left hover:bg-blue-50 border-b border-gray-100 last:border-b-0 transition-colors"
                  >
                    <p className="font-medium text-gray-900">
                      {machine.machine_type}
                    </p>
                    <p className="text-xs text-gray-600">
                      {machine.machine_name} •{" "}
                      <span className="text-blue-600">
                        {machine.document_count} doc
                        {machine.document_count !== 1 ? "s" : ""}
                      </span>
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Document Selector */}
      {selectedMachineType && selectedMachineName && (
        <div className="relative">
          <button
            onClick={() => setShowDocuments(!showDocuments)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white text-left flex justify-between items-center hover:border-gray-400 transition-colors"
          >
            <span className="text-sm font-medium text-gray-900">
              {selectedDocumentId
                ? documents.find((d) => d.id === selectedDocumentId)?.filename ||
                  "Select a Manual..."
                : "Select a Manual..."}
            </span>
            <ChevronDown
              size={20}
              className={`text-gray-600 transition-transform ${
                showDocuments ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Documents Dropdown */}
          {showDocuments && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-300 rounded-lg shadow-lg z-50">
              {documents.length === 0 ? (
                <div className="p-4 text-sm text-gray-600 text-center">
                  No documents available
                </div>
              ) : (
                <div className="max-h-64 overflow-y-auto">
                  {documents.map((doc) => (
                    <button
                      key={doc.id}
                      onClick={() => handleDocumentSelect(doc)}
                      className="w-full px-4 py-3 text-left hover:bg-blue-50 border-b border-gray-100 last:border-b-0 transition-colors"
                    >
                      <p className="font-medium text-gray-900 text-sm">
                        {doc.filename}
                      </p>
                      <p className="text-xs text-gray-600">
                        {doc.category} • By {doc.created_by}
                      </p>
                      {doc.description && (
                        <p className="text-xs text-gray-500 mt-1">{doc.description}</p>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Info Box */}
          {selectedDocumentId && (
            <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg flex items-start gap-2">
              <CheckCircle size={16} className="text-blue-600 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-blue-900">
                Ready to ask questions about <strong>{selectedMachineType}</strong>
              </p>
            </div>
          )}
        </div>
      )}

      {/* Refresh Button */}
      <button
        onClick={fetchMachines}
        className="w-full mt-4 text-sm text-blue-600 hover:text-blue-700 font-medium py-2 hover:bg-blue-50 rounded-lg transition-colors flex items-center justify-center gap-2"
      >
        <RotateCcw size={16} />
        Refresh Machines
      </button>
    </div>
  );
}
