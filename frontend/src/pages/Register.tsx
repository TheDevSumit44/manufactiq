import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { Mail, Lock, User, ArrowRight, Factory, Eye, EyeOff, Check, ArrowLeft, Zap, BookOpen, Headphones } from "lucide-react";

export default function Register() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    company: "",
    password: "",
    confirmPassword: "",
    role: "operator" as "operator" | "engineer" | "admin",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const navigate = useNavigate();
  const { register, loginWithGoogle, error, clearError, currentUser, userProfile } = useAuth();

  // Clear error only on initial mount, not on every render
  useEffect(() => {
    clearError();
  }, []); // Empty dependency array - only runs once on mount

  // Auto-redirect when user is authenticated AND has profile
  useEffect(() => {
    if (currentUser && userProfile) {
      navigate("/dashboard", { replace: true });
    }
  }, [currentUser, userProfile, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email.trim() || !formData.password.trim() || formData.password !== formData.confirmPassword) return;

    // Final validation: Check that selected role matches email whitelist
    const allowedEmails: { [key: string]: string[] } = {
      engineer: ["cliffordofficial06@gmail.com"],
      admin: ["shirotprusty4444@gmail.com"],
      operator: [], // All emails can be operator
    };
    
    const email = formData.email.toLowerCase().trim();
    const isAllowedForRole = allowedEmails[formData.role].length === 0 || 
                             allowedEmails[formData.role].includes(email);
    
    if (!isAllowedForRole) {
      setLocalError(`Cannot register with ${formData.role} role for this email. Only Operator role is available.`);
      return;
    }

    try {
      // Pass the selected role to register function
      await register(formData.email, formData.password, formData.fullName, formData.role);
      // Redirect handled by useEffect watching currentUser
    } catch (err) {
      // Error handled in context
    }
  };

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1 && formData.fullName && formData.email) {
      // Validate role against email whitelist
      const allowedEmails: { [key: string]: string[] } = {
        engineer: ["cliffordofficial06@gmail.com"],
        admin: ["shirotprusty4444@gmail.com"],
        operator: [], // All emails can be operator
      };
      
      const email = formData.email.toLowerCase().trim();
      const isAllowedForRole = allowedEmails[formData.role].length === 0 || 
                               allowedEmails[formData.role].includes(email);
      
      if (!isAllowedForRole) {
        // Show error - email not whitelisted for selected role
        setLocalError(`The email "${email}" is not authorized for the ${formData.role} role. Only the Operator role is available for this email.`);
        return;
      }
      
      setLocalError(null);
      setStep(2);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      setLocalError(null);
      // Validate selected role before Google login
      const allowedEmails: { [key: string]: string[] } = {
        engineer: ["cliffordofficial06@gmail.com"],
        admin: ["shirotprusty4444@gmail.com"],
        operator: [], // All emails can be operator
      };
      
      // If user selected Admin or Engineer, they MUST have whitelisted email
      // But we don't know the email yet from Google, so we just pass the role
      // and let loginWithGoogle validate after getting the email
      
      await loginWithGoogle(formData.role);
      // Redirect handled by useEffect watching currentUser
    } catch (err: any) {
      // Error is set in context, but also set local for display
      const errorMsg = err?.message || `Email cannot use ${formData.role} role. Please use Operator role instead.`;
      setLocalError(errorMsg);
    }
  };

  const passwordStrength = (password: string) => {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
    if (/\d/.test(password)) strength++;
    if (/[^a-zA-Z0-9]/.test(password)) strength++;
    return strength;
  };

  const strength = passwordStrength(formData.password);
  const strengthLabels = ["Weak", "Fair", "Good", "Strong"];
  const strengthColors = ["bg-red-500", "bg-yellow-500", "bg-blue-500", "bg-green-500"];

  return (
    <div className="min-h-screen bg-white flex">
      {/* Left Side - Hero Section with Image Background */}
      <div className="hidden lg:flex flex-1 relative overflow-hidden" style={{backgroundImage: 'url(/images/Gemini_Generated_Image.png)', backgroundSize: 'cover', backgroundPosition: 'center'}}>
        {/* Dark Overlay - Very Dark */}
        <div className="absolute inset-0 bg-black/75 z-0"></div>
        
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
              <div className="bg-transparent rounded-xl p-5 hover:bg-black/20 transition-colors group border-2 border-white/40">
                <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center mb-3 group-hover:bg-orange-500/30 transition-colors">
                  <Zap size={20} className="text-orange-400" />
                </div>
                <h3 className="text-white font-semibold mb-1">AI Assistant</h3>
                <p className="text-sm text-gray-300">Smart analytics & recommendations</p>
              </div>

              {/* Feature 2 */}
              <div className="bg-transparent rounded-xl p-5 hover:bg-black/20 transition-colors group border-2 border-white/40">
                <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center mb-3 group-hover:bg-orange-500/30 transition-colors">
                  <BookOpen size={20} className="text-orange-400" />
                </div>
                <h3 className="text-white font-semibold mb-1">Knowledge Base</h3>
                <p className="text-sm text-gray-300">Learn from your operations</p>
              </div>

              {/* Feature 3 */}
              <div className="bg-transparent rounded-xl p-5 hover:bg-black/20 transition-colors group border-2 border-white/40">
                <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center mb-3 group-hover:bg-orange-500/30 transition-colors">
                  <Headphones size={20} className="text-orange-400" />
                </div>
                <h3 className="text-white font-semibold mb-1">24/7 Support</h3>
                <p className="text-sm text-gray-300">Real-time assistance available</p>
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

      {/* Right Side - Form */}
      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-20 xl:px-24">
        <div className="w-full max-w-md">
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-1">Create your account</h1>
            <p className="text-gray-600 text-sm">
              {step === 1 ? "Step 1 of 2: Your details" : "Step 2 of 2: Secure your account"}
            </p>
          </div>

          {/* Progress Bar */}
          <div className="mb-6">
            <div className="flex gap-2">
              <div className={`h-2 flex-1 rounded-full ${step >= 1 ? 'bg-orange-600' : 'bg-gray-200'}`}></div>
              <div className={`h-2 flex-1 rounded-full ${step >= 2 ? 'bg-orange-600' : 'bg-gray-200'}`}></div>
            </div>
          </div>

          {/* Error Message */}
          {(localError || error) && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm mb-4">
              {localError || error}
            </div>
          )}

          {/* Step 1: Personal & Role Info */}
          {step === 1 && (
            <form onSubmit={handleNext} className="space-y-4">
              {/* Role Selection */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Your role
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: "operator", label: "Operator", desc: "Shop Floor" },
                    { id: "engineer", label: "Engineer", desc: "Manufacturing" },
                    { id: "admin", label: "Admin", desc: "System Admin" },
                  ].map((role) => {
                    // Check if email is allowed for this role
                    const allowedEmails: { [key: string]: string[] } = {
                      engineer: ["cliffordofficial06@gmail.com"],
                      admin: ["shirotprusty4444@gmail.com"],
                      operator: [], // All emails can be operator
                    };
                    
                    const email = formData.email.toLowerCase().trim();
                    const isAllowed = allowedEmails[role.id].length === 0 || 
                                     allowedEmails[role.id].includes(email);
                    
                    return (
                      <button
                        key={role.id}
                        type="button"
                        disabled={!isAllowed && !!formData.email}
                        onClick={() => {
                          if (isAllowed || !formData.email) {
                            setFormData({ ...formData, role: role.id as any });
                            setLocalError(null);
                            clearError();
                          }
                        }}
                        className={`p-2 rounded-lg border-2 transition-all text-center ${
                          formData.role === role.id
                            ? "border-orange-500 bg-orange-50"
                            : "border-gray-200 hover:border-gray-300"
                        } ${!isAllowed && formData.email ? "opacity-40 cursor-not-allowed bg-gray-50" : ""}`}
                        title={!isAllowed && formData.email ? `This email is not authorized for ${role.label}` : ""}
                      >
                        <div className="text-sm font-semibold text-gray-900">{role.label}</div>
                        <div className="text-xs text-gray-600">{role.desc}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Full Name */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Full name
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="John Doe"
                    className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:outline-none transition-colors text-gray-900 placeholder-gray-400"
                    required
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Work email
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@company.com"
                    className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:outline-none transition-colors text-gray-900 placeholder-gray-400"
                    required
                  />
                </div>
              </div>

              {/* Next Button */}
              <button
                type="submit"
                
                className="w-full bg-orange-600 text-white font-bold py-3 px-6 rounded-xl hover:bg-orange-700 transition-colors flex items-center justify-center gap-2 group mt-6"
              >
                Continue
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>

              {/* Sign In Link */}
              <p className="text-center text-gray-600 text-sm">
                Already have an account?{" "}
                <Link to="/login" className="font-semibold text-orange-600 hover:text-orange-700">
                  Sign in
                </Link>
              </p>

              {/* Divider */}
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200"></div>
                </div>
              </div>

              {/* Google Button */}
              <button
                type="button"
                onClick={handleGoogleLogin}
                className="w-full flex items-center justify-center gap-2 py-3 px-6 border-2 border-gray-200 rounded-xl hover:bg-gray-50 transition-colors font-semibold text-gray-700"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Sign up with Google
              </button>
            </form>
          )}

          {/* Step 2: Password & Terms */}
          {step === 2 && (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Password */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    placeholder="Create a strong password"
                    className="w-full pl-12 pr-12 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:outline-none transition-colors text-gray-900 placeholder-gray-400"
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
                {/* Password Strength */}
                {formData.password && (
                  <div className="mt-2">
                    <div className="flex gap-1 mb-1">
                      {[...Array(4)].map((_, i) => (
                        <div
                          key={i}
                          className={`h-1 flex-1 rounded-full ${
                            i < strength ? strengthColors[strength - 1] : "bg-gray-200"
                          }`}
                        ></div>
                      ))}
                    </div>
                    <p className="text-xs text-gray-600">
                      Password strength: <span className="font-semibold">{strengthLabels[strength - 1] || "Too short"}</span>
                    </p>
                  </div>
                )}
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Confirm password
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    placeholder="Confirm your password"
                    className="w-full pl-12 pr-12 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:outline-none transition-colors text-gray-900 placeholder-gray-400"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
                {formData.confirmPassword && formData.password !== formData.confirmPassword && (
                  <p className="mt-1 text-xs text-red-600">Passwords do not match</p>
                )}
              </div>

              {/* Terms */}
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={acceptTerms}
                  onChange={(e) => setAcceptTerms(e.target.checked)}
                  className="w-4 h-4 rounded border-gray-300 text-orange-600 focus:ring-orange-500 mt-0.5"
                  required
                />
                <span className="text-sm text-gray-600">
                  I agree to the{" "}
                  <Link to="/terms" className="text-orange-600 hover:text-orange-700 font-semibold">
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link to="/privacy" className="text-orange-600 hover:text-orange-700 font-semibold">
                    Privacy Policy
                  </Link>
                </span>
              </label>

              {/* Buttons */}
              <div className="flex gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="flex items-center justify-center gap-2 px-4 py-2.5 border-2 border-gray-200 rounded-xl hover:bg-gray-50 transition-colors font-semibold text-gray-700 text-sm"
                >
                  <ArrowLeft size={18} />
                  Back
                </button>
                <button
                  type="submit"
                  disabled={!acceptTerms || formData.password !== formData.confirmPassword}
                  className="flex-1 bg-orange-600 text-white font-bold py-2.5 px-6 rounded-xl hover:bg-orange-700 transition-colors flex items-center justify-center gap-2 group disabled:bg-gray-300 disabled:cursor-not-allowed text-sm"
                >
                  Create account
                  <Check size={18} className="group-hover:scale-110 transition-transform" />
                </button>
              </div>

              {/* Sign In Link */}
              <p className="text-center text-gray-600 text-sm">
                Already have an account?{" "}
                <Link to="/login" className="font-semibold text-orange-600 hover:text-orange-700">
                  Sign in
                </Link>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
