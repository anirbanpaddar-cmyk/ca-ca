import React from 'react';
import { Utensils, MessageCircle, Sparkles, ChevronRight, Phone } from 'lucide-react';
import { BRAND_INFO } from '../data/cateringData';

interface FinalCtaProps {
  onBookClick: () => void;
}

export const FinalCta: React.FC<FinalCtaProps> = ({ onBookClick }) => {
  return (
    <section className="relative py-20 sm:py-28 bg-[#181738] text-white overflow-hidden">
      {/* Background radial and food texture overlay */}
      <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#E8B735_1px,transparent_1px)] [background-size:20px_20px]" />
      <div className="absolute -top-20 -right-20 w-96 h-96 bg-[#6C44CC]/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-[#E8B735]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
        
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-[#E8B735]/40 text-[#E8B735] text-xs sm:text-sm font-semibold tracking-wide backdrop-blur-sm">
          <Sparkles className="w-4 h-4 text-[#E8B735]" />
          <span>আপনার শুভদিনের বিশ্বস্ত সহযোগী</span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight tracking-tight text-white max-w-3xl mx-auto">
          আপনার অনুষ্ঠানের Menu আমরা সামলাব,{' '}
          <span className="text-[#E8B735]">আপনি আনন্দ করুন।</span>
        </h2>

        <p className="text-base sm:text-lg md:text-xl text-white/90 font-normal leading-relaxed max-w-2xl mx-auto">
          আপনার অনুষ্ঠান, আপনার পছন্দ এবং আপনার অতিথিদের জন্য একটি সুন্দর food experience তৈরি করি।
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <button
            id="final-cta-book-btn"
            onClick={onBookClick}
            className="flex items-center justify-center gap-2.5 bg-gradient-to-r from-[#E8B735] to-[#D4AF37] hover:from-[#F3C445] hover:to-[#E5BD44] text-[#181738] font-bold text-base px-8 py-4 rounded-xl shadow-2xl hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
          >
            <Utensils className="w-5 h-5" />
            <span>আজই Catering Enquiry করুন</span>
            <ChevronRight className="w-4 h-4" />
          </button>

          <a
            id="final-cta-whatsapp-btn"
            href={`https://wa.me/${BRAND_INFO.whatsappRaw}?text=${encodeURIComponent('নমস্কার! আমি অনুষ্ঠানের ক্যাটারিং নিয়ে কথা বলতে চাই।')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base px-8 py-4 rounded-xl shadow-xl transition-all duration-200"
          >
            <MessageCircle className="w-5 h-5 text-emerald-100" />
            <span>WhatsApp করুন</span>
          </a>
        </div>

        <div className="pt-6 flex items-center justify-center gap-2 text-xs sm:text-sm text-white/70">
          <Phone className="w-4 h-4 text-[#E8B735]" />
          <span>সরাসরি ফোনে কথা বলতে কল করুন: <strong className="text-white">{BRAND_INFO.phone}</strong></span>
        </div>

      </div>
    </section>
  );
};
