import { Link } from "react-router-dom";
import {
  ArrowRight,
  Factory,
  Linkedin,
  Twitter,
  Github,
} from "lucide-react";
import InteractiveFeatures from "../components/InteractiveFeatures";
import OriginRoadmap from "../components/OriginRoadmap";
import ValuesAndContact from "../components/ValuesAndContact";
import TestimonialSlider from "../components/TestimonialSlider";

export default function Company() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-white pt-40 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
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

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Text Content */}
            <div className="text-left">
              <div className="inline-block mb-6">
                <span className="text-xs font-semibold text-orange-600 uppercase tracking-wider bg-orange-50 px-3 py-1 rounded-full">
                  Company
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Transforming manufacturing with <span className="text-orange-600">AI intelligence</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed mb-12">
                ManufactIQ eliminates downtime and empowers factory workers with instant knowledge through advanced AI technology.
              </p>
            </div>

            {/* Right Side - Image */}
            <div className="relative h-96 lg:h-96 w-full">
              <img 
                src="/images/img.png" 
                alt="Company Hero" 
                className="w-full h-full object-cover rounded-2xl shadow-2xl"
              />
            </div>
          </div>

          {/* Stats - Full Width Below with Equal Gaps */}
          <div className="flex justify-center mt-16">
            <div className="flex gap-24 justify-center w-full max-w-5xl">
              <div>
                <div className="text-3xl font-bold text-orange-600 mb-2">127+</div>
                <div className="text-sm text-gray-600">Manufacturing Teams</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-orange-600 mb-2">$8.4K</div>
                <div className="text-sm text-gray-600">Avg Monthly Savings</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-orange-600 mb-2">92%</div>
                <div className="text-sm text-gray-600">Query Accuracy</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-orange-600 mb-2">2.4s</div>
                <div className="text-sm text-gray-600">Response Time</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Origin Roadmap - Interactive Timeline */}
      <OriginRoadmap />

      {/* Interactive Features Section */}
      <InteractiveFeatures />

      {/* Testimonial Slider Section */}
      <TestimonialSlider />

      {/* Values & Contact Component */}
      <ValuesAndContact />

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
