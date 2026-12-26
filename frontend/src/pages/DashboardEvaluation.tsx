import { useAuth } from "../contexts/AuthContext";
import { Navigate } from "react-router-dom";
import { BarChart3, TrendingUp, Award, Zap, Lock } from "lucide-react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";

const performanceData = [
  { metric: "Query Speed", value: 95 },
  { metric: "Accuracy", value: 92 },
  { metric: "Safety Coverage", value: 98 },
  { metric: "User Satisfaction", value: 87 },
  { metric: "Uptime", value: 99.8 },
];

const qualityTrendData = [
  { month: "Jan", accuracy: 85, hallucination: 5, citations: 92 },
  { month: "Feb", accuracy: 87, hallucination: 4.2, citations: 94 },
  { month: "Mar", accuracy: 89, hallucination: 3.8, citations: 95 },
  { month: "Apr", accuracy: 91, hallucination: 3.2, citations: 96 },
  { month: "May", accuracy: 92, hallucination: 2.8, citations: 97 },
  { month: "Jun", accuracy: 92, hallucination: 2.5, citations: 99 },
];

const docCoverageData = [
  { category: "CNC Machines", coverage: 94, recommended: 100 },
  { category: "Safety Procedures", coverage: 100, recommended: 100 },
  { category: "Maintenance", coverage: 87, recommended: 95 },
  { category: "Troubleshooting", coverage: 91, recommended: 100 },
  { category: "Operations", coverage: 85, recommended: 90 },
];

export default function DashboardEvaluation() {
  const { userProfile } = useAuth();

  // Admin-only access
  if (userProfile?.role !== "admin") {
    return (
      <div className="p-8 h-full flex items-center justify-center">
        <div className="text-center">
          <Lock className="w-16 h-16 text-orange-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Admin Only</h2>
          <p className="text-gray-600">System evaluation is restricted to administrators.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 overflow-y-auto h-full bg-gray-50">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">System Evaluation</h1>
          <p className="text-gray-600">Monitor performance metrics and quality improvements</p>
        </div>

        {/* Key Metrics Summary - Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: "Overall Accuracy", value: "92%", trend: "+2.1%", icon: Zap, color: "orange" },
            { label: "Hallucination Rate", value: "2.5%", trend: "-2.3%", icon: Award, color: "red" },
            { label: "Documents Indexed", value: "2,847", trend: "+156", icon: BarChart3, color: "blue" },
            { label: "Coverage Score", value: "91%", trend: "+4.2%", icon: TrendingUp, color: "green" },
          ].map((metric, idx) => {
            const Icon = metric.icon;
            const colorClasses = {
              orange: "from-orange-50 to-orange-100 border-orange-200",
              red: "from-red-50 to-red-100 border-red-200",
              blue: "from-blue-50 to-blue-100 border-blue-200",
              green: "from-green-50 to-green-100 border-green-200",
            };
            const textColors = {
              orange: "text-orange-600 text-orange-700 text-orange-900",
              red: "text-red-600 text-red-700 text-red-900",
              blue: "text-blue-600 text-blue-700 text-blue-900",
              green: "text-green-600 text-green-700 text-green-900",
            };
            return (
              <div
                key={idx}
                className={`bg-gradient-to-br ${colorClasses[metric.color as keyof typeof colorClasses]} rounded-xl border p-6 shadow-sm hover:shadow-md transition-shadow`}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className={`p-2 rounded-lg bg-white/60`}>
                    <Icon className={`text-${metric.color}-600`} size={20} />
                  </div>
                  <p className={`text-xs font-bold uppercase tracking-wide ${textColors[metric.color as keyof typeof textColors].split(" ")[0]}`}>
                    {metric.label}
                  </p>
                </div>
                <p className={`text-3xl font-bold mb-2 ${textColors[metric.color as keyof typeof textColors].split(" ")[2]}`}>
                  {metric.value}
                </p>
                <p className={`text-sm font-semibold ${textColors[metric.color as keyof typeof textColors].split(" ")[1]}`}>
                  {metric.trend}
                </p>
              </div>
            );
          })}
        </div>

        {/* System Performance Metrics */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900">System Performance Metrics</h2>
            <p className="text-gray-600 text-sm mt-1">Radar view of key system performance indicators</p>
          </div>
          <ResponsiveContainer width="100%" height={350}>
            <RadarChart data={performanceData}>
              <PolarGrid stroke="#e5e7eb" />
              <PolarAngleAxis dataKey="metric" stroke="#9ca3af" style={{ fontSize: "12px" }} />
              <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="#9ca3af" />
              <Radar name="Performance Score" dataKey="value" stroke="#EA580C" fill="#EA580C" fillOpacity={0.6} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1f2937",
                  border: "1px solid #374151",
                  borderRadius: "8px",
                  color: "#fff",
                  fontSize: "12px",
                }}
              />
              <Legend />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Quality Improvement Trend */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Quality Improvement Trend</h2>
            <p className="text-gray-600 text-sm mt-1">Historical accuracy, citations, and hallucination rates over time</p>
          </div>
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={qualityTrendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1f2937",
                  border: "1px solid #374151",
                  borderRadius: "8px",
                  color: "#fff",
                  fontSize: "12px",
                }}
              />
              <Legend wrapperStyle={{ paddingTop: "20px" }} />
              <Line type="monotone" dataKey="accuracy" stroke="#10b981" strokeWidth={3} name="Accuracy %" dot={{ r: 4 }} />
              <Line type="monotone" dataKey="citations" stroke="#EA580C" strokeWidth={3} name="Citation Accuracy %" dot={{ r: 4 }} />
              <Line
                type="monotone"
                dataKey="hallucination"
                stroke="#ef4444"
                strokeWidth={3}
                name="Hallucination Rate %"
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Documentation Coverage */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Documentation Coverage by Category</h2>
            <p className="text-gray-600 text-sm mt-1">Current coverage vs. recommended targets across all categories</p>
          </div>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={docCoverageData} layout="vertical" margin={{ left: 150 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis type="number" stroke="#9ca3af" />
              <YAxis dataKey="category" type="category" stroke="#9ca3af" width={140} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1f2937",
                  border: "1px solid #374151",
                  borderRadius: "8px",
                  color: "#fff",
                  fontSize: "12px",
                }}
              />
              <Legend wrapperStyle={{ paddingTop: "20px" }} />
              <Bar dataKey="coverage" fill="#10b981" name="Current Coverage %" />
              <Bar dataKey="recommended" fill="#93c5fd" name="Recommended Target %" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Improvement Recommendations */}
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border border-blue-200 shadow-sm p-8">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-blue-900">Improvement Recommendations</h2>
            <p className="text-blue-700 text-sm mt-1">Priority actions to enhance system performance</p>
          </div>
          <div className="space-y-4">
            {[
              {
                title: "Update Maintenance Documentation",
                description: "Current coverage is 87%, target 95%. This would improve troubleshooting accuracy by ~3.2%",
              },
              {
                title: "Add 23 Escalated Query Solutions",
                description: "Creating docs for these would eliminate future escalations (avg 4.2 queries/month)",
              },
              {
                title: "Optimize Response Length",
                description: "Mobile operators report 23% drop-off on responses > 400 words",
              },
            ].map((rec, idx) => (
              <div key={idx} className="bg-white rounded-lg p-4 border border-blue-100">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
                    {idx + 1}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{rec.title}</p>
                    <p className="text-gray-600 text-sm mt-1">{rec.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer spacer */}
        <div className="h-4" />
      </div>
    </div>
  );
}
