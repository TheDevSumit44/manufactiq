import { Link, useLocation } from "react-router-dom";
import { useAuthStore } from "../store";
import { Menu, X, Factory, User, LogOut } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuthStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo & Brand */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-orange-600 rounded flex items-center justify-center">
              <Factory className="text-white" size={18} />
            </div>
            <div className="text-xl font-bold text-gray-900">
              ManufactIQ
            </div>
          </Link>

          {/* Center Navigation Links - Only Essential */}
          <div className="hidden lg:flex items-center gap-8 absolute left-1/2 transform -translate-x-1/2" style={{ marginLeft: '-5px' }}>
            <Link
              to="/"
              className={`text-sm font-medium transition-colors ${
                isActive("/")
                  ? "text-gray-900"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Home
            </Link>
            <Link
              to="/company"
              className={`text-sm font-medium transition-colors ${
                isActive("/company")
                  ? "text-gray-900"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Company
            </Link>
            <Link
              to="/dashboard"
              className={`text-sm font-medium transition-colors ${
                isActive("/dashboard") || isActive("/engineer")
                  ? "text-gray-900"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Dashboard
            </Link>
          </div>

          {/* Right Side - Auth */}
          <div className="hidden lg:flex items-center gap-4">
            {!isAuthenticated ? (
              <Link
                to="/login"
                className="px-5 py-2 bg-black text-white text-sm font-semibold hover:bg-gray-800 transition-colors rounded-lg"
              >
                Sign in
              </Link>
            ) : (
              <>
                {/* Profile Icon Button - Navigate to Settings */}
                <Link
                  to={user?.role === "operator" ? "/dashboard?tab=settings" : "/engineer?tab=settings"}
                  title="Settings"
                  className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <User size={20} />
                </Link>
                
                {/* Logout Icon Button */}
                <button
                  onClick={handleLogout}
                  title="Logout"
                  className="p-2 text-gray-600 hover:bg-gray-100 hover:text-red-600 rounded-lg transition-colors"
                >
                  <LogOut size={20} />
                </button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-gray-700"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-200 py-4 space-y-1">
            <Link
              to="/"
              className="block px-4 py-2 text-gray-700 hover:bg-gray-50 rounded"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/company"
              className="block px-4 py-2 text-gray-700 hover:bg-gray-50 rounded"
              onClick={() => setMobileMenuOpen(false)}
            >
              Company
            </Link>
            <Link
              to="/dashboard"
              className="block px-4 py-2 text-gray-700 hover:bg-gray-50 rounded"
              onClick={() => setMobileMenuOpen(false)}
            >
              Dashboard
            </Link>
            <div className="border-t border-gray-200 mt-4 pt-4 flex gap-2">
              {!isAuthenticated ? (
                <Link
                  to="/login"
                  className="block flex-1 px-4 py-3 bg-black text-white font-semibold text-center rounded-lg hover:bg-gray-800 transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Sign in
                </Link>
              ) : (
                <>
                  <Link
                    to={user?.role === "operator" ? "/dashboard?tab=settings" : "/engineer?tab=settings"}
                    title="Settings"
                    className="flex-1 p-3 flex items-center justify-center text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <User size={20} />
                  </Link>
                  <button
                    onClick={() => {
                      handleLogout();
                      setMobileMenuOpen(false);
                    }}
                    title="Logout"
                    className="flex-1 p-3 flex items-center justify-center text-gray-600 hover:bg-gray-100 hover:text-red-600 rounded-lg transition-colors"
                  >
                    <LogOut size={20} />
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
