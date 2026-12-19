import { Link } from "react-router-dom";
import { ArrowRight, Factory, Users, Target, Award, Mail, Phone, MapPin, Linkedin, Twitter, Github } from "lucide-react";

export default function About() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-gray-50 to-white pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block mb-6">
            <span className="text-xs font-semibold text-orange-600 uppercase tracking-wider bg-orange-50 px-3 py-1 rounded-full">
              About Us
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Transforming manufacturing with <span className="text-orange-600">AI intelligence</span>
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
            ManufactIQ was built by engineers who understand the real challenges of shop floor operations. We're on a mission to eliminate downtime and empower factory workers with instant knowledge.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-8 border-2 border-orange-200">
              <div className="w-14 h-14 bg-orange-600 rounded-xl flex items-center justify-center mb-6">
                <Target className="text-white" size={28} />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
              <p className="text-gray-700 leading-relaxed">
                To eliminate the $500B global manufacturing downtime problem by giving every factory worker instant access to the knowledge they need, when they need it. We believe no operator should ever have to waste 30 minutes searching through a 200-page manual.
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 border-2 border-blue-200">
              <div className="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center mb-6">
                <Award className="text-white" size={28} />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h2>
              <p className="text-gray-700 leading-relaxed">
                A future where every manufacturing facility operates at peak efficiency, where safety procedures are never missed, and where tribal knowledge is democratized across all shifts and locations through AI-powered intelligence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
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

      {/* Values */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Factory className="text-orange-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Manufacturing First</h3>
              <p className="text-gray-600">
                Every decision we make considers the unique challenges of factory environments.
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
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Get in Touch</h2>
            <p className="text-lg text-gray-600">
              We'd love to hear from you. Reach out to us through any of these channels.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Email */}
            <div className="bg-gray-50 rounded-2xl p-8 text-center border-2 border-gray-200 hover:border-orange-500 transition-colors">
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
            <div className="bg-gray-50 rounded-2xl p-8 text-center border-2 border-gray-200 hover:border-orange-500 transition-colors">
              <div className="w-14 h-14 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="text-orange-600" size={28} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Call Us</h3>
              <a href="tel:+1-800-MANU-IQ" className="text-orange-600 hover:text-orange-700 font-semibold">
                +1 (800) MANU-IQ
              </a>
              <p className="text-gray-600 text-sm mt-2">Mon-Fri, 9am-6pm EST</p>
            </div>

            {/* Office */}
            <div className="bg-gray-50 rounded-2xl p-8 text-center border-2 border-gray-200 hover:border-orange-500 transition-colors">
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
              <a href="#" className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center hover:bg-orange-100 hover:text-orange-600 transition-colors">
                <Linkedin size={24} />
              </a>
              <a href="#" className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center hover:bg-orange-100 hover:text-orange-600 transition-colors">
                <Twitter size={24} />
              </a>
              <a href="#" className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center hover:bg-orange-100 hover:text-orange-600 transition-colors">
                <Github size={24} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-orange-50 to-orange-100">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Ready to transform your factory?
          </h2>
          <p className="text-lg text-gray-700 mb-8">
            Join manufacturing teams already using ManufactIQ to boost productivity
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
    </div>
  );
}
