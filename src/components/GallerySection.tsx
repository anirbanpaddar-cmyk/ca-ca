import React, { useState } from 'react';
import { Camera, Sparkles, ZoomIn, MapPin, Users } from 'lucide-react';
import { GALLERY_DATA } from '../data/cateringData';
import { GalleryItem } from '../types';
import { ImageLightboxModal } from './ImageLightboxModal';

export const GallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const categories = [
    { labelBn: 'সকল মুহূর্ত (All)', value: 'All' },
    { labelBn: 'বিয়ে (Wedding)', value: 'Wedding' },
    { labelBn: 'অন্নপ্রাশন (Rice Ceremony)', value: 'Rice Ceremony' },
    { labelBn: 'জন্মদিন (Birthday)', value: 'Birthday' },
    { labelBn: 'কিটি পার্টি (Kitty Party)', value: 'Kitty Party' },
    { labelBn: 'কর্পোরেট (Corporate)', value: 'Corporate' },
    { labelBn: 'পূজা (Puja)', value: 'Puja' },
  ];

  const filteredGallery = GALLERY_DATA.filter(
    (item) => activeCategory === 'All' || item.category === activeCategory
  );

  return (
    <section id="gallery" className="py-16 sm:py-24 bg-[#FAF8F3] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#2F2F8F]/10 text-[#2F2F8F] text-xs font-bold tracking-wider uppercase">
            <Camera className="w-3.5 h-3.5 text-[#C89B1A]" />
            <span>স্মৃতির অ্যালবাম</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#2F2F8F]">
            আমাদের কাজের কিছু মুহূর্ত
          </h2>
          <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
            বিভিন্ন শুভানুষ্ঠানে আমাদের প্রস্তুতকৃত সুস্বাদু খাদ্যসম্ভার, নান্দনিক বুফে ডেকোরেশন ও অতিথিদের তৃপ্তিময় মুহূর্তের এক ঝলক।
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-thin">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.value;
            return (
              <button
                key={cat.value}
                id={`gallery-filter-${cat.value.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => setActiveCategory(cat.value)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#2F2F8F] text-[#E8B735] shadow-md border border-[#E8B735]/40'
                    : 'bg-white text-gray-700 hover:bg-gray-100 hover:text-[#2F2F8F] border border-gray-200'
                }`}
              >
                {cat.labelBn}
              </button>
            );
          })}
        </div>

        {/* Masonry / Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredGallery.map((item, idx) => (
            <div
              key={item.id}
              id={`gallery-card-${idx + 1}`}
              onClick={() => setSelectedImage(item)}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl border border-gray-200 hover:border-[#E8B735] transition-all duration-300 cursor-pointer flex flex-col"
            >
              <div className="relative h-60 overflow-hidden bg-gray-900">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                  loading="lazy"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                
                {/* Category badge */}
                <span className="absolute top-3 left-3 bg-[#E8B735] text-[#2F2F8F] font-bold text-[10px] px-2.5 py-0.5 rounded-full shadow">
                  {item.category}
                </span>

                {/* Zoom Icon indicator */}
                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/40 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-4 h-4 text-[#E8B735]" />
                </div>

                {/* Caption Details */}
                <div className="absolute bottom-3 left-3 right-3 text-white space-y-1">
                  <h3 className="text-sm font-bold leading-snug drop-shadow line-clamp-2">
                    {item.bengaliTitle}
                  </h3>
                  <p className="text-[11px] text-gray-300 truncate">{item.title}</p>
                  
                  {(item.guestCount || item.location) && (
                    <div className="flex items-center gap-2 pt-1 text-[10px] text-white/80">
                      {item.guestCount && (
                        <span className="flex items-center gap-1">
                          <Users className="w-2.5 h-2.5 text-[#E8B735]" />
                          <span>{item.guestCount}</span>
                        </span>
                      )}
                      {item.location && (
                        <span className="flex items-center gap-1 truncate">
                          <MapPin className="w-2.5 h-2.5 text-red-400" />
                          <span className="truncate">{item.location}</span>
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Demo Notice */}
        <div className="mt-8 text-center text-xs text-gray-600 bg-white/60 py-2.5 px-4 rounded-xl border border-gray-200 max-w-xl mx-auto">
          📷 <em>কাজের স্থিরচিত্রগুলি প্রতীকী ডেমো হিসেবে ব্যবহৃত। আমাদের সাম্প্রতিক ইভেন্টের আরও ছবি দেখতে WhatsApp-এ যোগাযোগ করুন।</em>
        </div>

      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <ImageLightboxModal
          item={selectedImage}
          onClose={() => setSelectedImage(null)}
        />
      )}
    </section>
  );
};
