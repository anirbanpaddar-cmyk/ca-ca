import React, { useState } from 'react';
import { Star, MessageSquareQuote, ChevronLeft, ChevronRight, CheckCircle, ShieldCheck } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data/cateringData';

export const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length);
  };

  return (
    <section id="reviews" className="py-16 sm:py-24 bg-[#FAF8F3] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#2F2F8F]/10 text-[#2F2F8F] text-xs font-bold tracking-wider uppercase">
            <Star className="w-3.5 h-3.5 fill-[#E8B735] text-[#C89B1A]" />
            <span>গ্রাহক সন্তুষ্টি ও প্রতিক্রিয়া</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#2F2F8F]">
            আমাদের Client Experience
          </h2>
          <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
            আমাদের পরিবেশিত সুস্বাদু খাবার ও সেবায় সন্তুষ্ট পরিবারবর্গের আন্তরিক প্রতিক্রিয়া।
          </p>
        </div>

        {/* Testimonials Grid / Carousel */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {TESTIMONIALS_DATA.map((item, idx) => (
            <div
              key={item.id}
              id={`testimonial-card-${idx + 1}`}
              className="bg-white rounded-2xl p-6 border border-gray-200 hover:border-[#E8B735] shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                {/* Rating stars */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-[#E8B735]">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#E8B735] text-[#C89B1A]" />
                    ))}
                  </div>
                  <span className="text-[10px] font-semibold text-gray-600 bg-gray-100 px-2 py-0.5 rounded">
                    {item.date}
                  </span>
                </div>

                {/* Quote */}
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed italic">
                  “{item.quote}”
                </p>
              </div>

              {/* Client Info */}
              <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-[#2F2F8F]">{item.clientName}</h3>
                  <p className="text-[11px] font-medium text-[#6C44CC]">{item.bengaliEventType}</p>
                  <p className="text-[10px] text-gray-600">{item.location}</p>
                </div>
                <div className="w-8 h-8 rounded-full bg-[#2F2F8F]/10 flex items-center justify-center text-[#2F2F8F]">
                  <MessageSquareQuote className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Demo Testimonial Notice per requirements */}
        <div className="text-center text-xs text-gray-600 bg-white/70 py-3 px-4 rounded-xl border border-gray-200 max-w-xl mx-auto flex items-center justify-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#2F2F8F]" />
          <span>
            <strong>Demo Testimonial:</strong> আপনার আসল কাস্টমার রিভিউ ও ভিডিও ফিডব্যাক এখানে স্বয়ংক্রিয়ভাবে প্রতিস্থাপিত হবে।
          </span>
        </div>

      </div>
    </section>
  );
};
