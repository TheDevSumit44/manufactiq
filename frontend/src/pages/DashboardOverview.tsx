import { TrendingUp, TrendingDown, AlertCircle, Zap, Shield, Clock, MessageSquare, Upload, AlertTriangle } from "lucide-react";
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
  PieChart,
  Pie,
  Cell,
} from "recharts";

const queryTrendData = [
  { day: "Mon", queries: 142, helpful: 118, escalated: 8 },
  { day: "Tue", queries: 156, helpful: 132, escalated: 6 },
  { day: "Wed", queries: 168, helpful: 148, escalated: 7 },
  { day: "Thu", queries: 174, helpful: 155, escalated: 9 },
  { day: "Fri", queries: 192, helpful: 167, escalated: 11 },
  { day: "Sat", queries: 118, helpful: 105, escalated: 4 },
  { day: "Sun", queries: 98, helpful: 87, escalated: 3 },
];

const machineUsageData = [
  { name: "CNC-04", value: 342, fill: "#EA580C" },
  { name: "CNC-07", value: 287, fill: "#F97316" },
  { name: "CNC-11", value: 198, fill: "#FB923C" },
  { name: "Others", value: 103, fill: "#FDBA74" },
];

const operatorDemographics = [
  { operator: "John Doe", queries: 142, helpful: 92, avgTime: "2.1s" },
  { operator: "Sarah Smith", queries: 118, helpful: 98, avgTime: "2.3s" },
  { operator: "Mike Johnson", queries: 108, helpful: 89, avgTime: "2.5s" },
  { operator: "Lisa Brown", queries: 96, helpful: 78, avgTime: "2.2s" },
  { operator: "Tom Wilson", queries: 87, helpful: 72, avgTime: "2.4s" },
];

const responseTimeData = [
  { hour: "00:00", avgTime: 2.8 },
  { hour: "04:00", avgTime: 2.4 },
  { hour: "08:00", avgTime: 2.1 },
  { hour: "12:00", avgTime: 2.5 },
  { hour: "16:00", avgTime: 2.3 },
  { hour: "20:00", avgTime: 2.6 },
  { hour: "23:00", avgTime: 2.4 },
];

const recentActivity = [
  { id: 1, type: "question", user: "John Doe", machine: "CNC-04", text: "How to calibrate spindle offset?", timestamp: "2 mins ago", status: "helpful" },
  { id: 2, type: "upload", user: "Engineer Mike", machine: "CNC-07", text: "Uploaded maintenance manual v2.5", timestamp: "15 mins ago", status: "success" },
  { id: 3, type: "question", user: "Sarah Smith", machine: "CNC-11", text: "What are feed rate limits?", timestamp: "28 mins ago", status: "escalated" },
  { id: 4, type: "feedback", user: "Tom Wilson", machine: "CNC-04", text: "Marked answer as not helpful", timestamp: "1 hour ago", status: "unhelpful" },
  { id: 5, type: "question", user: "Lisa Brown", machine: "CNC-07", text: "How to replace coolant filter?", timestamp: "2 hours ago", status: "helpful" },
];

const unansweredTopics = [
  { topic: "Thermal Compensation", count: 12, machines: ["CNC-04", "CNC-07"] },
  { topic: "Advanced G-Code Cycles", count: 8, machines: ["CNC-11"] },
  { topic: "Network Configuration", count: 6, machines: ["All"] },
  { topic: "Error Code 2847", count: 5, machines: ["CNC-04"] },
  { topic: "Spindle Bearing Replacement", count: 4, machines: ["CNC-07", "CNC-11"] },
  { topic: "Servo Motor Calibration", count: 3, machines: ["CNC-07"] },
];

