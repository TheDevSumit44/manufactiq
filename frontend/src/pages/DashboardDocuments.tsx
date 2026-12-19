import { FileText, Download, Trash2, Eye, Search, DownloadIcon } from "lucide-react";
import { useState } from "react";
import { useAuthStore } from "../store";
import { checkPermission } from "../utils/permissions";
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

export default function DashboardDocuments() {
  const { user } = useAuthStore();
  const canUpload = checkPermission(user?.role!, "canUploadDocuments");
  const canDelete = checkPermission(user?.role!, "canEditSettings");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  
  const documents = [
    {
      id: "DOC-2026-0122",
      name: "CNC-04 Operating Manual",
      type: "PDF",
      size: "24.5 MB",
      version: "v3.2",
      uploadedBy: "Mike Engineer",
      uploadedDate: "Dec 15, 2024",
      queries: 342,
      status: "Effective",
    },
    {
      id: "DOC-2026-0123",
      name: "Safety Procedures Guide",
      type: "PDF",
      size: "8.3 MB",
      version: "v2.1",
      uploadedBy: "Sarah Manager",
      uploadedDate: "Dec 10, 2024",
      queries: 189,
      status: "In Review",
    },
    {
      id: "DOC-2026-0119",
      name: "Maintenance Checklist",
      type: "PDF",
      size: "2.1 MB",
      version: "v1.0",
      uploadedBy: "John Operator",
      uploadedDate: "Dec 5, 2024",
      queries: 76,
      status: "Draft",
    },
    {
      id: "DOC-2026-0125",
      name: "Tool Replacement Procedure",
      type: "PDF",
      size: "5.2 MB",
      version: "v1.5",
      uploadedBy: "Mike Engineer",
      uploadedDate: "Dec 1, 2024",
      queries: 143,
      status: "Pending Approval",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Draft":
        return { bg: "bg-gray-100", text: "text-gray-700", badge: "bg-gray-500" };
      case "In Review":
        return { bg: "bg-orange-100", text: "text-orange-700", badge: "bg-orange-500" };
      case "Pending Approval":
        return { bg: "bg-purple-100", text: "text-purple-700", badge: "bg-purple-500" };
      case "Effective":
        return { bg: "bg-green-100", text: "text-green-700", badge: "bg-green-500" };
      case "Obsolete":
        return { bg: "bg-red-100", text: "text-red-700", badge: "bg-red-500" };
      default:
        return { bg: "bg-gray-100", text: "text-gray-700", badge: "bg-gray-500" };
    }
  };

  const getStatusCount = (status: string) => {
    if (status === "all") return documents.length;
    return documents.filter(d => d.status === status).length;
  };

  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         doc.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || doc.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-6 overflow-y-auto h-full flex justify-center">
      <div className="max-w-full w-full space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Document Library</h1>
          <p className="text-gray-600">Manage controlled documents through the approval workflow. Documents that complete approval appear in the Published Documents library.</p>
        </div>

        {/* Workflow Status */}
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <p className="text-xs font-semibold text-gray-500 uppercase mb-3">Workflow:</p>
          <div className="flex items-center gap-2 text-sm">
            <span className="font-semibold text-gray-700">Draft</span>
            <span className="text-gray-400">→</span>
            <span className="text-orange-600 font-semibold">In Review</span>
            <span className="text-gray-400">→</span>
            <span className="text-purple-600 font-semibold">Pending Approval</span>
            <span className="text-gray-400">→</span>
            <span className="text-green-600 font-semibold">Published (Effective)</span>
          </div>
        </div>

        {/* Status Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {[
            { label: "Draft", key: "Draft", bg: "bg-gray-100", text: "text-gray-900" },
            { label: "In Review", key: "In Review", bg: "bg-orange-100", text: "text-orange-900" },
            { label: "Pending Approval", key: "Pending Approval", bg: "bg-purple-100", text: "text-purple-900" },
            { label: "Effective", key: "Effective", bg: "bg-green-100", text: "text-green-900" },
            { label: "All", key: "all", bg: "bg-blue-100", text: "text-blue-900" },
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
              <p className={`text-xs font-semibold text-gray-600 uppercase mb-1`}>{item.label}</p>
              <p className={`text-2xl font-bold ${item.text}`}>{getStatusCount(item.key)}</p>
            </button>
          ))}
        </div>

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
            <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold text-sm flex items-center gap-2">
              <DownloadIcon size={16} />
              Export Excel
            </button>
            {canUpload && (
              <button className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors font-semibold text-sm">
                + New Document
              </button>
            )}
          </div>
        </div>

        {/* Documents Table */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Doc #</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Title</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Type</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Version</th>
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
                            <p className="font-semibold text-gray-900 text-sm">{doc.name}</p>
                            <p className="text-xs text-gray-500">Outline: {doc.queries} queries</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded">
                          {doc.type}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${colors.bg} ${colors.text}`}>
                          {doc.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900 font-medium">{doc.version}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{doc.uploadedBy}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button className="p-1.5 hover:bg-blue-100 rounded-lg transition-colors" title="View">
                            <Eye size={18} className="text-blue-600" />
                          </button>
                          <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors" title="Download">
                            <Download size={18} className="text-gray-600" />
                          </button>
                          {canDelete && (
                            <button className="p-1.5 hover:bg-red-100 rounded-lg transition-colors" title="Delete">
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
            {filteredDocuments.length === 0 && (
              <div className="p-8 text-center">
                <p className="text-gray-500">No documents found matching your criteria</p>
              </div>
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
      </div>
    </div>
  );
}
