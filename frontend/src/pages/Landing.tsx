import { Link } from "react-router-dom";
import { ArrowRight, MessageSquare, Upload, Shield, Zap, TrendingUp, CheckCircle, Play, Factory, Cog, Boxes, Wrench, Settings, Layers } from "lucide-react";
import { useAuthStore } from "../store";
import { useEffect, useState, useRef } from "react";

export default function Landing() {
  const { isAuthenticated } = useAuthStore();
  const [visibleCards, setVisibleCards] = useState<boolean[]>([false, false, false, false]);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Reset and trigger animations every time cards come into view
            setVisibleCards([false, false, false, false]);
            
            // Trigger animations sequentially with slower timing
            setTimeout(() => setVisibleCards(prev => [true, prev[1], prev[2], prev[3]]), 100);
            setTimeout(() => setVisibleCards(prev => [prev[0], true, prev[2], prev[3]]), 400);
            setTimeout(() => setVisibleCards(prev => [prev[0], prev[1], true, prev[3]]), 700);
            setTimeout(() => setVisibleCards(prev => [prev[0], prev[1], prev[2], true]), 1000);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (cardsRef.current) {
      observer.observe(cardsRef.current);
    }

    return () => {
      if (cardsRef.current) {
        observer.unobserve(cardsRef.current);
      }
    };
  }, []);

  return (
    <div className="bg-white">
      {/* Hero Section - Generated Image Background */}
      <section className="relative pt-32 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden" style={{
        backgroundImage: 'url(/images/Gemini_Generated_Image.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        backgroundRepeat: 'no-repeat',
      }}>
        {/* Dark Overlay for Text Readability - Increased Opacity */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight text-white mb-6 drop-shadow-lg">
            Automate how your factory
            <span className="block text-orange-400">finds answers</span>
          </h1>

          <p className="text-lg md:text-xl text-white leading-relaxed max-w-3xl mx-auto mb-4 font-semibold drop-shadow-md">
            ManufactIQ helps manufacturing teams eliminate downtime, 
            find answers instantly, and maintain safety — without the manual search.
          </p>

          <p className="text-base md:text-lg text-gray-100 max-w-2xl mx-auto mb-10 font-medium drop-shadow-md">
            Powered by hybrid AI retrieval. Get machine-specific answers in 2.4 seconds 
            with 92% accuracy and zero hallucinations.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link
              to="/login"
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-orange-600 text-white font-semibold hover:bg-orange-700 transition-all duration-200 rounded-lg shadow-lg hover:shadow-xl hover:scale-105"
            >
              Get started
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/features"
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-gray-900 font-semibold hover:bg-gray-50 transition-all duration-200 rounded-lg border-2 border-gray-200 hover:border-gray-300"
            >
              <Play size={20} className="fill-current" />
              Watch demo
            </Link>
          </div>

          {/* Trusted By Section */}
          <div className="relative z-10 pt-8 border-t border-gray-500">
            <p className="text-sm font-bold text-white uppercase tracking-wider mb-8 drop-shadow-md">
              Trusted by leading manufacturers
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
              {/* Company 1 */}
              <div className="flex items-center gap-2 text-white hover:text-orange-300 transition-colors font-semibold drop-shadow-md">
                <Factory size={24} strokeWidth={1.5} />
                <span className="text-base">GlobalFreight</span>
              </div>
              
              {/* Company 2 */}
              <div className="flex items-center gap-2 text-white hover:text-orange-300 transition-colors font-semibold drop-shadow-md">
                <Cog size={24} strokeWidth={1.5} />
                <span className="text-base">SwiftLogistics</span>
              </div>
              
              {/* Company 3 */}
              <div className="flex items-center gap-2 text-white hover:text-orange-300 transition-colors font-semibold drop-shadow-md">
                <Boxes size={24} strokeWidth={1.5} />
                <span className="text-base">AeroShip</span>
              </div>
              
              {/* Company 4 */}
              <div className="flex items-center gap-2 text-white hover:text-orange-300 transition-colors font-semibold drop-shadow-md">
                <Wrench size={24} strokeWidth={1.5} />
                <span className="text-base">PortMaster</span>
              </div>
              
              {/* Company 5 */}
              <div className="flex items-center gap-2 text-white hover:text-orange-300 transition-colors font-semibold drop-shadow-md">
                <Settings size={24} strokeWidth={1.5} />
                <span className="text-base">WareHQ</span>
              </div>
              
              {/* Company 6 */}
              <div className="flex items-center gap-2 text-white hover:text-orange-300 transition-colors font-semibold drop-shadow-md">
                <Layers size={24} strokeWidth={1.5} />
                <span className="text-base">PacketFlow</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden">
        {/* Animated Gradient Blobs Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Left Side Blobs */}
          <div className="absolute top-0 -left-40 w-80 h-80 bg-gradient-to-br from-blue-300 to-blue-200 opacity-40 animate-blob filter blur-3xl"></div>
          <div className="absolute bottom-0 -left-20 w-72 h-72 bg-gradient-to-br from-purple-300 to-purple-200 opacity-40 animate-blob animation-delay-4000 filter blur-3xl"></div>
          
          {/* Right Side Blobs */}
          <div className="absolute top-20 -right-40 w-80 h-80 bg-gradient-to-br from-pink-300 to-pink-200 opacity-40 animate-blob animation-delay-2000 filter blur-3xl"></div>
          <div className="absolute bottom-10 -right-20 w-72 h-72 bg-gradient-to-br from-cyan-300 to-cyan-200 opacity-40 animate-blob animation-delay-3000 filter blur-3xl"></div>
        </div>

        {/* Left Side Dotted Pattern with Fade */}
        <div className="absolute left-0 top-0 bottom-0 w-80 pointer-events-none hidden lg:block">
          <div 
            className="absolute inset-0"
            style={{
              backgroundImage: 'radial-gradient(circle, rgba(100, 116, 139, 0.6) 3px, transparent 3px)',
              backgroundSize: '32px 32px',
              maskImage: 'linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0.5) 60%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0.5) 60%, transparent 100%)',
            }}
          ></div>
        </div>

        {/* Right Side Dotted Pattern with Fade */}
        <div className="absolute right-0 top-0 bottom-0 w-80 pointer-events-none hidden lg:block">
          <div 
            className="absolute inset-0"
            style={{
              backgroundImage: 'radial-gradient(circle, rgba(100, 116, 139, 0.6) 3px, transparent 3px)',
              backgroundSize: '32px 32px',
              maskImage: 'linear-gradient(to left, rgba(0,0,0,1) 0%, rgba(0,0,0,0.5) 60%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to left, rgba(0,0,0,1) 0%, rgba(0,0,0,0.5) 60%, transparent 100%)',
            }}
          ></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-block mb-4">
              <span className="text-sm font-semibold text-orange-600 uppercase tracking-wider bg-orange-50 px-4 py-2 rounded-full">
                Features
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Built for <span className="text-orange-600">manufacturing reality</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Real-time insights, zero hallucinations, complete safety compliance
            </p>
          </div>

          {/* Cards Grid - 4 Equal Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6" ref={cardsRef}>
            {/* Card 1 - Query Speed */}
            <div 
              className={`rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 p-8 text-white transition-all ease-out transform cursor-pointer`}
              style={{
                animation: visibleCards[0] ? 'flipIn 1.2s cubic-bezier(0.34, 1.56, 0.64, 1) forwards' : 'none',
                transitionDuration: hoveredCard === 0 ? '400ms' : '400ms',
                transform: hoveredCard === 0 ? 'scale(1.5)' : 'scale(1)',
              }}
              onMouseEnter={() => setHoveredCard(0)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div className="mb-6">
                <Zap size={32} className="mb-4" />
                <h3 className="text-xl font-bold mb-2">Query Speed</h3>
                <p className="text-orange-100 text-sm">Lightning-fast responses for critical situations</p>
              </div>
              <div className="mt-auto">
                <div className="text-5xl font-bold">2.4s</div>
                <div className="text-sm text-orange-100 mt-1">Average response</div>
              </div>
            </div>

            {/* Card 2 - Accuracy */}
            <div 
              className={`rounded-2xl bg-white border-2 border-gray-200 p-8 transition-all ease-out transform cursor-pointer`}
              style={{
                animation: visibleCards[1] ? 'flipInDelayed1 1.2s cubic-bezier(0.34, 1.56, 0.64, 1) forwards' : 'none',
                transitionDuration: hoveredCard === 1 ? '400ms' : '400ms',
                transform: hoveredCard === 1 ? 'scale(1.5)' : 'scale(1)',
                opacity: !visibleCards[1] ? 0 : 1,
              }}
              onMouseEnter={() => setHoveredCard(1)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div className="mb-6">
                <Shield size={32} className="text-orange-600 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">Accuracy</h3>
                <p className="text-gray-600 text-sm">Hybrid AI retrieval system</p>
              </div>
              <div className="mt-auto">
                <div className="text-5xl font-bold text-gray-900">92%</div>
                <div className="text-sm text-gray-600 mt-1">Success rate</div>
              </div>
            </div>

            {/* Card 3 - Cost Savings */}
            <div 
              className={`rounded-2xl bg-white border-2 border-gray-200 p-8 transition-all ease-out transform cursor-pointer`}
              style={{
                animation: visibleCards[2] ? 'flipInDelayed2 1.2s cubic-bezier(0.34, 1.56, 0.64, 1) forwards' : 'none',
                transitionDuration: hoveredCard === 2 ? '400ms' : '400ms',
                transform: hoveredCard === 2 ? 'scale(1.5)' : 'scale(1)',
                opacity: !visibleCards[2] ? 0 : 1,
              }}
              onMouseEnter={() => setHoveredCard(2)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div className="mb-6">
                <TrendingUp size={32} className="text-orange-600 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">Cost Savings</h3>
                <p className="text-gray-600 text-sm">Reduce downtime expenses</p>
              </div>
              <div className="mt-auto">
                <div className="text-5xl font-bold text-gray-900">$8.4K</div>
                <div className="text-sm text-gray-600 mt-1">Monthly per factory</div>
              </div>
            </div>

            {/* Card 4 - Safety */}
            <div 
              className={`rounded-2xl p-8 text-white transition-all ease-out transform cursor-pointer`}
              style={{
                backgroundColor: '#000000',
                animation: visibleCards[3] ? 'flipInDelayed3 1.2s cubic-bezier(0.34, 1.56, 0.64, 1) forwards' : 'none',
                transitionDuration: hoveredCard === 3 ? '400ms' : '400ms',
                transform: hoveredCard === 3 ? 'scale(1.5)' : 'scale(1)',
                opacity: !visibleCards[3] ? 0 : 1,
              }}
              onMouseEnter={() => setHoveredCard(3)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div className="mb-6">
                <CheckCircle size={32} className="text-orange-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">Safety First</h3>
                <p className="text-gray-300 text-sm">Zero missed warnings or hazards</p>
              </div>
              <div className="mt-auto">
                <div className="text-5xl font-bold text-orange-400">100%</div>
                <div className="text-sm text-gray-300 mt-1">Compliance rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Manufacturing downtime costs $500B globally
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed mb-8">
                When your CNC machine shows error "E-217", operators:
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-red-100 text-red-600 rounded flex items-center justify-center flex-shrink-0 font-bold">
                    1
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Stop production</div>
                    <div className="text-gray-600">Losing $100-500 per minute</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-red-100 text-red-600 rounded flex items-center justify-center flex-shrink-0 font-bold">
                    2
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Search 200-page manual</div>
                    <div className="text-gray-600">30+ minutes wasted</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-red-100 text-red-600 rounded flex items-center justify-center flex-shrink-0 font-bold">
                    3
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Risk wrong procedure</div>
                    <div className="text-gray-600">Safety hazards from outdated docs</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="text-white p-12 rounded-lg shadow-xl" style={{ backgroundColor: '#000000' }}>
              <div className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">THE SOLUTION</div>
              <h3 className="text-3xl font-bold mb-6">ManufactIQ delivers answers in 2.4 seconds</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Zap size={20} className="text-orange-400" />
                  <span>750x faster than manual search</span>
                </div>
                <div className="flex items-center gap-3">
                  <Shield size={20} className="text-orange-400" />
                  <span>100% safety compliance</span>
                </div>
                <div className="flex items-center gap-3">
                  <TrendingUp size={20} className="text-orange-400" />
                  <span>$8K monthly savings per factory</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Connect and Scale Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            {/* Left Side - Video Background */}
            <div className="rounded-xl overflow-hidden max-w-md mx-auto lg:mx-0 h-96 relative">
              <video
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
                style={{
                  borderRadius: '0.75rem',
                }}
              >
                <source src="/images/gemini_generated_video.mp4" type="video/mp4" />
              </video>
              {/* Optional: Dark overlay for better text readability if needed */}
              <div className="absolute inset-0 bg-black/20 rounded-xl pointer-events-none"></div>
            </div>

            {/* Right Side - Steps */}
            <div>
              <div className="inline-block mb-6">
                <span className="text-xs font-semibold text-orange-600 uppercase tracking-wider bg-orange-50 px-3 py-1 rounded-full">
                  From data to decisions
                </span>
              </div>
              
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                Connect, analyze,
                <span className="block text-orange-600">scale across factories</span>
              </h2>
              
              <p className="text-gray-600 text-lg mb-10 leading-relaxed">
                Fit into your existing ecosystem without data science teams or lengthy implementation.
              </p>

              {/* Step 1 */}
              <div className="flex gap-4 mb-6">
                <div className="flex-shrink-0">
                  <div className="w-9 h-9 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold text-sm">
                    1
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">Connect your factory data</h3>
                  <p className="text-gray-600 text-sm">
                    Integrate MES, ERP, SCADA systems in days. No migration required.
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex gap-4 mb-6">
                <div className="flex-shrink-0">
                  <div className="w-9 h-9 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold text-sm">
                    2
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">AI builds your knowledge layer</h3>
                  <p className="text-gray-600 text-sm">
                    RAG indexes documents, ML learns processes, agents reason across data.
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-9 h-9 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold text-sm">
                    3
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">Deploy agents, scale, prove ROI</h3>
                  <p className="text-gray-600 text-sm">
                    Roll out to production lines. Track metrics and replicate success.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-block mb-4">
              <span className="text-xs font-semibold text-orange-600 uppercase tracking-wider bg-orange-50 px-3 py-1 rounded-full">
                Pricing
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Choose the right plan for <span className="text-orange-600">your factory</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Flexible pricing that scales with your manufacturing operations
            </p>
          </div>

          {/* Pricing Tiers */}
          <div className="grid md:grid-cols-3 gap-8">
            {/* Starter Plan */}
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-gray-300 transition-colors">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Starter</h3>
                <p className="text-gray-600 text-sm">Perfect for single production line</p>
              </div>
              <div className="mb-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-gray-900">$499</span>
                  <span className="text-gray-600">/month</span>
                </div>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-3">
                  <CheckCircle size={20} className="text-orange-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600 text-sm">1 production line</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle size={20} className="text-orange-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600 text-sm">Up to 5 operators</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle size={20} className="text-orange-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600 text-sm">Basic RAG pipeline</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle size={20} className="text-orange-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600 text-sm">Email support</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle size={20} className="text-orange-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600 text-sm">Monthly reports</span>
                </li>
              </ul>
              <button className="w-full bg-white border-2 border-gray-900 text-gray-900 font-semibold py-3 px-6 rounded-lg hover:bg-gray-50 transition-colors">
                Get Started
              </button>
            </div>

            {/* Professional Plan - Featured */}
            <div className="bg-black text-white rounded-2xl p-8 relative border-2 border-orange-500 shadow-2xl scale-105">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-orange-600 text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider">
                  Most Popular
                </span>
              </div>
              <div className="mb-6 mt-2">
                <h3 className="text-xl font-bold mb-2">Professional</h3>
                <p className="text-gray-400 text-sm">For multi-line operations</p>
              </div>
              <div className="mb-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold">$1,499</span>
                  <span className="text-gray-400">/month</span>
                </div>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-3">
                  <CheckCircle size={20} className="text-orange-500 flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Up to 5 production lines</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle size={20} className="text-orange-500 flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Unlimited operators</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle size={20} className="text-orange-500 flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Advanced RAG + cross-encoder</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle size={20} className="text-orange-500 flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Priority support (24/7)</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle size={20} className="text-orange-500 flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Real-time analytics</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle size={20} className="text-orange-500 flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Custom integrations</span>
                </li>
              </ul>
              <button className="w-full bg-orange-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-orange-700 transition-colors">
                Get Started
              </button>
            </div>

            {/* Enterprise Plan */}
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-gray-300 transition-colors">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Enterprise</h3>
                <p className="text-gray-600 text-sm">For large-scale factories</p>
              </div>
              <div className="mb-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-gray-900">Custom</span>
                </div>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-3">
                  <CheckCircle size={20} className="text-orange-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600 text-sm">Unlimited production lines</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle size={20} className="text-orange-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600 text-sm">Multi-factory deployment</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle size={20} className="text-orange-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600 text-sm">White-label solution</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle size={20} className="text-orange-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600 text-sm">Dedicated account manager</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle size={20} className="text-orange-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600 text-sm">On-premise deployment</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle size={20} className="text-orange-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600 text-sm">SLA guarantees</span>
                </li>
              </ul>
              <button className="w-full bg-white border-2 border-gray-900 text-gray-900 font-semibold py-3 px-6 rounded-lg hover:bg-gray-50 transition-colors">
                Contact Sales
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-block mb-4">
              <span className="text-xs font-semibold text-orange-600 uppercase tracking-wider bg-orange-50 px-3 py-1 rounded-full">
                FAQ
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Frequently asked <span className="text-orange-600">questions</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Everything you need to know about ManufactIQ
            </p>
          </div>

          {/* FAQ Items */}
          <div className="space-y-4">
            {/* FAQ 1 */}
            <div className="bg-white border-2 border-gray-200 rounded-xl overflow-hidden hover:border-orange-500 transition-colors">
              <button
                onClick={() => setOpenFAQ(openFAQ === 0 ? null : 0)}
                className="w-full flex justify-between items-center cursor-pointer p-6 text-left focus:outline-none"
              >
                <h3 className="text-lg font-bold text-gray-900 pr-4">
                  How long does implementation take?
                </h3>
                <span className={`text-orange-600 transform transition-transform duration-300 flex-shrink-0 ${openFAQ === 0 ? 'rotate-45' : ''}`}>
                  <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="12" y1="5" x2="12" y2="19"></line>
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                  </svg>
                </span>
              </button>
              <div className={`accordion-content ${openFAQ === 0 ? 'open' : 'closed'}`}>
                <p className="px-6 pb-6 text-gray-600 leading-relaxed">
                  Most customers are up and running within 2-3 days. We integrate with your existing MES, ERP, and SCADA systems without requiring data migration or disrupting your operations. Our team handles the setup while your factory continues normal production.
                </p>
              </div>
            </div>

            {/* FAQ 2 */}
            <div className="bg-white border-2 border-gray-200 rounded-xl overflow-hidden hover:border-orange-500 transition-colors">
              <button
                onClick={() => setOpenFAQ(openFAQ === 1 ? null : 1)}
                className="w-full flex justify-between items-center cursor-pointer p-6 text-left focus:outline-none"
              >
                <h3 className="text-lg font-bold text-gray-900 pr-4">
                  What systems does ManufactIQ integrate with?
                </h3>
                <span className={`text-orange-600 transform transition-transform duration-300 flex-shrink-0 ${openFAQ === 1 ? 'rotate-45' : ''}`}>
                  <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="12" y1="5" x2="12" y2="19"></line>
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                  </svg>
                </span>
              </button>
              <div className={`accordion-content ${openFAQ === 1 ? 'open' : 'closed'}`}>
                <p className="px-6 pb-6 text-gray-600 leading-relaxed">
                  We integrate with major MES platforms (SAP MII, Siemens Opcenter, Rockwell FactoryTalk), ERP systems (SAP, Oracle, Microsoft Dynamics), SCADA systems, PLM tools, and IoT hubs. We also support unstructured documents (PDFs, Word, Excel) and equipment manuals from 200+ machine manufacturers.
                </p>
              </div>
            </div>

            {/* FAQ 3 */}
            <div className="bg-white border-2 border-gray-200 rounded-xl overflow-hidden hover:border-orange-500 transition-colors">
              <button
                onClick={() => setOpenFAQ(openFAQ === 2 ? null : 2)}
                className="w-full flex justify-between items-center cursor-pointer p-6 text-left focus:outline-none"
              >
                <h3 className="text-lg font-bold text-gray-900 pr-4">
                  How accurate is the AI system?
                </h3>
                <span className={`text-orange-600 transform transition-transform duration-300 flex-shrink-0 ${openFAQ === 2 ? 'rotate-45' : ''}`}>
                  <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="12" y1="5" x2="12" y2="19"></line>
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                  </svg>
                </span>
              </button>
              <div className={`accordion-content ${openFAQ === 2 ? 'open' : 'closed'}`}>
                <p className="px-6 pb-6 text-gray-600 leading-relaxed">
                  Our hybrid RAG pipeline achieves 92% accuracy through the combination of FAISS semantic search, BM25 keyword matching, and neural cross-encoder reranking. The system is designed to abstain when uncertain rather than provide incorrect information, ensuring zero hallucinations for critical safety procedures.
                </p>
              </div>
            </div>

            {/* FAQ 4 */}
            <div className="bg-white border-2 border-gray-200 rounded-xl overflow-hidden hover:border-orange-500 transition-colors">
              <button
                onClick={() => setOpenFAQ(openFAQ === 3 ? null : 3)}
                className="w-full flex justify-between items-center cursor-pointer p-6 text-left focus:outline-none"
              >
                <h3 className="text-lg font-bold text-gray-900 pr-4">
                  Do operators need training to use ManufactIQ?
                </h3>
                <span className={`text-orange-600 transform transition-transform duration-300 flex-shrink-0 ${openFAQ === 3 ? 'rotate-45' : ''}`}>
                  <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="12" y1="5" x2="12" y2="19"></line>
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                  </svg>
                </span>
              </button>
              <div className={`accordion-content ${openFAQ === 3 ? 'open' : 'closed'}`}>
                <p className="px-6 pb-6 text-gray-600 leading-relaxed">
                  No formal training required. Operators ask questions in natural language, just like they would ask a coworker. The interface is intuitive and designed for shop floor environments. Most operators are comfortable using the system within their first shift.
                </p>
              </div>
            </div>

            {/* FAQ 5 */}
            <div className="bg-white border-2 border-gray-200 rounded-xl overflow-hidden hover:border-orange-500 transition-colors">
              <button
                onClick={() => setOpenFAQ(openFAQ === 4 ? null : 4)}
                className="w-full flex justify-between items-center cursor-pointer p-6 text-left focus:outline-none"
              >
                <h3 className="text-lg font-bold text-gray-900 pr-4">
                  What kind of ROI can we expect?
                </h3>
                <span className={`text-orange-600 transform transition-transform duration-300 flex-shrink-0 ${openFAQ === 4 ? 'rotate-45' : ''}`}>
                  <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="12" y1="5" x2="12" y2="19"></line>
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                  </svg>
                </span>
              </button>
              <div className={`accordion-content ${openFAQ === 4 ? 'open' : 'closed'}`}>
                <p className="px-6 pb-6 text-gray-600 leading-relaxed">
                  Our customers typically save $8,400 per month per factory through reduced downtime, faster problem resolution, and improved safety compliance. With an average response time of 2.4 seconds versus 30+ minutes of manual searching, you'll see immediate productivity gains. Most customers achieve full ROI within 3-4 months.
                </p>
              </div>
            </div>

            {/* FAQ 6 */}
            <div className="bg-white border-2 border-gray-200 rounded-xl overflow-hidden hover:border-orange-500 transition-colors">
              <button
                onClick={() => setOpenFAQ(openFAQ === 5 ? null : 5)}
                className="w-full flex justify-between items-center cursor-pointer p-6 text-left focus:outline-none"
              >
                <h3 className="text-lg font-bold text-gray-900 pr-4">
                  Is our data secure and private?
                </h3>
                <span className={`text-orange-600 transform transition-transform duration-300 flex-shrink-0 ${openFAQ === 5 ? 'rotate-45' : ''}`}>
                  <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="12" y1="5" x2="12" y2="19"></line>
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                  </svg>
                </span>
              </button>
              <div className={`accordion-content ${openFAQ === 5 ? 'open' : 'closed'}`}>
                <p className="px-6 pb-6 text-gray-600 leading-relaxed">
                  Yes. All data is encrypted in transit and at rest. We offer on-premise deployment options for Enterprise customers. Your documents and query data never leave your infrastructure. We're SOC 2 Type II certified and GDPR compliant. We never use your data to train public AI models.
                </p>
              </div>
            </div>
          </div>

          {/* Contact CTA */}
          <div className="mt-12 text-center bg-white border-2 border-gray-200 rounded-xl p-8">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Still have questions?</h3>
            <p className="text-gray-600 mb-6">Our team is here to help you get started.</p>
            <Link
              to="/company#get-in-touch"
              className="inline-flex items-center gap-2 bg-orange-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-orange-700 transition-colors"
            >
              Contact Sales
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Premium Footer */}
      <footer className="text-white" style={{ backgroundColor: '#000000' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            {/* Brand Column */}
            <div className="md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center">
                  <Factory size={24} className="text-white" />
                </div>
                <span className="text-xl font-bold">ManufactIQ</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                AI-powered knowledge assistant for manufacturing floors. Instant answers from your machine manuals.
              </p>
              <div className="flex gap-4">
                <a href="https://www.facebook.com/manufactiq" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-orange-500 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/>
                  </svg>
                </a>
                <a href="https://www.twitter.com/manufactiq" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-orange-500 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"/>
                  </svg>
                </a>
                <a href="https://www.github.com/manufactiq" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-orange-500 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                  </svg>
                </a>
                <a href="https://www.linkedin.com/company/manufactiq" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-orange-500 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Product Column */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider mb-4">Product</h4>
              <ul className="space-y-3">
                <li><Link to="/features" className="text-gray-400 hover:text-white transition-colors text-sm">Features</Link></li>
                <li><Link to="/#pricing" className="text-gray-400 hover:text-white transition-colors text-sm">Pricing</Link></li>
                <li><Link to="/integrations" className="text-gray-400 hover:text-white transition-colors text-sm">Integrations</Link></li>
                <li><Link to="/security" className="text-gray-400 hover:text-white transition-colors text-sm">Security</Link></li>
                <li><Link to="/changelog" className="text-gray-400 hover:text-white transition-colors text-sm">Changelog</Link></li>
              </ul>
            </div>

            {/* Company Column */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider mb-4">Company</h4>
              <ul className="space-y-3">
                <li><Link to="/about" className="text-gray-400 hover:text-white transition-colors text-sm">About</Link></li>
                <li><Link to="/blog" className="text-gray-400 hover:text-white transition-colors text-sm">Blog</Link></li>
                <li><Link to="/careers" className="text-gray-400 hover:text-white transition-colors text-sm">Careers</Link></li>
                <li><Link to="/customers" className="text-gray-400 hover:text-white transition-colors text-sm">Customers</Link></li>
              </ul>
            </div>

            {/* Resources Column */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider mb-4">Resources</h4>
              <ul className="space-y-3">
                <li><Link to="/documentation" className="text-gray-400 hover:text-white transition-colors text-sm">Documentation</Link></li>
                <li><Link to="/api" className="text-gray-400 hover:text-white transition-colors text-sm">API Reference</Link></li>
                <li><Link to="/guides" className="text-gray-400 hover:text-white transition-colors text-sm">Guides</Link></li>
                <li><Link to="/support" className="text-gray-400 hover:text-white transition-colors text-sm">Support</Link></li>
                <li><Link to="/status" className="text-gray-400 hover:text-white transition-colors text-sm">System Status</Link></li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-gray-800">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-gray-400 text-sm">
                © 2027 ManufactIQ. All rights reserved.
              </p>
              <div className="flex gap-6">
                <Link to="/privacy" className="text-gray-400 hover:text-white transition-colors text-sm">Privacy Policy</Link>
                <Link to="/terms" className="text-gray-400 hover:text-white transition-colors text-sm">Terms of Service</Link>
                <Link to="/cookies" className="text-gray-400 hover:text-white transition-colors text-sm">Cookie Policy</Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
