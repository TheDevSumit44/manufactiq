import { Link, useLocation } from "react-router-dom";
import { useAuthStore } from "../store";
import { Menu, X, Factory, User, LogOut } from "lucide-react";
import { useState, useEffect } from "react";

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuthStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  // Detect scroll to toggle navbar background
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle scroll to section
  const scrollToSection = (sectionId: string) => {
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }, 0);
  };

  const handlePricingClick = (e: React.MouseEvent) => {
    if (location.pathname === "/") {
      e.preventDefault();
      scrollToSection("pricing");
    }
  };

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
  };

  // Show white background on non-home pages or when scrolled
  const shouldShowWhiteBg = location.pathname !== "/" || isScrolled;

  const NavLink = ({ to, label, onClick }: { to: string; label: string; onClick?: (e: React.MouseEvent) => void }) => {
    const active = isActive(to);
    const hovered = hoveredLink === to;
    const isHoveringOther = hoveredLink && hoveredLink !== to;

    return (
      <Link
        to={to}
        onClick={onClick}
        onMouseEnter={() => setHoveredLink(to)}
        onMouseLeave={() => setHoveredLink(null)}
        className={`text-sm font-semibold px-3 py-1.5 rounded-full transition-all duration-300 ease-out transform ${
          hovered ? "scale-125" : isHoveringOther ? "scale-85" : "scale-100"
        } ${
          shouldShowWhiteBg
            ? active
              ? "text-orange-600 bg-orange-50"
              : "text-gray-700 hover:text-orange-600 hover:bg-gray-100"
            : active
              ? "text-orange-300 bg-white/10"
              : "text-white hover:text-orange-300 hover:bg-white/10"
        }`}
      >
        {label}
      </Link>
    );
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      shouldShowWhiteBg
        ? "bg-white border-b border-gray-200 shadow-lg" 
        : "bg-transparent border-b border-transparent"
    }`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo & Brand */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className={`w-8 h-8 rounded flex items-center justify-center transition-all duration-300 group-hover:scale-110 ${
              shouldShowWhiteBg ? "bg-orange-600" : "bg-white"
            }`}>
              <Factory className={shouldShowWhiteBg ? "text-white" : "text-orange-600"} size={18} />
            </div>
            <div className={`text-xl font-bold transition-colors duration-300 ${
              shouldShowWhiteBg ? "text-gray-900" : "text-white"
            }`}>
              ManufactIQ
            </div>
          </Link>

          {/* Center Navigation Links */}
          <div className="hidden lg:flex items-center gap-8 absolute left-1/2 transform -translate-x-1/2" onMouseLeave={() => setHoveredLink(null)}>
            <NavLink to="/" label="Home" />
            <NavLink to="/#pricing" label="Pricing" onClick={handlePricingClick} />
            <NavLink to="/company" label="Company" />
            <NavLink to="/dashboard" label="Dashboard" />
          </div>

          {/* Right Side - Auth */}
          <div className="hidden lg:flex items-center gap-4">
            {!isAuthenticated ? (
              <Link
                to="/login"
                className={`px-6 py-2.5 text-sm font-semibold rounded-lg transition-all duration-300 hover:scale-105 bg-orange-600 text-white hover:bg-orange-700`}
              >
                Sign in
              </Link>
            ) : (
              <>
                {/* Profile Icon Button */}
                <Link
                  to={user?.role === "operator" ? "/dashboard?tab=settings" : "/engineer?tab=settings"}
                  title="Settings"
                  className={`p-2 rounded-lg transition-all duration-300 hover:scale-110 ${
                    shouldShowWhiteBg
                      ? "text-gray-600 hover:bg-gray-100"
                      : "text-white hover:bg-white/20"
                  }`}
                >
                  <User size={20} />
                </Link>
                
                {/* Logout Icon Button */}
                <button
                  onClick={handleLogout}
                  title="Logout"
                  className={`p-2 rounded-lg transition-all duration-300 hover:scale-110 ${
                    shouldShowWhiteBg
                      ? "text-gray-600 hover:bg-gray-100 hover:text-red-600"
                      : "text-white hover:bg-white/20 hover:text-red-300"
                  }`}
                >
                  <LogOut size={20} />
                </button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`lg:hidden transition-colors duration-300 ${
              shouldShowWhiteBg ? "text-gray-700" : "text-white"
            }`}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-200 py-4 space-y-1 bg-white">
            <Link
              to="/"
              className={`block px-4 py-2 rounded transition-colors duration-300 ${
                isActive("/") 
                  ? "bg-orange-50 text-orange-600 font-semibold" 
                  : "text-gray-700 hover:bg-gray-50"
              }`}
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/#pricing"
              onClick={(e) => {
                handlePricingClick(e);
                setMobileMenuOpen(false);
              }}
              className={`block px-4 py-2 rounded transition-colors duration-300 ${
                isActive("/#pricing") 
                  ? "bg-orange-50 text-orange-600 font-semibold" 
                  : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              Pricing
            </Link>
            <Link
              to="/company"
              className={`block px-4 py-2 rounded transition-colors duration-300 ${
                isActive("/company") 
                  ? "bg-orange-50 text-orange-600 font-semibold" 
                  : "text-gray-700 hover:bg-gray-50"
              }`}
              onClick={() => setMobileMenuOpen(false)}
            >
              Company
            </Link>
            <Link
              to="/features"
              className={`block px-4 py-2 rounded transition-colors duration-300 ${
                isActive("/features") 
                  ? "bg-orange-50 text-orange-600 font-semibold" 
                  : "text-gray-700 hover:bg-gray-50"
              }`}
              onClick={() => setMobileMenuOpen(false)}
            >
              Features
            </Link>
            <Link
              to="/dashboard"
              className={`block px-4 py-2 rounded transition-colors duration-300 ${
                (isActive("/dashboard") || isActive("/engineer"))
                  ? "bg-orange-50 text-orange-600 font-semibold" 
                  : "text-gray-700 hover:bg-gray-50"
              }`}
              onClick={() => setMobileMenuOpen(false)}
            >
              Dashboard
            </Link>
            <div className="border-t border-gray-200 mt-4 pt-4 flex gap-2">
              {!isAuthenticated ? (
                <Link
                  to="/login"
                  className="block flex-1 px-4 py-3 bg-orange-600 text-white font-semibold text-center rounded-lg hover:bg-orange-700 transition-all duration-300"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Sign in
                </Link>
              ) : (
                <>
                  <Link
                    to={user?.role === "operator" ? "/dashboard?tab=settings" : "/engineer?tab=settings"}
                    title="Settings"
                    className="flex-1 p-3 flex items-center justify-center text-gray-600 hover:bg-gray-100 rounded-lg transition-all duration-300"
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
                    className="flex-1 p-3 flex items-center justify-center text-gray-600 hover:bg-gray-100 hover:text-red-600 rounded-lg transition-all duration-300"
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
