import React, { useState } from 'react';
import { BookOpen, CheckCircle, ChevronDown, ChevronUp, ArrowRight, ShieldCheck, Utensils, MessageCircle } from 'lucide-react';
import { CASE_STUDIES, BRAND_INFO } from '../data/cateringData';
import { CaseStudy } from '../types';

interface CaseStudiesSectionProps {
  onEnquireForEvent: (eventType: string) => void;
}

export const CaseStudiesSection: React.FC<CaseStudiesSectionProps> = ({ onEnquireForEvent }) => {
  const [expandedId, setExpandedId] = useState<string>(CASE_STUDIES[0].id);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? '' : id);
  };

  return (
    <section id="cases" className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#2F2F8F]/10 text-[#2F2F8F] text-xs font-bold tracking-wider uppercase">
            <BookOpen className="w-3.5 h-3.5 text-[#C89B1A]" />
            <span>ইভেন্ট কেস স্টাডি</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#2F2F8F]">
            আমাদের কাজের বাস্তব পরিকল্পনা ও রূপায়ণ
          </h2>
          <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
            একটি বড় অনুষ্ঠানের পরিকল্পনা থেকে শুরু করে শেষ মিষ্টি ও পরিবেশন পর্যন্ত—আমরা কীভাবে নিখুঁতভাবে প্রতিটি চ্যালেঞ্জ সামলে থাকি।
          </p>
        </div>

        {/* 4 Case Studies Grid / Accordion Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {CASE_STUDIES.map((cs, idx) => {
            const isExpanded = expandedId === cs.id;
            return (
              <div
                key={cs.id}
                id={`case-study-card-${idx + 1}`}
                className="bg-[#FAF8F3] rounded-2xl border border-gray-200 hover:border-[#E8B735] shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col justify-between"
              >
                {/* Header Image + Title Bar */}
                <div className="relative h-48 sm:h-52 bg-gray-900">
                  <img
                    src={cs.image}
                    alt={cs.bengaliTitle}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                  
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#E8B735] text-[#2F2F8F] font-bold text-xs">
                      {cs.eventType}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-black/60 text-white font-semibold text-xs backdrop-blur-sm">
                      {cs.guestCount}
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-4 right-4 text-white">
                    <span className="text-[11px] text-[#E8B735] uppercase font-semibold">
                      Case Study 0{idx + 1}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold leading-tight drop-shadow">
                      {cs.bengaliTitle}
                    </h3>
                  </div>
                </div>

                {/* Structured Breakdown: Problem -> Planning -> Menu -> Execution -> Delivery -> Result */}
                <div className="p-5 space-y-3.5 flex-1 flex flex-col justify-between">
                  
                  <div className="space-y-2.5 text-xs text-gray-800">
                    <div className="bg-white p-3 rounded-xl border border-gray-200">
                      <span className="font-bold text-red-700 block mb-0.5 uppercase tracking-wide text-[11px]">
                        ১. সমস্যা ও চ্যালেঞ্জ (Problem):
                      </span>
                      <p className="text-gray-700">{cs.problem}</p>
                    </div>

                    <div className="bg-white p-3 rounded-xl border border-gray-200">
                      <span className="font-bold text-[#2F2F8F] block mb-0.5 uppercase tracking-wide text-[11px]">
                        ২. পরিকল্পনা ও প্রস্তুতি (Planning):
                      </span>
                      <p className="text-gray-700">{cs.planning}</p>
                    </div>

                    {isExpanded && (
                      <div className="space-y-2.5 pt-1 animate-fade-in">
                        <div className="bg-white p-3 rounded-xl border border-gray-200">
                          <span className="font-bold text-[#6C44CC] block mb-0.5 uppercase tracking-wide text-[11px]">
                            ৩. মেনু নির্বাচন (Menu Scope):
                          </span>
                          <p className="text-gray-700">{cs.menu}</p>
                        </div>

                        <div className="bg-white p-3 rounded-xl border border-gray-200">
                          <span className="font-bold text-[#2F2F8F] block mb-0.5 uppercase tracking-wide text-[11px]">
                            ৪. রন্ধন ও পরিবেশন (Execution):
                          </span>
                          <p className="text-gray-700">{cs.execution}</p>
                        </div>

                        <div className="bg-white p-3 rounded-xl border border-gray-200">
                          <span className="font-bold text-emerald-800 block mb-0.5 uppercase tracking-wide text-[11px]">
                            ৫. নির্দিষ্ট সময়ে সরবরাহ (Delivery):
                          </span>
                          <p className="text-gray-700">{cs.delivery}</p>
                        </div>
                      </div>
                    )}

                    {/* Result Bar */}
                    <div className="bg-emerald-50 p-2.5 rounded-xl border border-emerald-200 flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-emerald-900 font-semibold">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                        <span className="text-[11px]">{cs.result}</span>
                      </div>
                    </div>
                  </div>

                  {/* Card Bottom CTA & Expand Toggle */}
                  <div className="pt-2 flex items-center justify-between border-t border-gray-200">
                    <button
                      onClick={() => toggleExpand(cs.id)}
                      className="text-xs font-bold text-[#6C44CC] hover:text-[#2F2F8F] flex items-center gap-1 cursor-pointer"
                    >
                      <span>{isExpanded ? 'সংক্ষিপ্ত করুন' : 'সম্পূর্ণ কেস স্টাডি দেখুন'}</span>
                      {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5 text-[#E8B735]" />}
                    </button>

                    <button
                      onClick={() => onEnquireForEvent(cs.eventType)}
                      className="inline-flex items-center gap-1 bg-[#2F2F8F] hover:bg-[#202068] text-white text-xs font-bold px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                    >
                      <span>এই প্যাকেজে Enquiry</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
