import React, { useState } from 'react';
import {
  Settings,
  Users,
  ShieldCheck,
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  ArrowRight,
  ExternalLink,
  Linkedin,
  Twitter,
  Github,
  Sparkles,
  CalendarDays
} from 'lucide-react';

export default function ValuesAndContact(): React.JSX.Element {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('hello@manufactiq.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="w-full bg-gradient-to-b from-white to-slate-50 py-16 px-4 md:px-8 font-sans antialiased text-slate-800 relative">
      {/* Background Dot Matrix */}
      <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-20 pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* ========================================================
            SECTION 1: OUR VALUES
           ======================================================== */}
        <div className="text-center mb-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-xs font-bold text-orange-600 uppercase tracking-wider">
            <Sparkles className="w-3 h-3" />
            Principles & Values
          </div>

          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Our Values
          </h2>

          <p className="text-sm md:text-base text-slate-600 max-w-2xl mx-auto font-medium">
            What drives every decision we make across 127+ manufacturing facilities.
          </p>
        </div>

        {/* Values Grid - Card 1 Left, Cards 2&3 Stacked Right, Centered with Equal Gaps */}
        <div className="flex justify-center mb-14">
          <div className="inline-flex gap-5 items-end">
            
            {/* 01 / MANUFACTURING FIRST */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col group transition-all duration-300 hover:shadow-md">

            {/* Header Tab */}
            <div className="bg-orange-600 text-white px-4 py-2 text-xs font-bold tracking-wider uppercase flex items-center justify-between">
              <span>01 / Manufacturing First</span>
              <span className="text-orange-200">Active</span>
            </div>

            <div className="p-5 space-y-3 flex-grow">
              {/* Badge & Icon */}
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-50 border border-orange-200 text-xs font-bold text-orange-600 uppercase tracking-wider">
                  ✦ Principle 01
                </div>
                <div className="w-8 h-8 rounded-lg bg-orange-100 flex items-center justify-center text-orange-600 border border-orange-200">
                  <Settings className="w-4 h-4" />
                </div>
              </div>

              {/* Factory Schematic SVG - Compact */}
              <div className="w-full h-24 bg-gradient-to-br from-orange-50 to-amber-50 rounded-lg border border-orange-200 p-2 flex items-center justify-center overflow-hidden">
                <svg className="w-full h-full text-orange-400" viewBox="0 0 400 120" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <line x1="40" y1="90" x2="360" y2="90" strokeDasharray="4 4" />
                  <circle cx="50" cy="90" r="3" fill="#EA580C" />
                  <circle cx="150" cy="90" r="3" fill="#EA580C" />
                  <circle cx="250" cy="90" r="3" fill="#EA580C" />
                  <circle cx="350" cy="90" r="3" fill="#EA580C" />
                  <path d="M100 90 L120 50 L160 35 L175 45" stroke="#EA580C" strokeWidth="1.5" strokeLinecap="round" />
                  <rect x="90" y="82" width="20" height="8" rx="2" fill="#EA580C" />
                </svg>
              </div>

              {/* Core Text */}
              <div className="space-y-1">
                <h3 className="text-xl font-bold text-slate-900">Manufacturing First</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Every decision considers shop floor realities. Built ground-up for manufacturing environments.
                </p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1">
                <span className="px-2 py-0.5 rounded-full bg-orange-50 border border-orange-200 text-xs font-bold text-orange-700">
                  ✦ Shop floor engineered
                </span>
                <span className="px-2 py-0.5 rounded-full bg-slate-100 border border-slate-200 text-xs font-bold text-slate-600">
                  Legacy compatible
                </span>
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 bg-slate-50 border-t border-slate-100 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-orange-600">
                <Sparkles className="w-3 h-3" />
                <span>127+ Deployments • 99.9% Uptime</span>
              </div>
              <button className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-2 px-3 rounded-lg text-xs flex items-center justify-center gap-1 transition-all">
                Explore <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* Right Column - Cards 2 & 3 Stacked */}
          <div className="flex flex-col gap-5">
            
            {/* 02 / PEOPLE OVER PROCESS */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 flex flex-col group transition-all duration-300 hover:shadow-md">
              <div className="space-y-2 flex-grow">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">02 / Operator</span>
                  <div className="w-7 h-7 rounded-lg bg-orange-100 flex items-center justify-center text-orange-600 border border-orange-200">
                    <Users className="w-3.5 h-3.5" />
                  </div>
                </div>
                <h3 className="text-base font-bold text-slate-900">People Over Process</h3>
                <p className="text-xs text-slate-600">We build for operators and engineers, not dashboards.</p>
                <div className="flex flex-wrap gap-1">
                  <span className="px-1.5 py-0.5 rounded text-xs font-bold text-orange-700 bg-orange-50 border border-orange-200">✦ Built for frontline</span>
                  <span className="px-1.5 py-0.5 rounded text-xs font-bold text-slate-600 bg-slate-100 border border-slate-200">Operator-first</span>
                </div>
              </div>
              <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-1 bg-green-50 border border-green-200 px-1.5 py-0.5 rounded text-xs font-bold text-green-700">
                  <span className="w-1 h-1 rounded-full bg-green-500 animate-pulse"></span>Shift Active
                </div>
                <a href="#" className="text-xs font-bold text-slate-900 hover:text-orange-600 flex items-center gap-0.5">Learn More <ArrowRight className="w-2.5 h-2.5" /></a>
              </div>
            </div>

            {/* 03 / SAFETY */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 flex flex-col group transition-all duration-300 hover:shadow-md">
              <div className="space-y-2 flex-grow">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">03 / Safety</span>
                  <div className="w-7 h-7 rounded-lg bg-orange-100 flex items-center justify-center text-orange-600 border border-orange-200">
                    <ShieldCheck className="w-3.5 h-3.5" />
                  </div>
                </div>
                <h3 className="text-base font-bold text-slate-900">Safety Never Compromised</h3>
                <p className="text-xs text-slate-600">100% safety compliance is non-negotiable in everything.</p>
                <div className="flex flex-wrap gap-1">
                  <span className="px-1.5 py-0.5 rounded text-xs font-bold text-orange-700 bg-orange-50 border border-orange-200">✦ Zero-risk</span>
                  <span className="px-1.5 py-0.5 rounded text-xs font-bold text-slate-600 bg-slate-100 border border-slate-200">SOP aligned</span>
                </div>
              </div>
              <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-1 bg-green-50 border border-green-200 px-1.5 py-0.5 rounded text-xs font-bold text-green-700">
                  <Check className="w-2.5 h-2.5" /> 100% Compliant
                </div>
                <a href="#" className="text-xs font-bold text-slate-900 hover:text-orange-600 flex items-center gap-0.5">Protocols <ArrowRight className="w-2.5 h-2.5" /></a>
              </div>
            </div>
          </div>
        </div>
        </div>

        {/* Divider */}
        <div className="flex items-center justify-center mb-14">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent to-slate-200"></div>
          <span className="px-3 text-xs font-bold text-orange-600 uppercase tracking-wider">Reach Out</span>
          <div className="flex-1 h-px bg-gradient-to-l from-transparent to-slate-200"></div>
        </div>

        {/* ========================================================
            SECTION 2: GET IN TOUCH
           ======================================================== */}
        <div className="text-center mb-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-xs font-bold text-orange-600 uppercase tracking-wider">
            <Mail className="w-3 h-3" />
            Contact & Connect
          </div>

          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Get in Touch
          </h2>

          <p className="text-sm md:text-base text-slate-600 max-w-2xl mx-auto font-medium">
            We'd love to hear from you. Reach out through any of these channels.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid md:grid-cols-2 gap-5 max-w-3xl mx-auto">
          
          {/* Left - Contact Methods */}
          <div className="bg-slate-900 rounded-xl p-5 space-y-4 text-white">
            <div>
              <span className="text-xs font-bold text-orange-500 uppercase tracking-wider">Modules & Support</span>
              <h3 className="text-lg font-bold">Direct Contact</h3>
            </div>

            {/* Email */}
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-orange-600 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Email</p>
                  <p className="text-sm font-bold truncate">hello@manufactiq.com</p>
                </div>
              </div>
              <div className="flex gap-1.5 ml-10 text-xs">
                <button
                  onClick={handleCopyEmail}
                  className="flex items-center gap-1 font-bold text-orange-500 hover:text-orange-400 whitespace-nowrap"
                >
                  {copied ? <><Check className="w-3 h-3" /> Copied</> : <><Copy className="w-3 h-3" /> Copy</>}
                </button>
                <a href="mailto:hello@manufactiq.com" className="flex items-center gap-1 font-bold text-orange-500 hover:text-orange-400 whitespace-nowrap">
                  <ExternalLink className="w-3 h-3" /> Email
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-orange-600 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Phone</p>
                  <p className="text-sm font-bold">+1 (800) MANU-IQ</p>
                </div>
              </div>
              <p className="text-xs text-slate-400 ml-10">Mon-Fri, 8am-6pm EST</p>
            </div>

            {/* Social */}
            <div className="border-t border-slate-700 pt-3 space-y-2">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Follow</p>
              <div className="flex gap-2">
                <a href="https://linkedin.com/company/manufactiq" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-orange-600 flex items-center justify-center transition-colors">
                  <Linkedin className="w-4 h-4" />
                </a>
                <a href="https://twitter.com/manufactiq" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-orange-600 flex items-center justify-center transition-colors">
                  <Twitter className="w-4 h-4" />
                </a>
                <a href="https://github.com/manufactiq" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-orange-600 flex items-center justify-center transition-colors">
                  <Github className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right - Visit Us */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-3">
            <div>
              <span className="text-xs font-bold text-orange-600 uppercase tracking-wider">Global HQ</span>
              <h3 className="text-lg font-bold text-slate-900">Visit Us</h3>
            </div>

            {/* Map Placeholder with Default Map Image */}
            <div className="w-full h-24 bg-gradient-to-br from-slate-200 to-slate-300 rounded-lg border border-slate-300 flex items-center justify-center relative overflow-hidden">
              <svg className="w-full h-full text-slate-400" viewBox="0 0 400 200" fill="none" stroke="currentColor" strokeWidth="1" preserveAspectRatio="xMidYMid slice">
                {/* Map grid background */}
                <rect width="400" height="200" fill="#E2E8F0" />
                {/* Map lines */}
                <line x1="0" y1="50" x2="400" y2="50" stroke="#CBD5E1" strokeWidth="0.5" />
                <line x1="0" y1="100" x2="400" y2="100" stroke="#CBD5E1" strokeWidth="0.5" />
                <line x1="0" y1="150" x2="400" y2="150" stroke="#CBD5E1" strokeWidth="0.5" />
                <line x1="100" y1="0" x2="100" y2="200" stroke="#CBD5E1" strokeWidth="0.5" />
                <line x1="200" y1="0" x2="200" y2="200" stroke="#CBD5E1" strokeWidth="0.5" />
                <line x1="300" y1="0" x2="300" y2="200" stroke="#CBD5E1" strokeWidth="0.5" />
                {/* Roads */}
                <path d="M50 100 Q150 80 300 100" stroke="#94A3B8" strokeWidth="2" fill="none" />
                <path d="M200 20 L200 180" stroke="#94A3B8" strokeWidth="2" fill="none" />
                {/* Location markers */}
                <circle cx="200" cy="100" r="8" fill="none" stroke="#EA580C" strokeWidth="2" />
                <path d="M200 100 L200 90 L195 95 L200 100 Z" fill="#EA580C" />
                {/* Buildings */}
                <rect x="80" y="60" width="20" height="20" fill="#CBD5E1" />
                <rect x="280" y="130" width="15" height="15" fill="#CBD5E1" />
              </svg>
            </div>

            {/* Address Info - Compact */}
            <div className="space-y-1.5 text-sm">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-orange-600 flex-shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <p className="font-bold text-slate-900">123 Innovation Drive</p>
                  <p className="text-xs text-slate-600">Detroit, MI 48201</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <CalendarDays className="w-4 h-4 text-orange-600 flex-shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <p className="font-bold text-slate-900">Schedule a Visit</p>
                  <p className="text-xs text-slate-600">Facility tours • Meetings</p>
                </div>
              </div>
            </div>

            <button className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-2 px-3 rounded-lg text-xs flex items-center justify-center gap-1.5 transition-all">
              View on Maps <ExternalLink className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
