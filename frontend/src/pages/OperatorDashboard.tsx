import { useState, useEffect } from "react";
import { useAuthStore } from "../store";
import { checkPermission } from "../utils/permissions";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  AlertCircle,
  ThumbsUp,
  BarChart3,
  FileText,
  Settings,
  Factory,
  Search,
  Bell,
  ChevronRight,
  ChevronLeft,
  Home,
  TrendingUp,
  MessageCircle,
  X,
  LogOut,
} from "lucide-react";

// Import dashboard pages
import AIAssistant from "./AIAssistant";
import DashboardOverview from "./DashboardOverview";
import DashboardDocuments from "./DashboardDocuments";
import DashboardKnowledgeGaps from "./DashboardKnowledgeGaps";
import DashboardFeedback from "./DashboardFeedback";
import DashboardEvaluation from "./DashboardEvaluation";
import DashboardSettings from "./DashboardSettings";

export default function OperatorDashboard() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState("ai-assistant");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);

  // Read tab from query parameter on mount
  useEffect(() => {
    const tabParam = searchParams.get("tab");
    if (tabParam) {
      setActiveTab(tabParam);
    }
  }, [searchParams]);

  return (
    <div className="h-screen flex overflow-hidden" style={{ backgroundColor: '#f5f5f5' }}>
      {/* Sidebar */}
      <aside 
        className={`flex flex-col text-white transition-all duration-300 relative ${
          sidebarCollapsed ? 'w-16' : 'w-64'
        }`}
        style={{ backgroundColor: '#000000' }}
      >
        {/* Brand */}
        <div className="p-4 border-b flex items-center justify-between" style={{ borderColor: '#1a1a1a' }}>
          {!sidebarCollapsed ? (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center">
                <Factory size={24} />
              </div>
              <div>
                <h2 className="font-bold text-base">ManufactIQ</h2>
                <p className="text-xs text-gray-400">AI Assistant</p>
              </div>
            </div>
          ) : (
            <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center mx-auto">
              <Factory size={24} />
            </div>
          )}
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="p-2 bg-gray-900 hover:bg-gray-800 rounded-lg transition-colors text-orange-600"
            title={sidebarCollapsed ? "Expand" : "Collapse"}
          >
            {sidebarCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        </div>

        {/* Search */}
        {!sidebarCollapsed && (
          <div className="p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
              <input
                type="text"
                placeholder="Search"
                className="w-full text-white pl-10 pr-4 py-2 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                style={{ backgroundColor: '#1a1a1a' }}
              />
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 px-3 pb-4 overflow-y-auto">
          <div className="mb-6">
            {!sidebarCollapsed && (
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 px-3">Workspace</p>
            )}
            <ul className="space-y-1">
              {checkPermission(user?.role!, "canViewDashboard") && (
                <li>
                  <button 
                    onClick={() => setActiveTab("overview")}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                      activeTab === "overview"
                        ? "text-white"
                        : "text-gray-300 hover:bg-gray-900"
                    }`}
                    style={activeTab === "overview" ? { backgroundColor: '#1a1a1a' } : {}}
                    title="Overview"
                  >
                    <BarChart3 size={18} />
                    {!sidebarCollapsed && <span>Overview</span>}
                  </button>
                </li>
              )}
              
              {checkPermission(user?.role!, "canViewAI") && (
                <li>
                  <button
                    onClick={() => setActiveTab("ai-assistant")}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                      activeTab === "ai-assistant"
                        ? "text-white"
                        : "text-gray-300 hover:bg-gray-900"
                    }`}
                    style={activeTab === "ai-assistant" ? { backgroundColor: '#1a1a1a' } : {}}
                    title="AI Assistant"
                  >
                    <MessageCircle size={18} />
                    {!sidebarCollapsed && <span>AI Assistant</span>}
                  </button>
                </li>
              )}
              
              {checkPermission(user?.role!, "canViewDocuments") && (
                <li>
                  <button 
                    onClick={() => setActiveTab("documents")}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                      activeTab === "documents"
                        ? "text-white"
                        : "text-gray-300 hover:bg-gray-900"
                    }`}
                    style={activeTab === "documents" ? { backgroundColor: '#1a1a1a' } : {}}
                    title="Documents"
                  >
                    <FileText size={18} />
                    {!sidebarCollapsed && <span>Documents</span>}
                  </button>
                </li>
              )}
              
              {checkPermission(user?.role!, "canViewKnowledgeGaps") && (
                <li>
                  <button 
                    onClick={() => setActiveTab("knowledge-gaps")}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                      activeTab === "knowledge-gaps"
                        ? "text-white"
                        : "text-gray-300 hover:bg-gray-900"
                    }`}
                    style={activeTab === "knowledge-gaps" ? { backgroundColor: '#1a1a1a' } : {}}
                    title="Knowledge Gaps"
                  >
                    <AlertCircle size={18} />
                    {!sidebarCollapsed && <span>Knowledge Gaps</span>}
                  </button>
                </li>
              )}
              
              {checkPermission(user?.role!, "canViewFeedback") && (
                <li>
                  <button 
                    onClick={() => setActiveTab("feedback")}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                      activeTab === "feedback"
                        ? "text-white"
                        : "text-gray-300 hover:bg-gray-900"
                    }`}
                    style={activeTab === "feedback" ? { backgroundColor: '#1a1a1a' } : {}}
                    title="Feedback"
                  >
                    <ThumbsUp size={18} />
                    {!sidebarCollapsed && <span>Feedback</span>}
                  </button>
                </li>
              )}
              
              {checkPermission(user?.role!, "canViewEvaluation") && (
                <li>
                  <button 
                    onClick={() => setActiveTab("evaluation")}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                      activeTab === "evaluation"
                        ? "text-white"
                        : "text-gray-300 hover:bg-gray-900"
                    }`}
                    style={activeTab === "evaluation" ? { backgroundColor: '#1a1a1a' } : {}}
                    title="Evaluation"
                  >
                    <TrendingUp size={18} />
                    {!sidebarCollapsed && <span>Evaluation</span>}
                  </button>
                </li>
              )}
            </ul>
          </div>
        </nav>

        {/* Settings & Home Button */}
        <div className="border-t" style={{ borderColor: '#1a1a1a' }}>
          <button 
            onClick={() => setActiveTab("settings")}
            className={`w-full flex items-center gap-3 px-6 py-3 text-sm transition-colors ${
              activeTab === "settings"
                ? "bg-gray-900 text-white"
                : "text-gray-300 hover:bg-gray-900"
            }`}
            title="Settings"
          >
            <Settings size={18} />
            {!sidebarCollapsed && <span>Settings</span>}
          </button>
          
          {/* Back to Home Button */}
          <button 
            onClick={() => navigate("/")}
            className="w-full flex items-center gap-3 px-6 py-3 text-sm text-gray-300 hover:bg-gray-900 transition-colors border-t"
            style={{ borderColor: '#1a1a1a' }}
            title="Back to Home"
          >
            <Home size={18} />
            {!sidebarCollapsed && <span>Back to Home</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Top Header */}
        <header className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between flex-shrink-0">
          <div className="flex-1">
            <h2 className="text-xl font-bold text-gray-900">
              {activeTab === "ai-assistant" && "AI Assistant"}
              {activeTab === "overview" && "Overview"}
              {activeTab === "documents" && "Documents"}
              {activeTab === "knowledge-gaps" && "Knowledge Gaps"}
              {activeTab === "feedback" && "Feedback"}
              {activeTab === "evaluation" && "Evaluation"}
              {activeTab === "settings" && "Settings"}
            </h2>
          </div>
          <div className="flex items-center gap-4">
            {/* Role Badge */}
            <div className="flex items-center gap-2 px-3 py-1.5 bg-orange-100 rounded-lg">
              <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
              <span className="text-xs font-semibold text-orange-900 uppercase tracking-wide">
                {user?.role}
              </span>
            </div>

            {/* Notification Dropdown */}
            <div className="relative">
              <button 
                onClick={() => setNotificationOpen(!notificationOpen)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors relative"
              >
                <Bell size={18} className="text-gray-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              
              {/* Overlay */}
              {notificationOpen && (
                <div 
                  className="fixed inset-0 z-40"
                  onClick={() => setNotificationOpen(false)}
                />
              )}
              
              {/* Dropdown Menu */}
              {notificationOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                  <div className="p-4 border-b border-gray-200 flex items-center justify-between">
                    <h3 className="font-semibold text-gray-900 text-sm">Notifications</h3>
                    <button 
                      onClick={() => setNotificationOpen(false)}
                      className="p-1 hover:bg-gray-100 rounded transition-colors"
                    >
                      <X size={16} className="text-gray-600" />
                    </button>
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {[
                      { type: "alert", title: "CNC-04 Temperature Alert", time: "2 mins ago", icon: "🔴" },
                      { type: "document", title: "New Documentation Uploaded", time: "1 hour ago", icon: "📄" },
                      { type: "feedback", title: "Response Marked as Unhelpful", time: "3 hours ago", icon: "👎" },
                      { type: "system", title: "System Update Completed", time: "1 day ago", icon: "⚙️" },
                    ].map((notif, idx) => (
                      <div key={idx} className="px-4 py-3 border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors">
                        <div className="flex items-start gap-3">
                          <span className="text-lg">{notif.icon}</span>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-900">{notif.title}</p>
                            <p className="text-xs text-gray-500 mt-1">{notif.time}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="p-3 border-t border-gray-200 text-center">
                    <button className="text-xs font-semibold text-orange-600 hover:text-orange-700">
                      View All Notifications
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* User Profile */}
            <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
              <div className="text-right">
                <p className="text-sm font-semibold text-gray-900">{user?.name}</p>
              </div>
              <img 
                src={user?.avatar} 
                alt={user?.name}
                className="w-8 h-8 rounded-full border-2 border-orange-200"
              />
              {/* Logout Icon Button */}
              <button 
                onClick={() => {
                  const { logout } = useAuthStore.getState();
                  logout();
                  navigate("/");
                }}
                className="ml-2 p-2 text-gray-600 hover:bg-gray-100 hover:text-red-600 rounded-lg transition-colors"
                title="Logout"
              >
                <LogOut size={18} />
              </button>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-hidden" style={{ backgroundColor: '#f5f5f5' }}>
          {/* AI Assistant Tab - Recommended Layout */}
          {activeTab === "ai-assistant" && (
            <AIAssistant />
          )}

          {/* Other Tabs Placeholder */}
          {activeTab !== "ai-assistant" && (
            <div className="h-full overflow-hidden">
              {activeTab === "overview" && <DashboardOverview />}
              {activeTab === "documents" && <DashboardDocuments />}
              {activeTab === "knowledge-gaps" && <DashboardKnowledgeGaps />}
              {activeTab === "feedback" && <DashboardFeedback />}
              {activeTab === "evaluation" && <DashboardEvaluation />}
              {activeTab === "settings" && <DashboardSettings />}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
