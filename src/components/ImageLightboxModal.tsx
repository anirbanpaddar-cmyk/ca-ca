import React from 'react';
import { X, MapPin, Users, Tag } from 'lucide-react';
import { GalleryItem } from '../types';

interface ImageLightboxModalProps {
  item: GalleryItem | null;
  onClose: () => void;
}

export const ImageLightboxModal: React.FC<ImageLightboxModalProps> = ({ item, onClose }) => {
  if (!item) return null;

  return (
    <div
      id="gallery-lightbox-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl w-full bg-[#1A184D] rounded-2xl overflow-hidden shadow-2xl border border-[#E8B735]/40 animate-scale-up"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/60 text-white hover:bg-black/90 flex items-center justify-center transition-colors cursor-pointer"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="relative max-h-[70vh] overflow-hidden bg-black flex items-center justify-center">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-contain max-h-[70vh]"
          />
        </div>

        <div className="p-6 text-white space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-0.5 rounded-full bg-[#E8B735] text-[#2F2F8F] text-xs font-bold">
              {item.category}
            </span>
            {item.guestCount && (
              <span className="flex items-center gap-1 text-xs text-white/80 bg-white/10 px-2.5 py-0.5 rounded-full">
                <Users className="w-3 h-3 text-[#E8B735]" />
                <span>{item.guestCount}</span>
              </span>
            )}
            {item.location && (
              <span className="flex items-center gap-1 text-xs text-white/80 bg-white/10 px-2.5 py-0.5 rounded-full">
                <MapPin className="w-3 h-3 text-red-400" />
                <span>{item.location}</span>
              </span>
            )}
          </div>

          <h3 className="text-lg sm:text-xl font-bold">{item.bengaliTitle}</h3>
          <p className="text-xs text-gray-300">{item.title}</p>
        </div>
      </div>
    </div>
  );
};
