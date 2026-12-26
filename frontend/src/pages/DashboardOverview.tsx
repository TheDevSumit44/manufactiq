import { useEffect, useState } from 'react';
import { TrendingUp, TrendingDown, AlertCircle, Zap, Shield, Clock, MessageSquare, Upload, AlertTriangle } from 'lucide-react';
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
} from 'recharts';
import { getAnalyticsSummary, subscribeToRecentActivity } from '../utils/firestore';

export default function DashboardOverview() {
  const [analytics, setAnalytics] = useState({
    totalQueries: 0,
    totalHelpful: 0,
    totalEscalated: 0,
    avgResponseTimeMs: 0,
    helpfulRate: 0,
  });

  const [queryTrendData, setQueryTrendData] = useState<any[]>([]);
  const [recentActivity, setRecentActivity] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch analytics data
    const fetchAnalytics = async () => {
      const data = await getAnalyticsSummary(7);
      setAnalytics(data);
      
      // Format for chart
      if (data.dailyData) {
        const chartData = data.dailyData.map((d: any) => ({
          day: new Date(d.date).toLocaleDateString('en-US', { weekday: 'short' }),
          queries: d.queries,
          helpful: d.helpful,
          escalated: d.escalated,
        }));
        setQueryTrendData(chartData);
      }
      
      setLoading(false);
    };

    fetchAnalytics();

    // Subscribe to real-time activity updates
    const unsubscribe = subscribeToRecentActivity((activities) => {
      const formatted = activities.map((a: any) => ({
        id: a.id,
        type: 'question',
        user: 'Operator',
        machine: a.machine,
        text: a.query,
        timestamp: a.timestamp,
        status: a.helpful ? 'helpful' : a.escalated ? 'escalated' : 'pending',
      }));
      setRecentActivity(formatted);
    }, 10);

    return unsubscribe;
  }, []);

  // Calculate escalation rate
  const escalationRate = analytics.totalQueries > 0 
    ? ((analytics.totalEscalated / analytics.totalQueries) * 100).toFixed(1)
    : '0.0';

  const stats = [
    {
      title: 'Query Accuracy',
      value: `${analytics.helpfulRate.toFixed(1)}%`,
      change: '+0%',
      icon: Zap,
      positive: true,
      bg: 'bg-blue-50',
      color: 'text-blue-600',
    },
    {
      title: 'Avg Response Time',
      value: `${(analytics.avgResponseTimeMs / 1000).toFixed(1)}s`,
      change: '-0s',
      icon: Clock,
      positive: true,
      bg: 'bg-green-50',
      color: 'text-green-600',
    },
    {
      title: 'Total Queries',
      value: analytics.totalQueries.toString(),
      change: `+${analytics.totalHelpful}`,
      icon: MessageSquare,
      positive: true,
      bg: 'bg-purple-50',
      color: 'text-purple-600',
    },
    {
      title: 'Escalation Rate',
      value: `${escalationRate}%`,
      change: `${analytics.totalEscalated} escalated`,
      icon: AlertCircle,
      positive: analytics.totalEscalated === 0,
      bg: 'bg-red-50',
      color: 'text-red-600',
    },
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'question':
        return <MessageSquare size={18} className="text-blue-600" />;
      case 'upload':
        return <Upload size={18} className="text-green-600" />;
      case 'feedback':
        return <AlertTriangle size={18} className="text-orange-600" />;
      default:
        return <MessageSquare size={18} className="text-gray-600" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const statusConfig: any = {
      helpful: { bg: 'bg-green-100', text: 'text-green-800', label: 'Helpful' },
      unhelpful: { bg: 'bg-red-100', text: 'text-red-800', label: 'Not Helpful' },
      escalated: { bg: 'bg-orange-100', text: 'text-orange-800', label: 'Escalated' },
      success: { bg: 'bg-blue-100', text: 'text-blue-800', label: 'Success' },
      pending: { bg: 'bg-gray-100', text: 'text-gray-800', label: 'Pending' },
    };
    const config = statusConfig[status] || statusConfig.pending;
    return <span className={`px-2 py-1 rounded text-xs font-semibold ${config.bg} ${config.text}`}>{config.label}</span>;
  };

  if (loading) {
    return (
      <div className="p-6 h-full flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500">Loading analytics...</p>
        </div>
      </div>
    );
  }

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
                <div className="flex items-center gap-2">
                  {stat.positive ? (
                    <TrendingUp size={16} className={`${stat.color}`} />
                  ) : (
                    <TrendingDown size={16} className={`${stat.color}`} />
                  )}
                  <span className={`text-xs font-semibold ${stat.color}`}>
                    {stat.change}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Query Trend */}
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <h2 className="text-lg font-bold text-gray-900 mb-4">📊 Query Trend (7 Days)</h2>
            {queryTrendData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={queryTrendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="queries" fill="#2563EB" name="Total Queries" />
                  <Bar dataKey="helpful" fill="#16A34A" name="Helpful" />
                  <Bar dataKey="escalated" fill="#DC2626" name="Escalated" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-80 flex items-center justify-center text-gray-500">
                No data yet
              </div>
            )}
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <h2 className="text-lg font-bold text-gray-900 mb-4">🔔 Recent Activity</h2>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {recentActivity.length > 0 ? (
                recentActivity.map((activity) => (
                  <div
                    key={activity.id}
                    className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex-shrink-0 mt-1">
                      {getActivityIcon(activity.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-900 truncate">
                        {activity.machine}
                      </p>
                      <p className="text-xs text-gray-600 mt-0.5 line-clamp-2">
                        {activity.text}
                      </p>
                      <div className="flex items-center justify-between mt-2">
                        <p className="text-xs text-gray-500">
                          {new Date(activity.timestamp).toLocaleTimeString()}
                        </p>
                        {getStatusBadge(activity.status)}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-gray-500 text-center py-8">No recent activity</p>
              )}
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-green-50 rounded-xl p-6 border border-green-200">
            <h3 className="text-sm font-semibold text-green-900 mb-2">✓ Helpful Responses</h3>
            <p className="text-3xl font-bold text-green-900">{analytics.totalHelpful}</p>
            <p className="text-xs text-green-700 mt-1">Out of {analytics.totalQueries} queries</p>
          </div>

          <div className="bg-orange-50 rounded-xl p-6 border border-orange-200">
            <h3 className="text-sm font-semibold text-orange-900 mb-2">⬆ Escalations</h3>
            <p className="text-3xl font-bold text-orange-900">{analytics.totalEscalated}</p>
            <p className="text-xs text-orange-700 mt-1">{escalationRate}% escalation rate</p>
          </div>

          <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
            <h3 className="text-sm font-semibold text-blue-900 mb-2">⏱ Avg Response</h3>
            <p className="text-3xl font-bold text-blue-900">
              {(analytics.avgResponseTimeMs / 1000).toFixed(1)}s
            </p>
            <p className="text-xs text-blue-700 mt-1">Average response time</p>
          </div>
        </div>
      </div>
    </div>
  );
}
