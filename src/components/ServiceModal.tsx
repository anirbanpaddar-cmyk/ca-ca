import React from 'react';
import { X, CheckCircle, Utensils, MessageCircle } from 'lucide-react';
import { ServiceItem } from '../types';
import { BRAND_INFO } from '../data/cateringData';

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onSelectForBooking: (serviceTitle: string) => void;
}

export const ServiceModal: React.FC<ServiceModalProps> = ({ service, onClose, onSelectForBooking }) => {
  if (!service) return null;

  return (
    <div
      id="service-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        id="service-modal-content"
        className="relative bg-white rounded-2xl max-w-xl w-full overflow-hidden shadow-2xl border border-[#E8B735]/40 animate-scale-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Image */}
        <div className="relative h-48 sm:h-56">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          
          <button
            id="close-service-modal-btn"
            onClick={onClose}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 text-white hover:bg-black/80 flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-3 left-4 right-4 text-white">
            <span className="text-xs font-semibold text-[#E8B735] uppercase tracking-wider">
              {service.title}
            </span>
            <h3 className="text-xl sm:text-2xl font-bold">{service.bengaliTitle}</h3>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-4 max-h-[65vh] overflow-y-auto">
          <p className="text-sm text-gray-700 leading-relaxed font-medium">
            {service.description}
          </p>

          <div className="bg-[#FAF8F3] p-4 rounded-xl border border-gray-200">
            <h4 className="text-xs font-bold text-[#2F2F8F] uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
              <Utensils className="w-4 h-4 text-[#E8B735]" />
              <span>প্যাকেজে অন্তর্ভুক্ত সেবাসমূহ (What is Included):</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {service.includes.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-gray-800">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-3 bg-blue-50/60 rounded-lg text-xs text-blue-900 leading-relaxed">
            💡 <em>আপনার পছন্দ অনুযায়ী খাবারের পদ এবং অতিথির সংখ্যা পরিবর্তনের পূর্ণ নমনীয়তা রয়েছে।</em>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
            <button
              id="modal-book-now-btn"
              onClick={() => {
                onSelectForBooking(service.title);
                onClose();
              }}
              className="flex-1 bg-[#2F2F8F] hover:bg-[#232373] text-white font-bold text-sm py-3 px-4 rounded-xl flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
            >
              <Utensils className="w-4 h-4 text-[#E8B735]" />
              <span>এই সার্ভিসের জন্য Enquiry করুন</span>
            </button>

            <a
              id="modal-whatsapp-btn"
              href={`https://wa.me/${BRAND_INFO.whatsappRaw}?text=${encodeURIComponent(`নমস্কার! আমি ${service.bengaliTitle} (${service.title}) সম্পর্কে বিস্তারিত জানতে চাই।`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
