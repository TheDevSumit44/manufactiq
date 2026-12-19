import { TrendingUp, TrendingDown, AlertCircle, Zap, Shield, Clock } from "lucide-react";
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
