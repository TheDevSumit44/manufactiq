import { Link } from "react-router-dom";
import {
  ArrowRight,
  Zap,
  Shield,
  MessageSquare,
  Upload,
  BarChart3,
  RefreshCw,
  Factory,
  Users,
  Target,
  Award,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Twitter,
  Github,
  CheckCircle,
} from "lucide-react";

export default function Company() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-white pt-20 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Animated Gradient Blobs Background - Lava Lamp Style */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Main Blobs */}
          <div className="absolute top-0 -right-4 w-96 h-96 bg-gradient-to-br from-orange-300 to-orange-200 opacity-60 animate-blob filter blur-3xl"></div>
          <div className="absolute top-20 -left-4 w-96 h-96 bg-gradient-to-br from-blue-300 to-blue-200 opacity-60 animate-blob animation-delay-2000 filter blur-3xl"></div>
          <div className="absolute -bottom-8 left-20 w-96 h-96 bg-gradient-to-br from-purple-300 to-purple-200 opacity-60 animate-blob animation-delay-4000 filter blur-3xl"></div>
          
          {/* Additional Blobs for More Fluidity */}
          <div className="absolute top-1/2 right-20 w-72 h-72 bg-gradient-to-br from-pink-300 to-rose-200 opacity-50 animate-blob animation-delay-6000 filter blur-3xl"></div>
          <div className="absolute bottom-20 right-1/4 w-64 h-64 bg-gradient-to-br from-cyan-300 to-teal-200 opacity-50 animate-blob animation-delay-3000 filter blur-3xl"></div>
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

        {/* Content */}
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="inline-block mb-6">
            <span className="text-xs font-semibold text-orange-600 uppercase tracking-wider bg-orange-50 px-3 py-1 rounded-full">
              Company
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Transforming manufacturing with <span className="text-orange-600">AI intelligence</span>
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto mb-16">
            ManufactIQ eliminates downtime and empowers factory workers with instant knowledge through advanced AI technology.
          </p>

          {/* Stats */}
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-orange-600 mb-2">127+</div>
                <div className="text-gray-600">Manufacturing Teams</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-orange-600 mb-2">$8.4K</div>
                <div className="text-gray-600">Avg Monthly Savings</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-orange-600 mb-2">92%</div>
                <div className="text-gray-600">Query Accuracy</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-orange-600 mb-2">2.4s</div>
                <div className="text-gray-600">Response Time</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Our Story</h2>
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-600 leading-relaxed mb-4">
              ManufactIQ was founded in 2023 after our team witnessed firsthand how much time and money was lost when a CNC machine went down on the factory floor. An operator stared at an error code "E-217" for 45 minutes, frantically flipping through manuals, while production costs mounted at $500 per minute.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              We knew there had to be a better way. Modern AI technology could understand natural language, search through thousands of pages instantly, and provide exact citations. But existing solutions were built for office workers, not for the harsh realities of manufacturing environments.
            </p>
            <p className="text-gray-600 leading-relaxed">
              So we built ManufactIQ from the ground up for factory floors. No internet required, works with legacy systems, understands machine-specific terminology, and never misses a safety warning. Today, we're proud to serve 127+ manufacturing facilities across the globe.
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block mb-6">
              <span className="text-xs font-semibold text-orange-600 uppercase tracking-wider bg-orange-50 px-3 py-1 rounded-full">
                Features
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Everything you need to <span className="text-orange-600">eliminate downtime</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Powerful AI-driven features designed specifically for manufacturing environments
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-orange-500 hover:shadow-xl transition-all">
              <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center mb-6">
                <MessageSquare className="text-orange-600" size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Natural Language Queries</h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Ask questions in plain English. Get instant answers from your machine knowledge base.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-gray-600">
                  <CheckCircle size={16} className="text-orange-600 mt-0.5 flex-shrink-0" />
                  <span>Understands context and terminology</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-600">
                  <CheckCircle size={16} className="text-orange-600 mt-0.5 flex-shrink-0" />
                  <span>No special syntax required</span>
                </li>
              </ul>
            </div>

            {/* Feature 2 */}
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-orange-500 hover:shadow-xl transition-all">
              <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center mb-6">
                <Shield className="text-orange-600" size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Safety First</h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Critical safety warnings are automatically extracted and highlighted.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-gray-600">
                  <CheckCircle size={16} className="text-orange-600 mt-0.5 flex-shrink-0" />
                  <span>Safety violations never missed</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-600">
                  <CheckCircle size={16} className="text-orange-600 mt-0.5 flex-shrink-0" />
                  <span>Emergency procedures prioritized</span>
                </li>
              </ul>
            </div>

            {/* Feature 3 */}
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-orange-500 hover:shadow-xl transition-all">
              <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center mb-6">
                <Zap className="text-orange-600" size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Hybrid Retrieval</h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Combines dense AI embeddings + keyword search + neural reranking.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-gray-600">
                  <CheckCircle size={16} className="text-orange-600 mt-0.5 flex-shrink-0" />
                  <span>FAISS semantic similarity</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-600">
                  <CheckCircle size={16} className="text-orange-600 mt-0.5 flex-shrink-0" />
                  <span>BM25 keyword matching</span>
                </li>
              </ul>
            </div>

            {/* Feature 4 */}
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-orange-500 hover:shadow-xl transition-all">
              <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center mb-6">
                <Upload className="text-orange-600" size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Easy Document Upload</h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Upload PDF manuals and they're instantly indexed and searchable.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-gray-600">
                  <CheckCircle size={16} className="text-orange-600 mt-0.5 flex-shrink-0" />
                  <span>No manual configuration</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-600">
                  <CheckCircle size={16} className="text-orange-600 mt-0.5 flex-shrink-0" />
                  <span>Automatic page-level chunking</span>
                </li>
              </ul>
            </div>

            {/* Feature 5 */}
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-orange-500 hover:shadow-xl transition-all">
              <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center mb-6">
                <RefreshCw className="text-orange-600" size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Version Management</h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                New versions automatically deprecate old ones. Always current information.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-gray-600">
                  <CheckCircle size={16} className="text-orange-600 mt-0.5 flex-shrink-0" />
                  <span>V2.0 replaces v1.0 seamlessly</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-600">
                  <CheckCircle size={16} className="text-orange-600 mt-0.5 flex-shrink-0" />
                  <span>Full change tracking</span>
                </li>
              </ul>
            </div>

            {/* Feature 6 */}
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-orange-500 hover:shadow-xl transition-all">
              <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center mb-6">
                <BarChart3 className="text-orange-600" size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Analytics Dashboard</h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Track operator questions and identify gaps in training or documentation.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-gray-600">
                  <CheckCircle size={16} className="text-orange-600 mt-0.5 flex-shrink-0" />
                  <span>Query history and trends</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-600">
                  <CheckCircle size={16} className="text-orange-600 mt-0.5 flex-shrink-0" />
                  <span>Feedback collection</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Factory className="text-orange-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Manufacturing First</h3>
              <p className="text-gray-600">
                Every decision considers the unique challenges of factory environments.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-orange-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">People Over Process</h3>
              <p className="text-gray-600">
                We build for operators and engineers, not just management dashboards.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="text-orange-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Safety Never Compromised</h3>
              <p className="text-gray-600">
                100% safety compliance is non-negotiable in everything we do.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Get in Touch</h2>
            <p className="text-lg text-gray-600">
              We'd love to hear from you. Reach out through any of these channels.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Email */}
            <div className="bg-white rounded-2xl p-8 text-center border-2 border-gray-200 hover:border-orange-500 transition-colors">
              <div className="w-14 h-14 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="text-orange-600" size={28} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Email Us</h3>
              <a href="mailto:hello@manufactiq.com" className="text-orange-600 hover:text-orange-700 font-semibold">
                hello@manufactiq.com
              </a>
              <p className="text-gray-600 text-sm mt-2">We'll respond within 24 hours</p>
            </div>

            {/* Phone */}
            <div className="bg-white rounded-2xl p-8 text-center border-2 border-gray-200 hover:border-orange-500 transition-colors">
              <div className="w-14 h-14 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="text-orange-600" size={28} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Call Us</h3>
              <a href="tel:+1-800-626-8470" className="text-orange-600 hover:text-orange-700 font-semibold">
                +1 (800) MANU-IQ
              </a>
              <p className="text-gray-600 text-sm mt-2">Mon-Fri, 9am-6pm EST</p>
            </div>

            {/* Office */}
            <div className="bg-white rounded-2xl p-8 text-center border-2 border-gray-200 hover:border-orange-500 transition-colors">
              <div className="w-14 h-14 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="text-orange-600" size={28} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Visit Us</h3>
              <p className="text-gray-700 font-semibold">123 Innovation Drive</p>
              <p className="text-gray-600 text-sm mt-1">Detroit, MI 48201</p>
            </div>
          </div>

          {/* Social Links */}
          <div className="text-center">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Follow Us</h3>
            <div className="flex justify-center gap-4">
              <a href="#" className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-orange-100 hover:text-orange-600 transition-colors border-2 border-gray-200">
                <Linkedin size={24} />
              </a>
              <a href="#" className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-orange-100 hover:text-orange-600 transition-colors border-2 border-gray-200">
                <Twitter size={24} />
              </a>
              <a href="#" className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-orange-100 hover:text-orange-600 transition-colors border-2 border-gray-200">
                <Github size={24} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Ready to transform your factory?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Join 127+ manufacturing teams already using ManufactIQ
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/signup"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-orange-600 text-white font-bold rounded-lg hover:bg-orange-700 transition-colors"
            >
              Start Free Trial
              <ArrowRight size={20} />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white border-2 border-gray-900 text-gray-900 font-bold rounded-lg hover:bg-gray-50 transition-colors"
            >
              Schedule Demo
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
                <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/>
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"/>
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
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
                <li><Link to="/pricing" className="text-gray-400 hover:text-white transition-colors text-sm">Pricing</Link></li>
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
                <li><Link to="/contact" className="text-gray-400 hover:text-white transition-colors text-sm">Contact</Link></li>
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
                © 2024 ManufactIQ. All rights reserved.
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
