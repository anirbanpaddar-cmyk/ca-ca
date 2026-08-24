import React from 'react';
import { Utensils, MessageCircle, ChevronRight, Sparkles, ChefHat, CheckCircle2, HeartHandshake, ShieldCheck } from 'lucide-react';
import { BRAND_INFO } from '../data/cateringData';
import { ShaderBackground } from '@/components/ui/kdkdkzakdzjkfdadza';

interface HeroProps {
  onBookClick: () => void;
  onMenuClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onBookClick, onMenuClick }) => {
  return (
    <section
      id="home"
      className="relative pt-24 pb-14 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24 bg-gradient-to-b from-[#2F2F8F] via-[#262473] to-[#1D1B59] text-white overflow-hidden"
    >
      {/* Dynamic WebGL Shader Background */}
      <div className="absolute inset-0 opacity-25 mix-blend-screen pointer-events-none">
        <ShaderBackground className="w-full h-full" />
      </div>

      {/* Decorative luxury background pattern and light effects */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#E8B735_1px,transparent_1px)] [background-size:24px_24px]" />
      <div className="absolute top-10 right-10 w-96 h-96 bg-[#6C44CC]/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-10 left-10 w-80 h-80 bg-[#E8B735]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Small Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-[#E8B735]/40 text-[#E8B735] text-xs sm:text-sm font-semibold tracking-wide backdrop-blur-sm shadow-sm">
              <Sparkles className="w-4 h-4 text-[#E8B735] animate-pulse" />
              <span>Premium Catering & Event Service</span>
              <span className="hidden sm:inline text-white/50">•</span>
              <span className="hidden sm:inline text-white/90">Kolkata & Bengal</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-white">
              আপনার অনুষ্ঠানের স্বাদ হোক{' '}
              <span className="text-[#E8B735] relative inline-block">
                স্মরণীয়
                <svg
                  className="absolute -bottom-2 left-0 w-full h-2 text-[#E8B735]/70"
                  viewBox="0 0 100 20"
                  preserveAspectRatio="none"
                >
                  <path d="M0 15 Q 50 0 100 15" stroke="currentColor" strokeWidth="4" fill="none" />
                </svg>
              </span>
            </h1>

            {/* Supporting Headline */}
            <p className="text-base sm:text-lg md:text-xl text-white/90 font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0">
              বিয়ে, জন্মদিন, অন্নপ্রাশন, Kitty Party থেকে Corporate Event—আপনার অনুষ্ঠানের জন্য সুস্বাদু খাবার, সুন্দর presentation এবং professional catering service।
            </p>

            {/* CTAs Group */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-2">
              {/* Primary CTA */}
              <button
                id="hero-primary-book-cta"
                onClick={onBookClick}
                className="w-full sm:w-auto flex items-center justify-center gap-2.5 bg-gradient-to-r from-[#E8B735] to-[#D4AF37] hover:from-[#F3C445] hover:to-[#E5BD44] text-[#1D1B59] font-bold text-base px-6 sm:px-8 py-3.5 rounded-xl shadow-xl hover:shadow-2xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
              >
                <Utensils className="w-5 h-5" />
                <span>Catering বুক করুন</span>
                <ChevronRight className="w-4 h-4" />
              </button>

              {/* Secondary CTA */}
              <button
                id="hero-secondary-menu-cta"
                onClick={onMenuClick}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold text-base px-6 py-3.5 rounded-xl backdrop-blur-sm transition-all duration-200 cursor-pointer"
              >
                <span>আমাদের Menu দেখুন</span>
              </button>

              {/* Third Optional CTA - WhatsApp */}
              <a
                id="hero-whatsapp-cta"
                href={`https://wa.me/${BRAND_INFO.whatsappRaw}?text=${encodeURIComponent('নমস্কার! আমি আমার অনুষ্ঠানের জন্য ক্যাটারিং বুকিং ও মেনু নিয়ে আলোচনা করতে চাই।')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-emerald-600/90 hover:bg-emerald-600 text-white font-semibold text-base px-5 py-3.5 rounded-xl shadow-md transition-all duration-200"
              >
                <MessageCircle className="w-5 h-5 text-emerald-100" />
                <span>WhatsApp করুন</span>
              </a>
            </div>

            {/* Micro Guarantees */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs sm:text-sm text-white/80">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#E8B735]" />
                <span>বিনা খরচে মেনু কনসালটেশন</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#E8B735]" />
                <span>খাঁটি বাঙালি স্বাদ ও হাইজিন গ্যারান্টি</span>
              </div>
            </div>

          </div>

          {/* Right Hero Visual Column with floating badges */}
          <div className="lg:col-span-5 relative mt-4 lg:mt-0">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Visual Frame */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-2 border-[#E8B735]/40 bg-[#1A184D]">
                <img
                  src="https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1000&q=85"
                  alt="Bengali Wedding and Event Catering Royal Buffet Presentation"
                  className="w-full h-80 sm:h-96 md:h-[420px] object-cover object-center transform hover:scale-105 transition-transform duration-700"
                  loading="eager"
                />
                
                {/* Visual Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#15133C]/90 via-transparent to-transparent" />
                
                <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-xl bg-black/50 backdrop-blur-md border border-white/15">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-[#E8B735] font-semibold">Special Bengali Royal Buffet</p>
                      <p className="text-sm font-bold text-white">স্বাদে ঐতিহ্য, পরিবেশনে আভিজাত্য</p>
                    </div>
                    <span className="px-2.5 py-1 bg-[#E8B735] text-[#2F2F8F] font-bold text-xs rounded-md">
                      Verified
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating Card 1: 100% Fresh Preparation */}
              <div className="absolute -top-4 -left-4 sm:-left-6 bg-white text-[#222222] p-3 rounded-xl shadow-xl border border-[#E8B735]/30 flex items-center gap-2.5 animate-bounce-slow">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-700">
                  <ChefHat className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#2F2F8F]">100% Fresh Preparation</p>
                  <p className="text-[10px] text-gray-700">টাটকা উপকরণে রান্না</p>
                </div>
              </div>

              {/* Floating Card 2: Bengali Taste */}
              <div className="absolute top-1/3 -right-4 sm:-right-6 bg-white text-[#222222] p-3 rounded-xl shadow-xl border border-[#E8B735]/30 flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center text-amber-700">
                  <Sparkles className="w-5 h-5 text-[#E8B735]" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#2F2F8F]">Bengali Taste</p>
                  <p className="text-[10px] text-gray-700">খাঁটি ঐতিহ্যবাহী স্বাদ</p>
                </div>
              </div>

              {/* Floating Card 3: Event Catering */}
              <div className="hidden sm:flex absolute -bottom-5 -left-4 bg-[#1E1E62] text-white p-3 rounded-xl shadow-2xl border border-white/20 items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#E8B735] flex items-center justify-center text-[#2F2F8F]">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#E8B735]">Event Catering</p>
                  <p className="text-[10px] text-white/80">বিয়ে ও সব ধরনের অনুষ্ঠান</p>
                </div>
              </div>

              {/* Floating Card 4: Professional Service */}
              <div className="hidden sm:flex absolute -bottom-5 -right-4 bg-white text-[#222222] p-3 rounded-xl shadow-2xl border border-gray-200 items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-[#2F2F8F]">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#2F2F8F]">Professional Service</p>
                  <p className="text-[10px] text-gray-700">অভিজ্ঞ পরিবেশক টিম</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
