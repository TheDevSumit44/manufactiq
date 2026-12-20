import { ThumbsUp, ThumbsDown, Flag, MessageCircle, Star, Search, X, Loader2, AlertCircle, CheckCircle, FileText } from "lucide-react";
import { useState } from "react";
import { useAuthStore } from "../store";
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

const FeedbackDetailModal = ({ feedback, isOpen, onClose }: any) => {
  const { user } = useAuthStore();
  const [classification, setClassification] = useState<string | null>(null);
  const [engineerNotes, setEngineerNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  if (!isOpen || !feedback) return null;

  const handleReview = async () => {
    if (!classification) {
      setError("Please select a classification");
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      const response = await fetch(
        `http://localhost:8000/api/feedback/${feedback.id}/review?classification=${classification}&reviewed_by=${user?.name || "Engineer"}&engineer_notes=${encodeURIComponent(engineerNotes || "")}`,
        { method: "PATCH" }
      );

      if (!response.ok) {
        throw new Error("Failed to submit review");
      }

      setSuccess("Feedback review submitted successfully!");
      setTimeout(() => onClose(), 1500);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error occurred");
    } finally {
      setSubmitting(false);
    }
  };

  const classificationOptions = [
    { value: "correct_answer", label: "Correct Answer", desc: "Response was accurate and helpful" },
    { value: "incomplete_answer", label: "Incomplete Answer", desc: "Response was correct but missing details" },
    { value: "incorrect_retrieval", label: "Incorrect Retrieval", desc: "Wrong documents were retrieved" },
    { value: "incorrect_citation", label: "Incorrect Citation", desc: "Documents cited are not relevant" },
    { value: "outdated_documentation", label: "Outdated Documentation", desc: "Retrieved docs are out of date" },
    { value: "out_of_scope", label: "Out of Scope", desc: "Question is not applicable to this system" },
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl max-w-3xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200 flex items-start justify-between sticky top-0 bg-white">
          <div>
            <h3 className="text-lg font-bold text-gray-900">Feedback Review</h3>
            <p className="text-sm text-gray-600 mt-1">Review and classify operator feedback</p>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-lg">
            <X size={20} className="text-gray-600" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Original Question & Answer */}
          <div>
            <h4 className="font-bold text-gray-900 mb-3">Original Question</h4>
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-gray-900">{feedback.query}</p>
            </div>
          </div>

          {/* AI Response */}
          <div>
            <h4 className="font-bold text-gray-900 mb-3">AI Assistant Response</h4>
            <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
              <p className="text-sm text-gray-900">{feedback.answer || "No answer content available"}</p>
            </div>
          </div>

          {/* Retrieved Evidence */}
          <div>
            <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
              <FileText size={18} />
              Retrieved Passages
            </h4>
            {feedback.retrieved_docs && feedback.retrieved_docs.length > 0 ? (
              <div className="space-y-2">
                {feedback.retrieved_docs.map((doc: any, idx: any) => (
                  <div key={idx} className="p-3 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <span className="font-semibold text-sm text-gray-900">{doc.doc}</span>
                      <span className="text-xs font-bold text-green-600">{Math.round(doc.score * 100)}%</span>
                    </div>
                    <p className="text-xs text-gray-700">{doc.passage}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg text-center">
                <AlertCircle size={18} className="mx-auto text-gray-400 mb-2" />
                <p className="text-sm text-gray-600">No passages retrieved</p>
              </div>
            )}
          </div>

          {/* Operator Feedback */}
          <div>
            <h4 className="font-bold text-gray-900 mb-3">Operator Feedback & Rating</h4>
            <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
              <div className="flex items-center justify-between mb-3">
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={18}
                      className={star <= feedback.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}
                    />
                  ))}
                </div>
                <span className="text-sm font-bold text-gray-900">{feedback.rating}/5 Stars</span>
              </div>
              <p className="text-sm text-gray-700">{feedback.comment}</p>
            </div>
          </div>

          {/* Classification */}
          <div>
            <h4 className="font-bold text-gray-900 mb-3">Classification</h4>
            <div className="space-y-2">
              {classificationOptions.map((option) => (
                <label key={option.value} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-all">
                  <input
                    type="radio"
                    name="classification"
                    value={option.value}
                    checked={classification === option.value}
                    onChange={() => setClassification(option.value)}
                    className="w-4 h-4"
                  />
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{option.label}</p>
                    <p className="text-xs text-gray-600">{option.desc}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Engineer Notes */}
          <div>
            <label className="block font-bold text-gray-900 mb-3">Internal Notes</label>
            <textarea
              value={engineerNotes}
              onChange={(e) => setEngineerNotes(e.target.value)}
              placeholder="Add internal notes or action items..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none resize-none h-24"
            />
          </div>

          {/* Error/Success Messages */}
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-800">{error}</p>
            </div>
          )}

          {success && (
            <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-sm text-green-800">✓ {success}</p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t border-gray-200">
            <button
              onClick={handleReview}
              disabled={submitting || !classification}
              className="flex-1 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:bg-gray-400 disabled:cursor-not-allowed font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
            >
              {submitting ? <Loader2 size={16} className="animate-spin" /> : <CheckCircle size={16} />}
              Submit Review
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2 border-2 border-gray-900 text-gray-900 rounded-lg hover:bg-gray-50 font-semibold text-sm transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function DashboardFeedback() {
  const { user: authUser } = useAuthStore();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFeedback, setSelectedFeedback] = useState<any>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  
  const feedback = [
    {
      id: 1,
      type: "helpful",
      query: "What should I check if spindle overheating occurs?",
      answer: "To prevent spindle overheating: 1) Check coolant level and circulation, 2) Verify spindle bearing condition, 3) Reduce feed rate temporarily, 4) Inspect spindle for debris. If problem persists, contact maintenance.",
      feedback: "Helpful",
      operator: "John Operator",
      machine: "CNC-04",
      date: "2 hours ago",
      comment: "Perfect explanation, solved the issue immediately",
      rating: 5,
      retrieved_docs: [
        { doc: "CNC-04 Manual", passage: "Spindle bearing maintenance requires regular inspection...", score: 0.85 },
        { doc: "Maintenance Guide", passage: "Check thermal sensors monthly to prevent overheating...", score: 0.78 },
      ]
    },
    {
      id: 2,
      type: "not_helpful",
      query: "How to adjust tool offset",
      answer: "Tool offset adjustment: Access Parameter 7 → Select Machine Control → Input offset value → Press Enter.",
      feedback: "Not Helpful",
      operator: "Sarah Worker",
      machine: "CNC-07",
      date: "5 hours ago",
      comment: "Information was outdated, the actual procedure is different",
      rating: 2,
      retrieved_docs: [
        { doc: "Old Manual v2.1", passage: "Adjust tool offset using Parameter 5...", score: 0.42 },
      ]
    },
    {
      id: 3,
      type: "escalated",
      query: "Emergency shutdown procedure",
      answer: "Press the red emergency stop button located on the control panel. This will immediately halt all spindle and axis motion.",
      feedback: "Escalated",
      operator: "Mike Tech",
      machine: "CNC-11",
      date: "1 day ago",
      comment: "Needs engineer review, complex issue",
      rating: 3,
      retrieved_docs: []
    },
    {
      id: 4,
      type: "helpful",
      query: "Coolant replacement steps",
      answer: "Coolant replacement: 1) Drain existing coolant from reservoir, 2) Clean internal surfaces, 3) Add new coolant to specified level, 4) Run circulation pump for 5 minutes, 5) Verify mixture concentration with refractometer.",
      feedback: "Helpful",
      operator: "Lisa Maint",
      machine: "CNC-04",
      date: "2 days ago",
      comment: "Very clear instructions, easy to follow",
      rating: 5,
      retrieved_docs: [
        { doc: "Maintenance Manual", passage: "Coolant should be replaced every 500 operating hours...", score: 0.92 },
        { doc: "Safety Procedures", passage: "Dispose of old coolant according to local regulations...", score: 0.68 },
      ]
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
                    <button
                      onClick={() => {
                        setSelectedFeedback(item);
                        setShowDetailModal(true);
                      }}
                      className="ml-4 px-3 py-1 bg-orange-600 text-white rounded text-xs font-semibold hover:bg-orange-700 transition-colors whitespace-nowrap"
                    >
                      Review
                    </button>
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

        {/* Detail Modal */}
        <FeedbackDetailModal
          feedback={selectedFeedback}
          isOpen={showDetailModal}
          onClose={() => setShowDetailModal(false)}
        />
      </div>
      </div>
    </div>
  );
}
