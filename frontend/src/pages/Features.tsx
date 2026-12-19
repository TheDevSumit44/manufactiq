import { Link } from "react-router-dom";
import {
  ArrowRight,
  Zap,
  Shield,
  TrendingUp,
  MessageSquare,
  Upload,
  BarChart3,
  Lock,
  RefreshCw,
  Eye,
  CheckCircle,
  Factory,
} from "lucide-react";

export default function Features() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-gray-50 to-white pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block mb-6">
            <span className="text-xs font-semibold text-orange-600 uppercase tracking-wider bg-orange-50 px-3 py-1 rounded-full">
              Features
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Everything you need to <span className="text-orange-600">eliminate downtime</span>
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto mb-10">
            Powerful AI-driven features designed specifically for manufacturing environments. Get instant answers, maintain safety, and boost productivity.
          </p>
          <Link
            to="/signup"
            className="inline-flex items-center gap-2 bg-orange-600 text-white font-bold px-8 py-4 rounded-lg hover:bg-orange-700 transition-colors"
          >
            Start Free Trial
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      {/* Main Features Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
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
                <li className="flex items-start gap-2 text-sm text-gray-600">
                  <CheckCircle size={16} className="text-orange-600 mt-0.5 flex-shrink-0" />
                  <span>Multi-turn conversations</span>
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
                  <span>Verbatim safety text extraction</span>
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
                  <span>FAISS for semantic similarity</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-600">
                  <CheckCircle size={16} className="text-orange-600 mt-0.5 flex-shrink-0" />
                  <span>BM25 for keyword matching</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-600">
                  <CheckCircle size={16} className="text-orange-600 mt-0.5 flex-shrink-0" />
                  <span>Cross-encoder reranking</span>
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
                  <span>No manual configuration needed</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-600">
                  <CheckCircle size={16} className="text-orange-600 mt-0.5 flex-shrink-0" />
                  <span>Automatic page-level chunking</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-600">
                  <CheckCircle size={16} className="text-orange-600 mt-0.5 flex-shrink-0" />
                  <span>Preserves machine codes (E-217)</span>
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
                New versions automatically deprecate old ones. Always get current information.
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
                <li className="flex items-start gap-2 text-sm text-gray-600">
                  <CheckCircle size={16} className="text-orange-600 mt-0.5 flex-shrink-0" />
                  <span>Never see outdated procedures</span>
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
                  <span>Abstention tracking</span>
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

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Ready to get started?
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
              Contact Sales
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
