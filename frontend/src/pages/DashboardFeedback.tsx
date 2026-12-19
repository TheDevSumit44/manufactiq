import { ThumbsUp, ThumbsDown, Flag, MessageCircle, Star, Search } from "lucide-react";
import { useState } from "react";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";

const feedbackSummary = [
  { type: "Helpful", value: 342, fill: "#10b981" },
  { type: "Not Helpful", value: 48, fill: "#ef4444" },
  { type: "Escalated", value: 23, fill: "#EA580C" },
];

const feedbackTrend = [
  { week: "Week 1", helpful: 82, notHelpful: 8, escalated: 4 },
  { week: "Week 2", helpful: 85, notHelpful: 10, escalated: 5 },
  { week: "Week 3", helpful: 92, notHelpful: 12, escalated: 6 },
  { week: "Week 4", helpful: 96, notHelpful: 10, escalated: 5 },
  { week: "Week 5", helpful: 87, notHelpful: 8, escalated: 3 },
];

const machinesFeedback = [
  { machine: "CNC-04", helpful: 156, notHelpful: 18, escalated: 8 },
  { machine: "CNC-07", helpful: 128, notHelpful: 22, escalated: 12 },
  { machine: "CNC-11", helpful: 92, notHelpful: 10, escalated: 3 },
  { machine: "Others", helpful: 34, notHelpful: 8, escalated: 2 },
];

