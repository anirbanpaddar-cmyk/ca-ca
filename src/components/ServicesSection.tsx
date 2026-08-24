import React, { useState } from 'react';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import { SERVICES_DATA } from '../data/cateringData';
import { ServiceItem } from '../types';
import { ServiceModal } from './ServiceModal';

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  return (
    <section id="services" className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#2F2F8F]/10 text-[#2F2F8F] text-xs font-bold tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#C89B1A]" />
            <span>আমাদের ক্যাটারিং সেবাসমূহ</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#2F2F8F] tracking-tight">
            আমাদের Catering Services
          </h2>
          <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
            পারিবারিক আনন্দ-উৎসব থেকে বৃহৎ শুভানুষ্ঠান—প্রতিটি আয়োজনের জন্য আমাদের রয়েছে বৈচিত্র্যময় মেনু, দক্ষ বাবুর্চি ও রাজকীয় পরিবেশন দল।
          </p>
        </div>

        {/* 6 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {SERVICES_DATA.map((service, index) => (
            <div
              key={service.id}
              id={`service-card-${index + 1}`}
              className="group bg-[#FAF8F3] rounded-2xl overflow-hidden border border-gray-200/80 hover:border-[#E8B735] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              {/* Card Image */}
              <div className="relative h-52 sm:h-56 overflow-hidden bg-gray-900">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                {/* Badge if present */}
                {service.featuredBadge && (
                  <span className="absolute top-3 left-3 bg-[#E8B735] text-[#2F2F8F] font-bold text-[11px] px-2.5 py-0.5 rounded-full shadow">
                    {service.featuredBadge}
                  </span>
                )}

                <div className="absolute bottom-3 left-4 right-4">
                  <span className="text-[11px] font-semibold text-[#E8B735] uppercase tracking-wider">
                    {service.title}
                  </span>
                  <h3 className="text-lg font-bold text-white leading-snug">
                    {service.bengaliTitle}
                  </h3>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="space-y-1.5 pt-1">
                    <p className="text-[11px] font-bold text-[#2F2F8F] uppercase tracking-wider">
                      অন্তর্ভুক্ত প্রধান সেবাসমূহ:
                    </p>
                    <ul className="grid grid-cols-1 gap-1 text-xs text-gray-800">
                      {service.includes.slice(0, 4).map((inc, i) => (
                        <li key={i} className="flex items-center gap-1.5">
                          <Check className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                          <span className="line-clamp-1">{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="pt-2 flex items-center justify-between gap-2 border-t border-gray-200">
                  <button
                    id={`service-details-btn-${index + 1}`}
                    onClick={() => setSelectedService(service)}
                    className="text-xs font-semibold text-[#6C44CC] hover:text-[#2F2F8F] underline cursor-pointer"
                  >
                    বিস্তারিত দেখুন
                  </button>

                  <button
                    id={`service-cta-btn-${index + 1}`}
                    onClick={() => onSelectService(service.title)}
                    className="inline-flex items-center gap-1.5 bg-[#2F2F8F] hover:bg-[#202068] text-white text-xs font-bold px-3.5 py-2 rounded-lg shadow-sm group-hover:bg-[#E8B735] group-hover:text-[#2F2F8F] transition-all cursor-pointer"
                  >
                    <span>{service.ctaText}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Service Details Modal */}
      {selectedService && (
        <ServiceModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
          onSelectForBooking={onSelectService}
        />
      )}
    </section>
  );
};
