import { BarChart3, TrendingUp, Award, Zap } from "lucide-react";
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
  return (
    <div className="p-6 space-y-6 overflow-y-auto h-full flex justify-center">
      <div className="max-w-full w-full">
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-6">System Performance Metrics</h3>
        <ResponsiveContainer width="100%" height={300}>
          <RadarChart data={performanceData}>
            <PolarGrid stroke="#e5e7eb" />
            <PolarAngleAxis dataKey="metric" stroke="#9ca3af" />
            <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="#9ca3af" />
            <Radar name="Performance Score" dataKey="value" stroke="#EA580C" fill="#EA580C" fillOpacity={0.6} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1f2937",
                border: "1px solid #374151",
                borderRadius: "8px",
                color: "#fff",
              }}
            />
            <Legend />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {/* Quality Improvement Trend */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-6">Quality Improvement Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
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
              }}
            />
            <Legend />
            <Line type="monotone" dataKey="accuracy" stroke="#10b981" strokeWidth={2} name="Accuracy %" />
            <Line type="monotone" dataKey="citations" stroke="#EA580C" strokeWidth={2} name="Citation Accuracy %" />
            <Line
              type="monotone"
              dataKey="hallucination"
              stroke="#ef4444"
              strokeWidth={2}
              name="Hallucination Rate %"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Documentation Coverage */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-6">Documentation Coverage by Category</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={docCoverageData} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis type="number" stroke="#9ca3af" />
            <YAxis dataKey="category" type="category" stroke="#9ca3af" width={120} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1f2937",
                border: "1px solid #374151",
                borderRadius: "8px",
                color: "#fff",
              }}
            />
            <Legend />
            <Bar dataKey="coverage" fill="#10b981" name="Current Coverage %" />
            <Bar dataKey="recommended" fill="#93c5fd" name="Recommended Target %" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Key Metrics Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Overall Accuracy", value: "92%", trend: "+2.1%", icon: Zap },
          { label: "Hallucination Rate", value: "2.5%", trend: "-2.3%", icon: Award },
          { label: "Documents Indexed", value: "2,847", trend: "+156", icon: BarChart3 },
          { label: "Coverage Score", value: "91%", trend: "+4.2%", icon: TrendingUp },
        ].map((metric, idx) => {
          const Icon = metric.icon;
          return (
            <div key={idx} className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg border border-orange-200 p-4">
              <div className="flex items-center gap-2 mb-2">
                <Icon className="text-orange-600" size={18} />
                <p className="text-xs font-semibold text-orange-700 uppercase">{metric.label}</p>
              </div>
              <p className="text-2xl font-bold text-orange-900 mb-1">{metric.value}</p>
              <p className="text-xs text-orange-700 font-semibold">{metric.trend}</p>
            </div>
          );
        })}
      </div>

      {/* Improvement Recommendations */}
      <div className="bg-blue-50 rounded-xl border border-blue-200 p-6">
        <h3 className="text-lg font-bold text-blue-900 mb-4">Improvement Recommendations</h3>
        <ul className="space-y-3">
          <li className="flex items-start gap-3">
            <span className="text-blue-600 font-bold">•</span>
            <span className="text-blue-900 text-sm">
              <strong>Update Maintenance Documentation:</strong> Current coverage is 87%, target 95%. This would improve
              troubleshooting accuracy by ~3.2%
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-blue-600 font-bold">•</span>
            <span className="text-blue-900 text-sm">
              <strong>Add 23 Escalated Query Solutions:</strong> Creating docs for these would eliminate future escalations
              (avg 4.2 queries/month)
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-blue-600 font-bold">•</span>
            <span className="text-blue-900 text-sm">
              <strong>Optimize Response Length:</strong> Mobile operators report 23% drop-off on responses {'>'} 400 words
            </span>
          </li>
        </ul>
      </div>
      </div>
    </div>
  );
}
