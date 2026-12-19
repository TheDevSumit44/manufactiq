import { AlertTriangle, MessageSquare, Clock, CheckCircle } from "lucide-react";

export default function DashboardKnowledgeGaps() {
  const gaps = [
    {
      id: 1,
      title: "CNC-07 Error Code E-445",
      description: "No documentation found for this error. 12 operators have asked about it.",
      severity: "high",
      queries: 12,
      status: "pending",
    },
    {
      id: 2,
      title: "Tool Change Procedures for Fanuc",
      description: "Incomplete documentation. Missing steps 5-8 in the tool change process.",
      severity: "high",
      queries: 8,
      status: "pending",
    },
    {
      id: 3,
      title: "Spindle Speed Optimization",
      description: "Common question but limited guidance in documentation.",
      severity: "medium",
      queries: 6,
      status: "pending",
    },
    {
      id: 4,
      title: "Coolant System Maintenance",
      description: "Documentation exists but is outdated (v1.2 from 2022).",
      severity: "medium",
      queries: 5,
      status: "resolved",
    },
  ];

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case "high":
        return { bg: "bg-red-100", text: "text-red-700", badge: "bg-red-600 text-white" };
      case "medium":
        return { bg: "bg-yellow-100", text: "text-yellow-700", badge: "bg-yellow-600 text-white" };
      default:
        return { bg: "bg-green-100", text: "text-green-700", badge: "bg-green-600 text-white" };
    }
  };

  return (
    <div className="p-6 overflow-y-auto h-full flex justify-center">
      <div className="max-w-full w-full space-y-8">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <p className="text-xs font-semibold text-gray-600 uppercase mb-2">Critical Gaps</p>
          <div className="flex items-center gap-3">
            <p className="text-3xl font-bold text-gray-900">2</p>
            <span className="px-2 py-1 bg-red-600 text-white text-xs font-semibold rounded">Critical</span>
          </div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <p className="text-xs font-semibold text-gray-600 uppercase mb-2">Medium Priority</p>
          <div className="flex items-center gap-3">
            <p className="text-3xl font-bold text-gray-900">2</p>
            <span className="px-2 py-1 bg-yellow-600 text-white text-xs font-semibold rounded">Medium</span>
          </div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <p className="text-xs font-semibold text-gray-600 uppercase mb-2">Resolved</p>
          <div className="flex items-center gap-3">
            <p className="text-3xl font-bold text-gray-900">1</p>
            <span className="px-2 py-1 bg-green-600 text-white text-xs font-semibold rounded">Resolved</span>
          </div>
        </div>
      </div>

      {/* Gaps List */}
      <div className="space-y-4">
        {gaps.map((gap) => {
          const colors = getSeverityBadge(gap.severity);
          return (
            <div
              key={gap.id}
              className="rounded-lg border border-gray-200 bg-white p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-start gap-3 flex-1">
                  <AlertTriangle size={20} className="mt-0.5 flex-shrink-0 text-gray-600" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-bold text-sm text-gray-900">{gap.title}</h4>
                      <span className={`px-2 py-0.5 text-xs font-semibold rounded ${colors.badge}`}>
                        {gap.severity === "high" ? "Critical" : "Medium"}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">{gap.description}</p>
                  </div>
                </div>
                <div className="text-right flex-shrink-0 ml-4">
                  <div className="inline-flex items-center gap-1 px-3 py-1 bg-gray-100 rounded-full">
                    <MessageSquare size={14} className="text-gray-600" />
                    <span className="font-bold text-sm text-gray-900">{gap.queries}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                <span className={`text-xs font-semibold px-2 py-1 rounded flex items-center gap-1 ${
                  gap.status === "resolved" 
                    ? "bg-green-100 text-green-700" 
                    : "bg-yellow-100 text-yellow-700"
                }`}>
                  {gap.status === "resolved" ? (
                    <>
                      <CheckCircle size={14} />
                      Resolved
                    </>
                  ) : (
                    <>
                      <Clock size={14} />
                      Pending
                    </>
                  )}
                </span>
                {gap.status === "pending" && (
                  <button className="px-3 py-1.5 bg-orange-600 hover:bg-orange-700 text-white rounded-lg text-xs font-semibold transition-colors">
                    Create Documentation
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
      </div>
    </div>
  );
}
