import React from 'react';
import { ChefHat, Sparkles, Shield, HeartHandshake, ArrowRight, CheckCircle2 } from 'lucide-react';
import { ABOUT_HIGHLIGHTS, BRAND_INFO } from '../data/cateringData';

interface AboutSectionProps {
  onLearnMoreClick: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onLearnMoreClick }) => {
  return (
    <section id="about" className="py-16 sm:py-24 bg-[#FAF8F3] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          
          {/* Left Column: Premium Visual & Story Badges */}
          <div className="lg:col-span-5 relative order-2 lg:order-1">
            <div className="relative">
              {/* Decorative Frame */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-[#2F2F8F]/20 to-[#E8B735]/20 rounded-3xl transform -rotate-1 filter blur-sm" />
              
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white">
                <img
                  src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80"
                  alt="Authentic Bengali Catering Kitchen & Food Preparation"
                  className="w-full h-80 sm:h-96 object-cover object-center"
                  loading="lazy"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-white/95 backdrop-blur-md shadow-lg border border-[#E8B735]/40">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-[#2F2F8F] text-[#E8B735] flex items-center justify-center font-bold text-lg">
                      ১৫+
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#6C44CC] uppercase tracking-wider">অভিজ্ঞতার পরম্পরা</p>
                      <p className="text-sm font-bold text-[#222222]">১২০০+ সফল অনুষ্ঠান ও হাজারো তৃপ্ত অতিথি</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative mini badge */}
              <div className="hidden sm:flex absolute -top-5 -right-5 bg-[#2F2F8F] text-white p-3 rounded-xl shadow-lg border border-[#E8B735]/40 items-center gap-2">
                <ChefHat className="w-5 h-5 text-[#E8B735]" />
                <span className="text-xs font-bold">মাস্টার শেফ ও অভিজ্ঞ কারিগর</span>
              </div>
            </div>
          </div>

          {/* Right Column: Bengali Storytelling & Mini Highlights */}
          <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
            
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#2F2F8F]/10 text-[#2F2F8F] text-xs font-bold tracking-wide">
                <span>আমাদের পরিচিতি</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#2F2F8F] leading-tight">
                আপনার অনুষ্ঠানের জন্য আমরা কেন?
              </h2>
              <p className="text-base sm:text-lg text-[#6C44CC] font-semibold leading-snug">
                খাবার শুধু খাবার নয়—এটি আপনার অনুষ্ঠানের অভিজ্ঞতার একটি গুরুত্বপূর্ণ অংশ।
              </p>
            </div>

            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
              একটি স্মরণীয় অনুষ্ঠানের প্রাণ হলো তার অতিথিদের আতিথেয়তা ও খাবারের তৃপ্তি। <strong className="text-[#2F2F8F]">{BRAND_INFO.nameBn}</strong>-এ আমরা বিশ্বাস করি, ঐতিহ্যের স্বাদ ও আধুনিক পরিচ্ছন্নতার মেলবন্ধনেই লুকিয়ে থাকে নিখুঁত ক্যাটারিংয়ের সার্থকতা।
            </p>

            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
              প্রতিটি অনুষ্ঠানের জন্য আমাদের টিম ব্যক্তিগতভাবে মেনু পরিকল্পনা করে। অতিথির সংখ্যা, পছন্দের মেনু এবং বাজেট অনুযায়ী আমরা নিশ্চিত করি প্রতিদিনের তাজা উপাদান, খাঁটি মশলা, স্বাস্থ্যকর রন্ধনশৈলী এবং রাজকীয় পরিবেশন।
            </p>

            {/* 4 Mini Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              {ABOUT_HIGHLIGHTS.map((item, idx) => (
                <div
                  key={idx}
                  id={`about-highlight-${idx + 1}`}
                  className="bg-white p-3.5 rounded-xl border border-gray-200/80 shadow-sm hover:border-[#E8B735]/60 hover:shadow-md transition-all duration-200"
                >
                  <div className="flex items-start gap-2.5">
                    <div className="mt-0.5 w-6 h-6 rounded-full bg-[#E8B735]/20 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-4 h-4 text-[#C89B1A]" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#2F2F8F]">{item.titleBn}</h3>
                      <p className="text-xs font-medium text-gray-800">{item.subtitleBn}</p>
                      <p className="text-[11px] text-gray-700 mt-0.5">{item.descBn}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="pt-3">
              <button
                id="about-services-cta-btn"
                onClick={onLearnMoreClick}
                className="inline-flex items-center gap-2 bg-[#2F2F8F] hover:bg-[#252577] text-white font-bold text-sm px-6 py-3 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 active:scale-95 cursor-pointer"
              >
                <span>আমাদের Service সম্পর্কে জানুন</span>
                <ArrowRight className="w-4 h-4 text-[#E8B735]" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