export default function DashboardFeedback() {
  const [searchTerm, setSearchTerm] = useState("");
  
  const feedback = [
    {
      id: 1,
      type: "helpful",
      query: "What should I check if spindle overheating occurs?",
      feedback: "Helpful",
      operator: "John Operator",
      machine: "CNC-04",
      date: "2 hours ago",
      comment: "Perfect explanation, solved the issue immediately",
      rating: 5,
    },
    {
      id: 2,
      type: "not_helpful",
      query: "How to adjust tool offset",
      feedback: "Not Helpful",
      operator: "Sarah Worker",
      machine: "CNC-07",
      date: "5 hours ago",
      comment: "Information was outdated, the actual procedure is different",
      rating: 2,
    },
    {
      id: 3,
      type: "escalated",
      query: "Emergency shutdown procedure",
      feedback: "Escalated",
      operator: "Mike Tech",
      machine: "CNC-11",
      date: "1 day ago",
      comment: "Needs engineer review, complex issue",
      rating: 3,
    },
    {
      id: 4,
      type: "helpful",
      query: "Coolant replacement steps",
      feedback: "Helpful",
      operator: "Lisa Maint",
      machine: "CNC-04",
      date: "2 days ago",
      comment: "Very clear instructions, easy to follow",
      rating: 5,
    },
  ];

  const averageRatingValue = feedback.reduce((sum, f) => sum + f.rating, 0) / feedback.length;
  const averageRating = averageRatingValue.toFixed(1);
  const totalRatings = feedback.length;

  const getRatingDistribution = () => {
    const dist: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    feedback.forEach(f => {
      dist[f.rating as keyof typeof dist]++;
    });
    return dist;
  };

  const ratingDist = getRatingDistribution();
  const filteredFeedback = feedback.filter(f => 
    f.query.toLowerCase().includes(searchTerm.toLowerCase()) ||
    f.operator.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={16}
            className={star <= rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}
          />
        ))}
      </div>
    );
  };

  const getFeedbackIcon = (type: string) => {
    switch (type) {
      case "helpful":
        return <ThumbsUp size={18} />;
      case "not_helpful":
        return <ThumbsDown size={18} />;
      case "escalated":
        return <Flag size={18} />;
      default:
        return <MessageCircle size={18} />;
    }
  };

  const getFeedbackBadge = (type: string) => {
    switch (type) {
      case "helpful":
        return { badge: "bg-green-600 text-white", icon: "text-green-600" };
      case "not_helpful":
        return { badge: "bg-red-600 text-white", icon: "text-red-600" };
      case "escalated":
        return { badge: "bg-orange-600 text-white", icon: "text-orange-600" };
      default:
        return { badge: "bg-gray-600 text-white", icon: "text-gray-600" };
    }
  };

  return (
    <div className="p-6 overflow-y-auto h-full flex justify-center">
      <div className="max-w-full w-full space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">AI Assistant Feedback</h1>
          <p className="text-gray-600">Track and analyze user feedback to improve AI Assistant responses. Documents that complete approval appear in the Published Documents library.</p>
        </div>

        {/* Top Rating Summary Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Average Rating Card */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <p className="text-xs font-semibold text-gray-500 uppercase mb-4">Average Rating</p>
            <div className="flex items-start gap-4">
              <div>
                <div className="text-4xl font-bold text-gray-900 mb-2">{averageRating}</div>
                <div className="mb-2">{renderStars(Math.round(averageRatingValue))}</div>
                <p className="text-sm text-gray-600">{totalRatings} total ratings</p>
              </div>
              <div className="flex-1 h-32 flex items-end gap-1">
                {[5, 4, 3, 2, 1].map((star) => (
                  <div key={star} className="flex-1 relative group" title={`${ratingDist[star]} ${star}-star ratings`}>
                    <div 
                      className="bg-yellow-400 rounded-t"
                      style={{ height: `${(ratingDist[star] / Math.max(...Object.values(ratingDist))) * 100}px` }}
                    ></div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Rating Distribution */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <p className="text-xs font-semibold text-gray-500 uppercase mb-4">Rating Distribution</p>
            <div className="space-y-3">
              {[5, 4, 3, 2, 1].map((star) => (
                <div key={star} className="flex items-center gap-3">
                  <span className="text-sm font-semibold text-gray-700 w-8">{star}★</span>
                  <div className="flex-1 bg-gray-200 rounded-full h-2 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        star === 5 ? 'bg-green-500' : 
                        star === 4 ? 'bg-blue-500' : 
                        star === 3 ? 'bg-yellow-500' : 
                        star === 2 ? 'bg-orange-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${(ratingDist[star] / totalRatings) * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-600 w-12 text-right">{ratingDist[star]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 gap-3">
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg border border-green-200 p-4">
              <p className="text-xs font-semibold text-green-600 uppercase mb-2">5-Star Ratings</p>
              <p className="text-3xl font-bold text-green-900">{ratingDist[5]}</p>
              <p className="text-xs text-green-700 mt-1">{((ratingDist[5] / totalRatings) * 100).toFixed(0)}% satisfaction</p>
            </div>
            <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-lg border border-red-200 p-4">
              <p className="text-xs font-semibold text-red-600 uppercase mb-2">Low Ratings (1-2)</p>
              <p className="text-3xl font-bold text-red-900">{ratingDist[1] + ratingDist[2]}</p>
              <p className="text-xs text-red-700 mt-1">{((( ratingDist[1] + ratingDist[2]) / totalRatings) * 100).toFixed(0)}% need improvement</p>
            </div>
          </div>
        </div>

        {/* Search & Filter */}
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search feedback by query or operator name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none text-sm"
            />
          </div>
        </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <p className="text-xs font-semibold text-gray-600 uppercase mb-2">Helpful</p>
          <div className="flex items-center gap-3">
            <p className="text-3xl font-bold text-gray-900">342</p>
            <span className="px-2 py-1 bg-green-600 text-white text-xs font-semibold rounded">+82%</span>
          </div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <p className="text-xs font-semibold text-gray-600 uppercase mb-2">Not Helpful</p>
          <div className="flex items-center gap-3">
            <p className="text-3xl font-bold text-gray-900">48</p>
            <span className="px-2 py-1 bg-red-600 text-white text-xs font-semibold rounded">-12%</span>
          </div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <p className="text-xs font-semibold text-gray-600 uppercase mb-2">Escalated</p>
          <div className="flex items-center gap-3">
            <p className="text-3xl font-bold text-gray-900">23</p>
            <span className="px-2 py-1 bg-orange-600 text-white text-xs font-semibold rounded">6%</span>
          </div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <p className="text-xs font-semibold text-gray-600 uppercase mb-2">Total</p>
          <div className="flex items-center gap-3">
            <p className="text-3xl font-bold text-gray-900">413</p>
            <span className="px-2 py-1 bg-blue-600 text-white text-xs font-semibold rounded">This month</span>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Feedback Distribution Pie Chart */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Feedback Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={feedbackSummary}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }: any) => `${name}: ${value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {feedbackSummary.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Weekly Feedback Trend */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Weekly Feedback Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={feedbackTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="week" stroke="#9ca3af" />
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
              <Line type="monotone" dataKey="helpful" stroke="#10b981" strokeWidth={2} />
              <Line type="monotone" dataKey="notHelpful" stroke="#ef4444" strokeWidth={2} />
              <Line type="monotone" dataKey="escalated" stroke="#EA580C" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Feedback by Machine */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-6">Feedback by Machine</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={machinesFeedback}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="machine" stroke="#9ca3af" />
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
            <Bar dataKey="helpful" fill="#10b981" />
            <Bar dataKey="notHelpful" fill="#ef4444" />
            <Bar dataKey="escalated" fill="#EA580C" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Feedback List */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-gray-900">Recent Feedback</h3>
        {filteredFeedback.map((item) => {
          const colors = getFeedbackBadge(item.type);
          return (
            <div key={item.id} className="rounded-lg border border-gray-200 bg-white p-4 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                <div className={`p-2 rounded-lg flex-shrink-0 ${colors.icon}`}>
                  {getFeedbackIcon(item.type)}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-bold text-sm text-gray-900">{item.query}</h4>
                        {renderStars(item.rating)}
                      </div>
                      <div className="flex items-center gap-3 text-xs text-gray-600">
                        <span>By {item.operator}</span>
                        <span>•</span>
                        <span>{item.machine}</span>
                        <span>•</span>
                        <span>{item.date}</span>
                      </div>
                    </div>
                    <span className={`px-2 py-1 rounded text-xs font-semibold whitespace-nowrap ${colors.badge}`}>
                      {item.feedback}
                    </span>
                  </div>
                  <div className="mt-3 p-3 bg-gray-50 rounded-lg border border-gray-100">
                    <p className="text-sm text-gray-700">{item.comment}</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
        {filteredFeedback.length === 0 && (
          <div className="text-center py-8">
            <p className="text-gray-500">No feedback found matching your search</p>
          </div>
        )}
      </div>
      </div>
    </div>
  );
}
