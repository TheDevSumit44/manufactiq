import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star, MessageCircle } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
  text: string;
  verified: boolean;
  department: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Elena Rostova',
    role: 'Operations Lead',
    company: 'AeroShip',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    rating: 5,
    text: 'The hybrid AI is incredibly accurate. It actually understands machine-specific legacy manuals that generic AI gets completely wrong.',
    verified: false,
    department: 'Detroit AeroShip'
  },
  {
    id: 2,
    name: 'Marcus Thorne',
    role: 'Lead Maintenance Engineer',
    company: 'Detroit Assembly',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    rating: 5,
    text: 'We had an E-217 CNC error on Line 4 that previously would have halted production for over an hour. With ManufactIQ, our operator got the exact calibration steps and reference in 2.4 seconds.',
    verified: true,
    department: 'Detroit Assembly'
  },
  {
    id: 3,
    name: 'David Vance',
    role: 'Robotics Specialist',
    company: 'SwiRL ogistics',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    rating: 5,
    text: 'Having SOP compliance and lockout protocols instantly available on rugged tablets has eliminated compliance headaches.',
    verified: false,
    department: 'CNC & Robotics'
  }
];

export default function TestimonialSlider(): React.JSX.Element {
  const [currentIndex, setCurrentIndex] = useState(1);

  const getVisibleTestimonials = () => {
    const indices = [
      (currentIndex - 1 + testimonials.length) % testimonials.length,
      currentIndex,
      (currentIndex + 1) % testimonials.length
    ];
    return indices.map(i => testimonials[i]);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const visibleTestimonials = getVisibleTestimonials();

  return (
    <section className="w-full bg-white py-16 px-4 md:px-8 font-sans antialiased text-slate-800 relative overflow-hidden">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:40px_40px] opacity-5 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="flex items-start justify-between mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-50 border border-orange-200 mb-3">
              <Star className="w-3.5 h-3.5 text-orange-600" />
              <span className="text-xs font-bold text-orange-600 uppercase tracking-wider">Testimonials & Reviews</span>
            </div>

            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
              What our operators & engineers say
            </h2>

            <p className="text-sm text-slate-600 font-medium">
              Trusted across 127+ manufacturing facilities to eliminate downtime and ensure safety on the shop floor.
            </p>
          </div>

          <button className="hidden sm:flex items-center gap-2 px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-lg transition-all shadow-sm hover:shadow-md whitespace-nowrap text-sm">
            <MessageCircle className="w-4 h-4" />
            Submit Feedback
          </button>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-5 mb-8">
            {visibleTestimonials.map((testimonial, idx) => (
              <div
                key={`${testimonial.id}-${idx}`}
                className={`transition-all duration-300 ${
                  idx === 1 ? 'md:scale-100 md:z-20' : 'md:scale-95 md:opacity-75'
                }`}
              >
                <div
                  className={`relative bg-white rounded-lg border transition-all duration-300 ${
                    idx === 1
                      ? 'border-orange-300 shadow-md'
                      : 'border-slate-200 shadow-sm'
                  } p-6 flex flex-col`}
                >
                  {/* Author Info - TOP */}
                  <div className="flex items-center gap-3 mb-3">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full border border-slate-200 flex-shrink-0 object-cover"
                    />
                    <div className="min-w-0 flex-grow">
                      <div className="flex items-center gap-1.5">
                        <p className="text-sm font-bold text-slate-900">{testimonial.name}</p>
                        {testimonial.verified && (
                          <span className="text-xs text-green-600 font-semibold">✓ Verified</span>
                        )}
                      </div>
                      <p className="text-xs text-slate-600">{testimonial.role}</p>
                      <p className="text-xs text-slate-500">{testimonial.department}</p>
                    </div>
                  </div>

                  {/* Rating */}
                  <div className="flex gap-0.5 mb-4">
                    {Array(testimonial.rating)
                      .fill(0)
                      .map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-orange-500 text-orange-500" />
                      ))}
                  </div>

                  {/* Testimonial Text */}
                  <p className="text-sm text-slate-700 leading-relaxed font-medium">
                    "{testimonial.text}"
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center items-center gap-4">
            <button
              onClick={handlePrev}
              className="flex items-center justify-center w-10 h-10 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-700 hover:text-slate-900 transition-all"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    idx === currentIndex ? 'bg-orange-600 w-5' : 'bg-slate-300'
                  }`}
                  aria-label={`Go to testimonial ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="flex items-center justify-center w-10 h-10 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-700 hover:text-slate-900 transition-all"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
