import { Link } from "react-router-dom";
import { ArrowRight, MessageSquare, Upload, Shield, Database } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: MessageSquare,
      title: "AI Knowledge Assistant",
      description: "Natural language queries to search through machine manuals instantly.",
      features: ["Real-time answers", "Machine-specific filtering", "Safety warnings"],
    },
    {
      icon: Upload,
      title: "Document Management",
      description: "Upload and automatically index your manufacturing documentation.",
      features: ["PDF parsing", "Version control", "Auto-indexing"],
    },
    {
      icon: Shield,
      title: "Safety Compliance",
      description: "Automatic extraction and highlighting of safety procedures.",
      features: ["LOTO detection", "Hazard warnings", "Compliance tracking"],
    },
    {
      icon: Database,
      title: "Knowledge Analytics",
      description: "Track operator questions and identify training gaps.",
      features: ["Query analytics", "Knowledge gaps", "Feedback tracking"],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-black text-white py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-5xl font-bold mb-6">Our Services</h1>
          <p className="text-xl text-gray-400 max-w-3xl">
            Comprehensive AI-powered solutions for manufacturing knowledge management
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, idx) => {
              const Icon = service.icon;
              return (
                <div key={idx} className="bg-white border border-gray-200 p-8">
                  <Icon className="text-black mb-4" size={32} />
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, fidx) => (
                      <li key={fidx} className="flex items-center gap-2 text-gray-700">
                        <span className="text-black">✓</span> {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-black text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to get started?</h2>
          <Link
            to="/login"
            className="inline-flex items-center px-8 py-4 bg-white text-black font-semibold hover:bg-gray-200 transition-colors gap-2"
          >
            Start Free Trial <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}
