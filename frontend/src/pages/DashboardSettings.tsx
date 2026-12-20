import { Settings, Bell, Lock, Users, Database, LogOut, Eye, EyeOff, AlertCircle } from "lucide-react";
import { useAuthStore } from "../store";
import { checkPermission } from "../utils/permissions";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { useState } from "react";

const loginHistoryData = [
  { date: "Dec 15", logins: 8, failed: 0 },
  { date: "Dec 14", logins: 7, failed: 1 },
  { date: "Dec 13", logins: 9, failed: 0 },
  { date: "Dec 12", logins: 6, failed: 0 },
  { date: "Dec 11", logins: 10, failed: 1 },
];

const activityData = [
  { hour: "00:00", requests: 12 },
  { hour: "06:00", requests: 28 },
  { hour: "12:00", requests: 45 },
  { hour: "18:00", requests: 38 },
  { hour: "23:00", requests: 15 },
];

export default function DashboardSettings() {
  const [showPassword, setShowPassword] = useState(false);
  const [showApiKey, setShowApiKey] = useState(false);
  const { user } = useAuthStore();
  const canEdit = checkPermission(user?.role!, "canEditSettings");

  return (
    <div className="p-6 overflow-y-auto h-full">
      {!canEdit && (
        <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 mb-6 flex items-start gap-3">
          <AlertCircle className="text-orange-600 flex-shrink-0 mt-0.5" size={20} />
          <div>
            <h4 className="font-semibold text-orange-900 mb-1">Read-Only Mode</h4>
            <p className="text-sm text-orange-800">Your role (Operator) doesn't have permission to edit settings. Only Engineers and Admins can modify settings.</p>
          </div>
        </div>
      )}

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* LEFT COLUMN */}
        <div className="space-y-6">
          {/* Profile Settings */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Users size={20} />
              Profile Settings
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Full Name</label>
                <input
                  type="text"
                  defaultValue="John Operator"
                  disabled={!canEdit}
                  className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Email</label>
                <input
                  type="email"
                  defaultValue="john@company.com"
                  disabled={!canEdit}
                  className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Machine Assignment</label>
                <select disabled={!canEdit} className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none disabled:bg-gray-100 disabled:cursor-not-allowed">
                  <option>CNC-04 (Haas VF-2)</option>
                  <option>CNC-07 (Fanuc Robodrill)</option>
                  <option>CNC-11 (Haas ST-20)</option>
                </select>
              </div>
              <button disabled={!canEdit} className="w-full px-6 py-2.5 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors font-semibold text-sm">
                Save Changes
              </button>
            </div>
          </div>

          {/* Security Settings */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Lock size={20} />
              Security
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
              <button className="w-full px-6 py-2.5 border-2 border-gray-900 text-gray-900 rounded-lg hover:bg-gray-50 transition-colors font-semibold text-sm">
                Change Password
              </button>

              {/* Last Login Info */}
              <div className="pt-4 border-t border-gray-200">
                <p className="text-sm text-gray-600 mb-3">
                  <strong>Last login:</strong> 2 hours ago from 192.168.1.100
                </p>
                <button className="w-full px-6 py-2.5 border-2 border-gray-900 text-gray-900 rounded-lg hover:bg-gray-50 transition-colors font-semibold text-sm">
                  View Full Login History
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="space-y-6">
          {/* Notification Settings */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Bell size={20} />
              Notifications
            </h3>
            <div className="space-y-3">
              {[
                { label: "Escalated Queries", desc: "Get notified when a query is escalated" },
                { label: "Knowledge Gap Alerts", desc: "Notifications for new knowledge gaps" },
                { label: "Documentation Updates", desc: "When new docs are added" },
                { label: "Weekly Reports", desc: "Summary of system performance" },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{item.label}</p>
                    <p className="text-xs text-gray-600">{item.desc}</p>
                  </div>
                  <input type="checkbox" defaultChecked className="w-5 h-5 cursor-pointer flex-shrink-0" />
                </div>
              ))}
            </div>
          </div>

          {/* API Settings - Compact */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Database size={20} />
              API & Integrations
            </h3>
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <p className="text-xs font-semibold text-gray-600 uppercase mb-2">API Key</p>
                <div className="flex items-center gap-2">
                  <input
                    type={showApiKey ? "text" : "password"}
                    value="sk_live_51234567890abcdef"
                    readOnly
                    className="flex-1 px-3 py-2 bg-white border border-gray-200 rounded text-sm font-mono"
                  />
                  <button
                    type="button"
                    onClick={() => setShowApiKey(!showApiKey)}
                    className="p-2 hover:bg-gray-200 rounded transition-colors flex-shrink-0"
                    title="Toggle visibility"
                  >
                    {showApiKey ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                  <button className="px-3 py-2 bg-gray-200 hover:bg-gray-300 rounded transition-colors text-sm font-semibold flex-shrink-0">
                    Copy
                  </button>
                </div>
              </div>

              {/* API Stats */}
              <div className="grid grid-cols-3 gap-2">
                <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-xs font-semibold text-blue-600 uppercase mb-1">Total Requests</p>
                  <p className="text-xl font-bold text-blue-900">12.8K</p>
                </div>
                <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                  <p className="text-xs font-semibold text-green-600 uppercase mb-1">Success Rate</p>
                  <p className="text-xl font-bold text-green-900">99.8%</p>
                </div>
                <div className="p-3 bg-orange-50 rounded-lg border border-orange-200">
                  <p className="text-xs font-semibold text-orange-600 uppercase mb-1">Avg Response</p>
                  <p className="text-xl font-bold text-orange-900">145ms</p>
                </div>
              </div>

              <button className="w-full px-6 py-2.5 border-2 border-gray-900 text-gray-900 rounded-lg hover:bg-gray-50 transition-colors font-semibold text-sm">
                Regenerate Key
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Full Width Sections */}
      <div className="space-y-6">
        {/* Login Activity Chart - Full Width */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Login Activity (Last 5 Days)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={loginHistoryData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="date" stroke="#9ca3af" />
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
              <Bar dataKey="logins" fill="#10b981" name="Successful Logins" />
              <Bar dataKey="failed" fill="#ef4444" name="Failed Attempts" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* API Usage Chart - Full Width */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-6">API Requests (Last 24 Hours)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={activityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="hour" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1f2937",
                  border: "1px solid #374151",
                  borderRadius: "8px",
                  color: "#fff",
                }}
              />
              <Line type="monotone" dataKey="requests" stroke="#EA580C" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Danger Zone */}
        <div className="bg-red-50 rounded-xl border border-red-200 p-6">
          <h3 className="text-lg font-bold text-red-900 mb-6">Danger Zone</h3>
          <div className="space-y-3">
            <button className="w-full px-6 py-2.5 border-2 border-red-600 text-red-600 rounded-lg hover:bg-red-100 transition-colors font-semibold text-sm">
              <LogOut size={16} className="inline mr-2" />
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
