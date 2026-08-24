import React from 'react';
import { Phone, MessageCircle, Utensils } from 'lucide-react';
import { BRAND_INFO } from '../data/cateringData';

interface MobileStickyBarProps {
  onBookClick: () => void;
}

export const MobileStickyBar: React.FC<MobileStickyBarProps> = ({ onBookClick }) => {
  return (
    <div
      id="mobile-sticky-bottom-bar"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#1E1E62]/95 backdrop-blur-md border-t border-[#E8B735]/40 px-3 py-2 shadow-2xl safe-area-inset-bottom"
    >
      <div className="grid grid-cols-3 gap-2 items-center">
        {/* Call CTA */}
        <a
          id="sticky-mobile-call-btn"
          href={`tel:${BRAND_INFO.phone}`}
          className="flex flex-col items-center justify-center py-1.5 px-2 rounded-xl bg-white/10 text-white hover:bg-white/20 active:scale-95 transition-all text-center min-h-[44px]"
        >
          <Phone className="w-4 h-4 text-[#E8B735] mb-0.5" />
          <span className="text-[11px] font-bold tracking-tight">Call</span>
        </a>

        {/* WhatsApp CTA */}
        <a
          id="sticky-mobile-whatsapp-btn"
          href={`https://wa.me/${BRAND_INFO.whatsappRaw}?text=${encodeURIComponent('নমস্কার! আমি ক্যাটারিং বুকিং ও মেনু সম্পর্কে জানতে চাই।')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-1.5 px-2 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 active:scale-95 transition-all text-center min-h-[44px] shadow-sm"
        >
          <MessageCircle className="w-4 h-4 text-emerald-100 mb-0.5" />
          <span className="text-[11px] font-bold tracking-tight">WhatsApp</span>
        </a>

        {/* Book Catering CTA */}
        <button
          id="sticky-mobile-book-btn"
          onClick={onBookClick}
          className="flex flex-col items-center justify-center py-1.5 px-2 rounded-xl bg-gradient-to-r from-[#E8B735] to-[#D4AF37] text-[#1E1E62] font-bold active:scale-95 transition-all text-center min-h-[44px] shadow-md cursor-pointer"
        >
          <Utensils className="w-4 h-4 text-[#1E1E62] mb-0.5" />
          <span className="text-[11px] font-black tracking-tight">বুক করুন</span>
        </button>
      </div>
    </div>
  );
};
