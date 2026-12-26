import React, { useState } from 'react';
import {
  MessageSquare,
  ShieldAlert,
  Zap,
  UploadCloud,
  RefreshCw,
  BarChart3,
  ChevronDown,
  Check,
  Sparkles,
  MousePointerClick
} from 'lucide-react';

type Category = 'all' | 'query' | 'safety' | 'ingestion' | 'analytics';

interface QueryPreset {
  id: string;
  pill: string;
  query: string;
  answer: string;
  time: string;
}

export default function InteractiveFeatures(): React.JSX.Element {
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  
  const queryPresets: QueryPreset[] = [
    {
      id: 'e217',
      pill: 'Overheating pump?',
      query: 'How to clear E-217 error on Haas CNC?',
      answer: 'Haas CNC error E-217 resolved. 1. Check sub-routine call; 2. Reload G-code file. [SOP p.805]',
      time: '2.4s'
    },
    {
      id: 'torque',
      pill: 'Torque spec?',
      query: 'What is the torque specification for the spindle locking nut?',
      answer: 'Torque specification: 45 Nm (33.2 ft-lbs) ±2 Nm. Ensure threads are lubricated. [SOP-204, Sec. 7.3]',
      time: '1.9s'
    },
    {
      id: 'lockout',
      pill: 'Safety lockout?',
      query: 'What are the lockout procedures for Hydraulic Pump Line 4?',
      answer: 'CRITICAL: 1. Isolate breaker 4B; 2. Relieve pressure at Valve V-12; 3. Apply padlocks. [Safety SOP-102]',
      time: '2.2s'
    }
  ];

  const [activeQuery, setActiveQuery] = useState<QueryPreset>(queryPresets[0]);
  const [safetyMode, setSafetyMode] = useState<boolean>(true);
  const [rerankThreshold, setRerankThreshold] = useState<number>(92);
  const [uploadProgress, setUploadProgress] = useState<number>(98);
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [uploadedFile, setUploadedFile] = useState<string>('Haas_VF4_Manual.pdf');
  const [selectedDoc, setSelectedDoc] = useState<string>('SOP-204 v2.0');
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
  const [analyticsTab, setAnalyticsTab] = useState<'savings' | 'volume' | 'resolution'>('savings');

  const chartData = {
    savings: {
      value: '$8,400/mo',
      label: 'Estimated Savings',
      points: [32, 45, 40, 58, 62, 55, 78, 84]
    },
    volume: {
      value: '1,420 queries',
      label: 'Query Volume (Monthly)',
      points: [20, 35, 45, 60, 50, 75, 82, 95]
    },
    resolution: {
      value: '98.6%',
      label: 'Resolution Rate',
      points: [88, 90, 92, 95, 96, 94, 98, 99]
    }
  };

  const triggerUploadDemo = () => {
    if (isUploading) return;
    setIsUploading(true);
    setUploadProgress(0);
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          return 100;
        }
        return prev + 4;
      });
    }, 80);
  };

  const shouldShow = (cardCategory: Category[]) => {
    return activeCategory === 'all' || cardCategory.includes(activeCategory);
  };

  return (
    <section className="w-full bg-white py-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-xs font-semibold text-orange-600 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            ✦ Interactive Platform Tour
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
            Everything you need to <span className="text-orange-600">eliminate downtime</span>
          </h2>
          
          <p className="text-base md:text-lg text-slate-600 max-w-3xl mx-auto font-medium">
            Powerful AI-driven features designed specifically for manufacturing environments.<br />
            Click or toggle any feature below to test in real time.
          </p>
        </div>

        {/* Category Tabs - Horizontally Stretched */}
        <div className="mb-14 max-w-6xl mx-auto">
          <div className="grid grid-cols-5 gap-3 w-full bg-slate-100/50 p-3 rounded-xl border border-slate-200">
            <button
              onClick={() => setActiveCategory('all')}
              className={`flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-xs md:text-sm font-semibold transition-all duration-200 whitespace-nowrap ${
                activeCategory === 'all'
                  ? 'bg-orange-600 text-white shadow-lg scale-105'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-slate-200'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-current"></span>
              All Features
            </button>

            <button
              onClick={() => setActiveCategory('query')}
              className={`flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-xs md:text-sm font-semibold transition-all duration-200 whitespace-nowrap ${
                activeCategory === 'query'
                  ? 'bg-orange-600 text-white shadow-lg scale-105'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-slate-200'
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              Query & Assist
            </button>

            <button
              onClick={() => setActiveCategory('safety')}
              className={`flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-xs md:text-sm font-semibold transition-all duration-200 whitespace-nowrap ${
                activeCategory === 'safety'
                  ? 'bg-orange-600 text-white shadow-lg scale-105'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-slate-200'
              }`}
            >
              <ShieldAlert className="w-4 h-4" />
              Safety & Compliance
            </button>

            <button
              onClick={() => setActiveCategory('ingestion')}
              className={`flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-xs md:text-sm font-semibold transition-all duration-200 whitespace-nowrap ${
                activeCategory === 'ingestion'
                  ? 'bg-orange-600 text-white shadow-lg scale-105'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-slate-200'
              }`}
            >
              <UploadCloud className="w-4 h-4" />
              Knowledge Ingestion
            </button>

            <button
              onClick={() => setActiveCategory('analytics')}
              className={`flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-xs md:text-sm font-semibold transition-all duration-200 whitespace-nowrap ${
                activeCategory === 'analytics'
                  ? 'bg-orange-600 text-white shadow-lg scale-105'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-slate-200'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              Analytics & Control
            </button>
          </div>
        </div>

        {/* Features Grid - Row 1 (Cards 1-3) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr mb-6">
          
          {/* Card 1: Natural Language Queries */}
          {shouldShow(['query']) && (
            <div className="bg-white rounded-2xl border-2 border-orange-500/30 shadow-lg p-5 hover:shadow-xl transition-all flex flex-col h-full">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center text-orange-600">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-base">Natural Language Queries</h3>
                </div>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-50 text-xs font-semibold text-orange-600 border border-orange-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                  Test Live Query
                </span>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-2 mb-3 flex-grow">
                <div className="bg-white p-2 rounded-lg border border-slate-100">
                  <span className="font-semibold text-slate-600 block mb-1 text-xs uppercase tracking-wider">Operator:</span>
                  <p className="text-slate-900 font-medium text-sm">"{activeQuery.query}"</p>
                </div>

                <div className="bg-orange-50 p-2 rounded-lg border border-orange-200">
                  <span className="font-semibold text-orange-700 block mb-1 text-xs uppercase tracking-wider">AI Assistant:</span>
                  <p className="text-slate-800 leading-relaxed text-xs">{activeQuery.answer}</p>
                </div>

                <div className="pt-2 border-t border-slate-200">
                  <span className="text-xs text-slate-500 font-semibold block mb-1.5 uppercase tracking-wider">Click to test query:</span>
                  <div className="flex flex-wrap gap-1">
                    {queryPresets.map((preset) => (
                      <button
                        key={preset.id}
                        onClick={() => setActiveQuery(preset)}
                        className={`px-2 py-0.5 rounded-full text-xs font-medium transition-all ${
                          activeQuery.id === preset.id
                            ? 'bg-orange-600 text-white'
                            : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                        }`}
                      >
                        {preset.pill}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600 font-medium">
                <span className="flex items-center gap-1 text-green-600">
                  <Check className="w-3 h-3" /> No special syntax required
                </span>
                <span>• {activeQuery.time} response</span>
              </div>
            </div>
          )}

          {/* Card 2: Safety First */}
          {shouldShow(['safety']) && (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-lg p-5 hover:shadow-xl transition-all flex flex-col h-full">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center text-orange-600">
                    <ShieldAlert className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-base">Safety First</h3>
                </div>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-50 text-xs font-semibold text-orange-600 border border-orange-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                  Hazard Prevention
                </span>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 mb-3 flex-grow">
                <div className="flex items-center justify-between bg-white p-2 rounded-lg border border-slate-100 mb-2">
                  <div>
                    <span className="font-semibold text-slate-900 block text-xs">Interactive Safety Monitor</span>
                    <span className="text-xs text-slate-500">Toggle live alert protocols</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-slate-600">Safety Mode</span>
                    <button
                      onClick={() => setSafetyMode(!safetyMode)}
                      className={`w-10 h-5 rounded-full p-0.5 transition-colors ${
                        safetyMode ? 'bg-orange-600' : 'bg-slate-300'
                      }`}
                    >
                      <div className={`w-4 h-4 rounded-full bg-white transition-transform ${
                        safetyMode ? 'translate-x-4.5' : 'translate-x-0'
                      }`} />
                    </button>
                  </div>
                </div>

                {safetyMode ? (
                  <div className="bg-amber-50 border border-amber-300 rounded-lg p-2 space-y-1">
                    <div className="flex items-center gap-1 text-amber-800 font-bold text-xs uppercase tracking-wider">
                      ⚠️ CRITICAL WARNING
                    </div>
                    <p className="text-slate-800 font-semibold text-xs">
                      Rule SOP-204: Mandatory Lockout/Tagout at Valve V-12
                    </p>
                    <div className="bg-orange-600 text-white font-semibold py-1 px-2 rounded text-xs flex items-center justify-between">
                      <span>⚠️ Safety Lockout Enforced - 100%</span>
                      <span className="bg-white/30 px-1.5 rounded text-xs">Active</span>
                    </div>
                  </div>
                ) : (
                  <div className="bg-slate-100 border border-slate-200 rounded-lg p-3 text-center text-slate-500 font-medium text-xs">
                    Safety Warning Monitor Idle
                  </div>
                )}

                <div className="mt-2 pt-2 border-t border-slate-200 space-y-1">
                  <div className="text-xs font-semibold text-slate-600 mb-1">Safety Compliance Status:</div>
                  <div className="space-y-0.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-600">LOTO Protocol</span>
                      <span className="text-green-600 font-semibold">✓ Enforced</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-600">Pressure Relief</span>
                      <span className="text-green-600 font-semibold">✓ Required</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-600">Hazard Detection</span>
                      <span className="text-green-600 font-semibold">✓ Active</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center text-xs text-slate-600 font-medium">
                <span className="flex items-center gap-1 text-green-600">
                  <Check className="w-3 h-3" /> Emergency protocols prioritized
                </span>
              </div>
            </div>
          )}

          {/* Card 3: Hybrid Retrieval */}
          {shouldShow(['ingestion', 'analytics']) && (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-lg p-5 hover:shadow-xl transition-all flex flex-col h-full">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center text-orange-600">
                    <Zap className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-base">Hybrid Retrieval</h3>
                </div>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-50 text-xs font-semibold text-orange-600 border border-orange-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                  Neural + Keyword
                </span>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 mb-3 flex-grow">
                <div className="mb-2">
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">
                    <span>Query Input</span>
                    <div className="flex-1 h-px bg-slate-300 mx-1"></div>
                    <span className="text-orange-600">Hybrid Route</span>
                  </div>

                  <div className="grid grid-cols-12 gap-1.5 items-center">
                    <div className="col-span-5 space-y-1.5">
                      <div className="bg-white border border-slate-200 p-1.5 rounded text-xs font-semibold text-slate-700 text-center shadow-sm">
                        Dense Embeddings
                        <span className="block text-[9px] text-slate-500">FAISS</span>
                      </div>
                      <div className="bg-white border border-slate-200 p-1.5 rounded text-xs font-semibold text-slate-700 text-center shadow-sm">
                        Keyword Match
                        <span className="block text-[9px] text-slate-500">BM25</span>
                      </div>
                    </div>
                    <div className="col-span-2 flex justify-center text-slate-500 font-bold text-xs">→</div>
                    <div className="col-span-5 bg-white border border-slate-200 p-1.5 rounded text-center shadow-sm space-y-0.5">
                      <span className="text-[9px] font-bold text-slate-600 block uppercase">Neural Reranker</span>
                      <div className="bg-green-50 text-green-700 font-bold text-xs py-0.5 px-1 rounded inline-block">
                        {rerankThreshold}.4%
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5 pt-2 border-t border-slate-200">
                  <div className="flex justify-between text-xs font-semibold text-slate-600">
                    <span>Reranking Threshold:</span>
                    <span className="text-orange-600 font-bold">{rerankThreshold}%</span>
                  </div>
                  <input
                    type="range"
                    min="75"
                    max="98"
                    value={rerankThreshold}
                    onChange={(e) => setRerankThreshold(Number(e.target.value))}
                    className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-orange-600"
                  />
                </div>

                <div className="mt-2 pt-2 border-t border-slate-200 space-y-1">
                  <div className="text-xs font-semibold text-slate-600 mb-1">Retrieval Performance:</div>
                  <div className="space-y-0.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-600">Vector Match</span>
                      <span className="text-blue-600 font-semibold">87%</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-600">Keyword Match</span>
                      <span className="text-purple-600 font-semibold">79%</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center text-xs text-slate-600 font-medium">
                <span className="flex items-center gap-1 text-green-600">
                  <Check className="w-3 h-3" /> Dual-layer semantic + BM25
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Features Grid - Row 2 (Cards 4-6) - Independent */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
          
          {/* Card 4: Easy Document Upload */}
          {shouldShow(['ingestion']) && (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-lg p-5 hover:shadow-xl transition-all flex flex-col h-full">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center text-orange-600">
                    <UploadCloud className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-base">Easy Document Upload</h3>
                </div>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-50 text-xs font-semibold text-orange-600 border border-orange-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                  Test Upload
                </span>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 mb-3 flex-grow">
                <button
                  onClick={triggerUploadDemo}
                  className="w-full text-left bg-white border-2 border-dashed border-slate-300 hover:border-orange-500 rounded-lg p-2 transition-colors mb-2 flex items-center gap-2"
                >
                  <div className="w-7 h-7 rounded bg-orange-50 flex items-center justify-center text-orange-600 flex-shrink-0">
                    <UploadCloud className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="font-semibold text-slate-900 block text-xs">{uploadedFile}</span>
                    <span className="text-xs text-slate-500">
                      {isUploading ? 'Uploading...' : 'Click to test upload'}
                    </span>
                  </div>
                </button>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold text-slate-600">
                    <span>Ingestion Progress:</span>
                    <span className="text-orange-600">{uploadProgress}%</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="bg-orange-600 h-1.5 rounded-full transition-all duration-150"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>1,240 pages parsed</span>
                    <span>→ 4,820 nodes</span>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center text-xs text-slate-600 font-medium">
                <span className="flex items-center gap-1 text-green-600">
                  <Check className="w-3 h-3" /> Automatic page-level chunking
                </span>
              </div>
            </div>
          )}

          {/* Card 5: Version Management */}
          {shouldShow(['ingestion']) && (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-lg p-5 hover:shadow-xl transition-all flex flex-col h-full">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center text-orange-600">
                    <RefreshCw className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-base">Version Management</h3>
                </div>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-50 text-xs font-semibold text-orange-600 border border-orange-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                  Live Version Diff
                </span>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 mb-3 flex-grow">
                <div className="mb-2">
                  <div className="flex justify-between text-xs font-semibold text-slate-700 mb-2">
                    <span>Compare Versions:</span>
                    <button
                      onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                      className="flex items-center gap-1 text-orange-600 hover:text-orange-700"
                    >
                      {selectedDoc}
                      <ChevronDown className="w-3 h-3" />
                    </button>
                  </div>

                  {isDropdownOpen && (
                    <div className="bg-white border border-slate-200 rounded-lg p-2 mb-2 space-y-0.5">
                      {['SOP-204 v2.0', 'SOP-204 v1.9', 'SOP-204 v1.8'].map((doc) => (
                        <button
                          key={doc}
                          onClick={() => {
                            setSelectedDoc(doc);
                            setIsDropdownOpen(false);
                          }}
                          className={`w-full text-left px-2 py-0.5 rounded text-xs font-medium transition-all ${
                            selectedDoc === doc
                              ? 'bg-orange-50 text-orange-700'
                              : 'text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          {doc}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-600 gap-1">
                    <span>v2.0</span>
                    <span className="text-green-600">Active</span>
                    <span>vs</span>
                    <span className="text-slate-500">v1.0</span>
                    <span className="text-slate-400 text-xs">Deprecated</span>
                  </div>
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div key={i} className="flex gap-0.5">
                        <div className="w-1 h-1 rounded-full bg-green-500"></div>
                        <div className="w-1 h-1 rounded-full bg-red-400"></div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-2 pt-2 border-t border-slate-200 space-y-1">
                  <div className="text-xs font-semibold text-slate-600 mb-1">Latest Changes:</div>
                  <div className="space-y-0.5 text-xs">
                    <div className="flex items-start gap-1">
                      <span className="text-green-600 font-bold mt-0.5">+</span>
                      <span className="text-slate-600">New safety lockout rules</span>
                    </div>
                    <div className="flex items-start gap-1">
                      <span className="text-green-600 font-bold mt-0.5">+</span>
                      <span className="text-slate-600">Enhanced reranker algorithm</span>
                    </div>
                    <div className="flex items-start gap-1">
                      <span className="text-blue-600 font-bold mt-0.5">~</span>
                      <span className="text-slate-600">Updated SOP documentation</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center text-xs text-slate-600 font-medium">
                <span className="flex items-center gap-1 text-green-600">
                  <Check className="w-3 h-3" /> Track all changes instantly
                </span>
              </div>
            </div>
          )}

          {/* Card 6: Analytics Dashboard */}
          {shouldShow(['analytics']) && (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-lg p-5 hover:shadow-xl transition-all flex flex-col h-full">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center text-orange-600">
                    <BarChart3 className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-base">Analytics Dashboard</h3>
                </div>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-50 text-xs font-semibold text-orange-600 border border-orange-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                  Interactive Trends
                </span>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 mb-3 flex-grow">
                <div className="mb-2">
                  <div className="text-sm font-bold text-slate-900 mb-0.5">
                    {chartData[analyticsTab].value}
                  </div>
                  <p className="text-xs text-slate-600 mb-2">
                    {chartData[analyticsTab].label}
                  </p>

                  <div className="flex gap-1.5 mb-2">
                    {(['savings', 'volume', 'resolution'] as const).map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setAnalyticsTab(tab)}
                        className={`px-2 py-0.5 rounded text-xs font-semibold transition-all ${
                          analyticsTab === tab
                            ? 'bg-orange-600 text-white'
                            : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {tab === 'savings' ? 'Savings' : tab === 'volume' ? 'Volume' : 'Resolution'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-lg p-2">
                  <div className="flex items-end justify-between gap-0.5 h-14">
                    {chartData[analyticsTab].points.map((point, i) => (
                      <div
                        key={i}
                        className="flex-1 bg-gradient-to-t from-orange-500 to-orange-400 rounded-t opacity-80 hover:opacity-100 transition-opacity"
                        style={{ height: `${(point / 100) * 100}%` }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center text-xs text-slate-600 font-medium">
                <span className="flex items-center gap-1 text-green-600">
                  <Check className="w-3 h-3" /> Real-time performance tracking
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
