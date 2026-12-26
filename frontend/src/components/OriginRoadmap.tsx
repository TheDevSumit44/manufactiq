import React, { useEffect, useRef, useState } from 'react';
import {
  Milestone,
  ChevronDown,
  MousePointer,
  Factory,
  Cpu,
  ShieldCheck,
  Globe,
  TrendingUp,
  CheckCircle2,
  MapPin,
  Calendar
} from 'lucide-react';

interface MilestoneData {
  year: string;
  badge: string;
  title: string;
  description: string;
  tags: string[];
  imageSrc: string;
  imageAlt: string;
  caption: string;
  align: 'left' | 'right';
  location?: string;
}

export default function OriginRoadmap(): React.JSX.Element {
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [activeMilestone, setActiveMilestone] = useState<string>('2023');
  const containerRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  const milestones: MilestoneData[] = [
    {
      year: '2023',
      badge: 'THE FOUNDATIONAL SPARK',
      title: 'Ground Zero: Inception',
      description: 'Founded in response to critical downtime losses. Built the first prototype directly on the shop floor to solve unindexed manual searches after witnessing a $500/min CNC error E-217 stall.',
      tags: ['$500/min problem', '1st offline NLP prototype', 'Founded in Detroit'],
      imageSrc: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800',
      imageAlt: 'Founders and machinist inspecting equipment on plant floor',
      caption: 'Detroit, MI — Witnessing the $500/min E-217 error crisis.',
      align: 'right',
      location: 'Detroit, MI'
    },
    {
      year: '2024',
      badge: 'PROVING THE CORE TECHNOLOGY',
      title: 'Edge Deployment & SCADA Integration',
      description: 'Ingested over 100,000 pages of OEM manuals and SOPs. Developed proprietary hybrid vector + BM25 retrieval engine operating 100% offline at the machine level.',
      tags: ['100K+ pages indexed', '2.4s retrieval benchmark', 'First 12 pilot facilities'],
      imageSrc: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800',
      imageAlt: 'Field engineer with rugged tablet at machine console',
      caption: 'First pilot deployments across Midwest automotive and aerospace lines.',
      align: 'left',
      location: 'Midwest Facilities'
    },
    {
      year: '2025',
      badge: 'SCALING ENTERPRISE TRUST',
      title: 'Enterprise Expansion & Safety Auditing',
      description: 'Scaled to 65+ major manufacturing plants. Introduced automated safety lockout compliance cross-referencing and multi-machine support across lines.',
      tags: ['65+ facilities', '$12M estimated downtime saved', '92% accuracy benchmark'],
      imageSrc: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800',
      imageAlt: 'Industrial engineers in a modern control room',
      caption: 'Expanding support to multi-site enterprise operations.',
      align: 'right',
      location: 'Enterprise Deployments'
    },
    {
      year: '2026',
      badge: 'GLOBAL IMPACT (PRESENT)',
      title: '127+ Facilities Worldwide',
      description: 'Now deployed across 127+ global manufacturing plants, processing millions of operator queries with zero hallucinations and full enterprise SCADA & ERP integration.',
      tags: ['127+ active plants', '2.4s instant answers', 'Zero hallucinations'],
      imageSrc: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800',
      imageAlt: 'Smiling manufacturing technician holding tablet on the plant floor',
      caption: 'ManufactIQ Live — Detroit, Stuttgart, Tokyo, Monterrey.',
      align: 'left',
      location: 'Global Sites'
    }
  ];

  // Dynamic scroll-linked progress calculation
  useEffect(() => {
    const handleScroll = () => {
      if (!timelineRef.current) return;

      const rect = timelineRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      // Calculate how far through the timeline container the viewport has scrolled
      const startTrigger = viewportHeight * 0.7;
      const timelineHeight = rect.height;
      const relativeTop = startTrigger - rect.top;

      let progress = Math.min(Math.max(relativeTop / timelineHeight, 0), 1);
      setScrollProgress(progress * 100);

      // Determine active year node based on scroll position
      const nodes = timelineRef.current.querySelectorAll('[data-year-node]');
      let currentActive = '2023';
      nodes.forEach((node) => {
        const nodeRect = node.getBoundingClientRect();
        if (nodeRect.top < viewportHeight * 0.6) {
          currentActive = node.getAttribute('data-year-node') || '2023';
        }
      });
      setActiveMilestone(currentActive);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="w-full bg-gradient-to-b from-white to-slate-50 py-20 px-4 md:px-8 font-sans antialiased text-slate-800 relative overflow-hidden"
    >
      {/* Background Micro-Accents */}
      <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative">
        {/* Header & Overview */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-xs font-semibold text-orange-600 uppercase tracking-wider">
            <Milestone className="w-3.5 h-3.5" />
            ✦ Our Journey & Roadmap
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
            From the shop floor to <br className="hidden sm:inline" />
            <span className="text-orange-600">127+ global facilities</span>
          </h2>

          <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto font-medium">
            Scroll through our story — how we built the first AI platform engineered specifically for the harsh realities of manufacturing.
          </p>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 border border-slate-300 text-xs font-semibold text-slate-700 animate-pulse">
            <MousePointer className="w-3.5 h-3.5 text-orange-500" />
            Scroll to explore our milestones
            <ChevronDown className="w-3.5 h-3.5 text-orange-500" />
          </div>
        </div>

        {/* Vertical Timeline Container */}
        <div ref={timelineRef} className="relative mt-12 md:mt-20">
          {/* Centered Vertical Progress Spine */}
          <div className="absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-[4px] bg-slate-200 rounded-full hidden md:block">
            {/* Active Glowing Fill Line */}
            <div
              className="absolute top-0 left-0 w-full bg-gradient-to-b from-orange-500 to-orange-600 rounded-full transition-all duration-150 shadow-[0_0_8px_rgba(234,88,12,0.4)]"
              style={{ height: `${scrollProgress}%` }}
            />
          </div>

          {/* Mobile Left Progress Spine */}
          <div className="absolute left-4 top-4 bottom-4 w-[3px] bg-slate-200 rounded-full md:hidden">
            <div
              className="absolute top-0 left-0 w-full bg-orange-500 rounded-full transition-all duration-150"
              style={{ height: `${scrollProgress}%` }}
            />
          </div>

          {/* Timeline Milestones */}
          <div className="space-y-16 md:space-y-24">
            {milestones.map((item, index) => {
              const isYearActive = activeMilestone === item.year;

              return (
                <div
                  key={item.year}
                  data-year-node={item.year}
                  className="relative grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center"
                >
                  {/* Central circle node (Desktop) */}
                  <div className="absolute left-1/2 -translate-x-1/2 top-6 md:top-1/2 md:-translate-y-1/2 z-20 hidden md:block">
                    <div
                      className={`w-8 h-8 rounded-full border-4 border-white transition-all duration-300 ${
                        isYearActive
                          ? 'bg-orange-600 shadow-lg shadow-orange-500/50 scale-125'
                          : 'bg-orange-400'
                      }`}
                    />
                  </div>

                  {/* Mobile circle node */}
                  <div className="absolute left-0 top-6 md:hidden z-20">
                    <div
                      className={`w-8 h-8 rounded-full border-4 border-white transition-all duration-300 ${
                        isYearActive
                          ? 'bg-orange-600 shadow-lg shadow-orange-500/50 scale-125'
                          : 'bg-orange-400'
                      }`}
                    />
                  </div>

                  {/* Content Wrapper - Text Always on Left */}
                  <div className="md:col-span-1 md:order-1">
                    <div className="space-y-3 text-left">
                      <div className="inline-block">
                        <span className="text-xs font-bold text-orange-600 uppercase tracking-wider bg-orange-50 px-3 py-1 rounded-full">
                          {item.badge}
                        </span>
                      </div>
                      <h3 className="text-3xl md:text-4xl font-bold text-slate-900">
                        {item.title}
                      </h3>
                      <p className="text-base text-slate-600 leading-relaxed">
                        {item.description}
                      </p>
                      <div className="flex flex-wrap gap-2 pt-3">
                        {item.tags.map((tag, i) => (
                          <span
                            key={i}
                            className="text-xs font-semibold text-orange-600 bg-orange-50 px-2.5 py-1 rounded-full border border-orange-200"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      {item.location && (
                        <div className="flex items-center gap-2 text-sm text-slate-600 pt-2">
                          <MapPin className="w-4 h-4 text-orange-600" />
                          <span>{item.location}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Image Always on Right */}
                  <div className="md:col-span-1 md:order-2">
                    <img
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      className="w-full h-64 md:h-80 object-cover rounded-2xl shadow-xl"
                    />
                    <p className="text-xs text-slate-600 mt-3 text-center italic">
                      {item.caption}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
