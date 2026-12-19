import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store";
import { Mail, Lock, ArrowRight, Factory, Eye, EyeOff, ArrowLeft, Zap, BookOpen, Headphones } from "lucide-react";

export default function Login() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [selectedRole, setSelectedRole] = useState<"operator" | "engineer" | "admin">("operator");
  const navigate = useNavigate();
  const { login } = useAuthStore();

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1 && email.trim()) {
      setStep(2);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;

    // Mock login with role selection
    const user = {
      id: Math.random().toString(36).substr(2, 9),
      name: email.split('@')[0],
      email: email,
      role: selectedRole,
      machineId: selectedRole === "operator" ? "CNC-04" : undefined,
      lineId: selectedRole === "operator" ? "Line-2" : undefined,
      department: selectedRole === "engineer" ? "Manufacturing Engineering" : "Shop Floor",
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
    };

    login(user);
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-white flex">
      {/* Left Side - Form */}
      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-20 xl:px-24">
        <div className="w-full max-w-md">
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-1">Welcome back</h1>
            <p className="text-gray-600 text-sm">
              {step === 1 ? "Step 1 of 2: Select your role" : "Step 2 of 2: Enter credentials"}
            </p>
          </div>

          {/* Progress Bar */}
          <div className="mb-6">
            <div className="flex gap-2">
              <div className={`h-2 flex-1 rounded-full ${step >= 1 ? 'bg-orange-600' : 'bg-gray-200'}`}></div>
              <div className={`h-2 flex-1 rounded-full ${step >= 2 ? 'bg-orange-600' : 'bg-gray-200'}`}></div>
            </div>
          </div>

          {/* Step 1: Role Selection */}
          {step === 1 && (
            <form onSubmit={handleNext} className="space-y-5">
              {/* Role Selection */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-3">
                  Login as
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: "operator", label: "Operator", desc: "Shop Floor" },
                    { id: "engineer", label: "Engineer", desc: "Manufacturing" },
                    { id: "admin", label: "Admin", desc: "System Admin" },
                  ].map((role) => (
                    <button
                      key={role.id}
                      type="button"
                      onClick={() => setSelectedRole(role.id as any)}
                      className={`p-3 rounded-lg border-2 transition-all ${
                        selectedRole === role.id
                          ? "border-orange-500 bg-orange-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div className="text-sm font-semibold text-gray-900">{role.label}</div>
                      <div className="text-xs text-gray-600">{role.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Email Input */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Email address
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full pl-12 pr-4 py-3.5 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:outline-none transition-colors text-gray-900 placeholder-gray-400"
                    required
                  />
                </div>
              </div>

              {/* Next Button */}
              <button
                type="submit"
                className="w-full bg-orange-600 text-white font-bold py-3.5 px-6 rounded-xl hover:bg-orange-700 transition-colors flex items-center justify-center gap-2 group"
              >
                Continue
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>

              {/* Sign Up Link */}
              <p className="text-center text-gray-600">
                Don't have an account?{" "}
                <Link to="/signup" className="font-semibold text-orange-600 hover:text-orange-700">
                  Sign up for free
                </Link>
              </p>
            </form>
          )}

          {/* Step 2: Password & Remember Me */}
          {step === 2 && (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email Display */}
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-xs font-semibold text-gray-600 uppercase mb-1">Email</p>
                <p className="text-sm font-semibold text-gray-900">{email}</p>
              </div>

              {/* Password Input */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full pl-12 pr-12 py-3.5 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:outline-none transition-colors text-gray-900 placeholder-gray-400"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded border-gray-300 text-orange-600 focus:ring-orange-500"
                  />
                  <span className="text-sm text-gray-700">Remember me</span>
                </label>
                <Link to="/forgot-password" className="text-sm font-semibold text-orange-600 hover:text-orange-700">
                  Forgot password?
                </Link>
              </div>

              {/* Buttons */}
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="flex items-center justify-center gap-2 px-6 py-3.5 border-2 border-gray-200 rounded-xl hover:bg-gray-50 transition-colors font-semibold text-gray-700"
                >
                  <ArrowLeft size={20} />
                  Back
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-orange-600 text-white font-bold py-3.5 px-6 rounded-xl hover:bg-orange-700 transition-colors flex items-center justify-center gap-2 group"
                >
                  Sign in
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              {/* Sign Up Link */}
              <p className="text-center text-gray-600">
                Don't have an account?{" "}
                <Link to="/signup" className="font-semibold text-orange-600 hover:text-orange-700">
                  Sign up for free
                </Link>
              </p>
            </form>
          )}

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-gray-500">Or continue with</span>
            </div>
          </div>

          {/* Social Login */}
          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center gap-2 py-3 px-4 border-2 border-gray-200 rounded-xl hover:bg-gray-50 transition-colors font-semibold text-gray-700">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Google
            </button>
            <button className="flex items-center justify-center gap-2 py-3 px-4 border-2 border-gray-200 rounded-xl hover:bg-gray-50 transition-colors font-semibold text-gray-700">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
              </svg>
              GitHub
            </button>
          </div>

          {/* Sign Up Link */}
          <p className="mt-8 text-center text-gray-600">
            Don't have an account?{" "}
            <Link to="/signup" className="font-semibold text-orange-600 hover:text-orange-700">
              Sign up for free
            </Link>
          </p>
        </div>
      </div>

      {/* Right Side - Hero Section */}
      <div className="hidden lg:flex flex-1 relative overflow-hidden bg-gradient-to-br from-slate-950 to-black">
        {/* Grid Background */}
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), 
                            linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}></div>

        {/* Content */}
        <div className="relative z-10 w-full h-full flex flex-col justify-between p-12">
          {/* Top - Logo */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center shadow-lg">
              <Factory size={28} className="text-white" />
            </div>
            <span className="text-3xl font-bold text-white">ManufactIQ</span>
          </div>

          {/* Middle - Features */}
          <div className="space-y-6">
            {/* Headline */}
            <div>
              <h2 className="text-4xl font-bold text-white mb-3">Manufacturing AI at Scale</h2>
              <p className="text-gray-300 text-lg">Optimize production, reduce waste, increase profitability</p>
            </div>

            {/* Feature Cards */}
            <div className="grid grid-cols-3 gap-4">
              {/* Feature 1 */}
              <div className="bg-black/40 border border-slate-800 rounded-xl p-5 hover:border-orange-500 transition-colors group">
                <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center mb-3 group-hover:bg-orange-500/30 transition-colors">
                  <Zap size={20} className="text-orange-400" />
                </div>
                <h3 className="text-white font-semibold mb-1">AI Assistant</h3>
                <p className="text-sm text-gray-400">Smart analytics & recommendations</p>
              </div>

              {/* Feature 2 */}
              <div className="bg-black/40 border border-slate-800 rounded-xl p-5 hover:border-orange-500 transition-colors group">
                <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center mb-3 group-hover:bg-orange-500/30 transition-colors">
                  <BookOpen size={20} className="text-orange-400" />
                </div>
                <h3 className="text-white font-semibold mb-1">Knowledge Base</h3>
                <p className="text-sm text-gray-400">Learn from your operations</p>
              </div>

              {/* Feature 3 */}
              <div className="bg-black/40 border border-slate-800 rounded-xl p-5 hover:border-orange-500 transition-colors group">
                <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center mb-3 group-hover:bg-orange-500/30 transition-colors">
                  <Headphones size={20} className="text-orange-400" />
                </div>
                <h3 className="text-white font-semibold mb-1">24/7 Support</h3>
                <p className="text-sm text-gray-400">Real-time assistance available</p>
              </div>
            </div>
          </div>

          {/* Bottom - Stats */}
          <div className="grid grid-cols-3 gap-6 pt-8 border-t border-slate-700">
            <div>
              <p className="text-3xl font-bold text-white mb-1">500+</p>
              <p className="text-sm text-gray-400">Manufacturing Plants</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white mb-1">45%</p>
              <p className="text-sm text-gray-400">Avg. Waste Reduction</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white mb-1">24/7</p>
              <p className="text-sm text-gray-400">Operations Monitoring</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