export default function DashboardOverview() {
  const stats = [
    {
      title: "Query Accuracy",
      value: "92%",
      change: "+3.2%",
      icon: Zap,
      positive: true,
      bg: "bg-blue-50",
      color: "text-blue-600",
    },
    {
      title: "Avg Response Time",
      value: "2.4s",
      change: "-0.3s",
      icon: Clock,
      positive: true,
      bg: "bg-green-50",
      color: "text-green-600",
    },
    {
      title: "Safety Warnings",
      value: "847",
      change: "+12%",
      icon: Shield,
      positive: false,
      bg: "bg-orange-50",
      color: "text-orange-600",
    },
    {
      title: "Issues Escalated",
      value: "23",
      change: "-8%",
      icon: AlertCircle,
      positive: true,
      bg: "bg-red-50",
      color: "text-red-600",
    },
  ];

  const getActivityIcon = (type) => {
    switch (type) {
      case "question":
        return <MessageSquare size={18} className="text-blue-600" />;
      case "upload":
        return <Upload size={18} className="text-green-600" />;
      case "feedback":
        return <AlertTriangle size={18} className="text-orange-600" />;
      default:
        return <MessageSquare size={18} className="text-gray-600" />;
    }
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      helpful: { bg: "bg-green-100", text: "text-green-800", label: "Helpful" },
      unhelpful: { bg: "bg-red-100", text: "text-red-800", label: "Not Helpful" },
      escalated: { bg: "bg-orange-100", text: "text-orange-800", label: "Escalated" },
      success: { bg: "bg-blue-100", text: "text-blue-800", label: "Success" },
    };
    const config = statusConfig[status] || statusConfig.helpful;
    return <span className={`px-2 py-1 rounded text-xs font-semibold ${config.bg} ${config.text}`}>{config.label}</span>;
  };

  return (
    <div className="p-6 overflow-y-auto h-full flex justify-center">
      <div className="max-w-full w-full space-y-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.title} className={`${stat.bg} rounded-xl p-6 border border-gray-200`}>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase mb-1">
                    {stat.title}
                  </p>
                  <h3 className="text-3xl font-bold text-gray-900">{stat.value}</h3>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`} style={{ backgroundColor: 'rgba(0,0,0,0.05)' }}>
                  <Icon size={24} />
                </div>
              </div>
              <div className={`flex items-center gap-2 ${stat.positive ? 'text-green-600' : 'text-red-600'}`}>
                {stat.positive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                <span className="text-sm font-semibold">{stat.change} this month</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Activity & Knowledge Gaps Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity Feed */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900">Recent Activity</h3>
            <p className="text-sm text-gray-600">Last 5 questions, uploads & feedback</p>
          </div>
          <div className="space-y-4">
            {recentActivity.map((item) => (
              <div key={item.id} className="flex items-start gap-4 p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors border border-transparent hover:border-gray-200">
                <div className="flex-shrink-0 mt-1">
                  {getActivityIcon(item.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{item.user}</p>
                      <p className="text-xs text-gray-600 mt-1">{item.text}</p>
                      <p className="text-xs text-gray-500 mt-2">{item.machine} · {item.timestamp}</p>
                    </div>
                    {getStatusBadge(item.status)}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 px-4 py-2 text-sm font-semibold text-orange-600 hover:bg-orange-50 rounded-lg border border-orange-200 transition-colors">
            View All Activity
          </button>
        </div>

        {/* Top Unanswered Topics */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900">Top Knowledge Gaps</h3>
            <p className="text-sm text-gray-600">Most frequently unanswered topics</p>
          </div>
          <div className="space-y-3">
            {unansweredTopics.map((gap, idx) => (
              <div key={idx} className="flex items-start justify-between p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors border border-transparent hover:border-gray-200">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <AlertCircle size={16} className="text-red-600 flex-shrink-0" />
                    <p className="font-semibold text-gray-900">{gap.topic}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-600">{gap.count} unanswered questions</span>
                    <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                      {gap.machines.join(", ")}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-red-600">{gap.count}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 px-4 py-2 text-sm font-semibold text-orange-600 hover:bg-orange-50 rounded-lg border border-orange-200 transition-colors">
            View all in Knowledge Gaps
          </button>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Query Trends Line Chart */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900">Weekly Query Trends</h3>
            <p className="text-sm text-gray-600">Queries by helpfulness</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={queryTrendData}>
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
              <Line type="monotone" dataKey="queries" stroke="#EA580C" strokeWidth={2} />
              <Line type="monotone" dataKey="helpful" stroke="#10b981" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Machine Usage Pie Chart */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900">Machine Usage Distribution</h3>
            <p className="text-sm text-gray-600">Queries per machine this month</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={machineUsageData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {machineUsageData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      {/* Response Time Analysis */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="mb-6">
          <h3 className="text-lg font-bold text-gray-900">Response Time Analysis</h3>
          <p className="text-sm text-gray-600">Average response time by hour of day</p>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={responseTimeData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="hour" stroke="#9ca3af" />
            <YAxis stroke="#9ca3af" label={{ value: "Time (seconds)", angle: -90, position: "insideLeft" }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1f2937",
                border: "1px solid #374151",
                borderRadius: "8px",
                color: "#fff",
              }}
            />
            <Bar dataKey="avgTime" fill="#EA580C" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Operator Demographics Table */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="mb-6">
          <h3 className="text-lg font-bold text-gray-900">Top Operators</h3>
          <p className="text-sm text-gray-600">Performance metrics by operator</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Operator</th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700">Queries</th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700">Helpful %</th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700">Avg Time</th>
              </tr>
            </thead>
            <tbody>
              {operatorDemographics.map((op, idx) => (
                <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium text-gray-900">{op.operator}</td>
                  <td className="text-right py-3 px-4">
                    <span className="font-bold text-orange-600">{op.queries}</span>
                  </td>
                  <td className="text-right py-3 px-4">
                    <div className="flex items-center justify-end gap-2">
                      <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-green-500"
                          style={{ width: `${(op.helpful / op.queries) * 100}%` }}
                        ></div>
                      </div>
                      <span className="font-semibold">{Math.round((op.helpful / op.queries) * 100)}%</span>
                    </div>
                  </td>
                  <td className="text-right py-3 px-4 text-gray-600">{op.avgTime}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      </div>
      </div>
    </div>
  );
}
