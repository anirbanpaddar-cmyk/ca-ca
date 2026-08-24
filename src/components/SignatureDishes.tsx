import React from 'react';
import { Sparkles, Utensils, Star, Heart } from 'lucide-react';
import { SIGNATURE_DISHES } from '../data/cateringData';
import { MenuItem } from '../types';

interface SignatureDishesProps {
  onDishSelect?: (dish: MenuItem) => void;
}

export const SignatureDishes: React.FC<SignatureDishesProps> = ({ onDishSelect }) => {
  return (
    <div className="mb-16">
      <div className="text-center max-w-2xl mx-auto space-y-2 mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8B735]/20 text-[#8E6A00] text-xs font-bold uppercase tracking-wider">
          <Star className="w-3.5 h-3.5 fill-[#E8B735] text-[#C89B1A]" />
          <span>আমাদের ঐতিহ্যবাহী সিগনেচার স্পেশাল</span>
        </div>
        <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#2F2F8F]">
          সিগনেচার বাঙালি পদের সম্ভার
        </h3>
        <p className="text-xs sm:text-sm text-gray-700">
          বিয়ে ও অন্নপ্রাশনে অতিথিদের মন জয় করতে আমাদের শেফদের বিশেষ রন্ধনশৈলী।
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {SIGNATURE_DISHES.map((dish, index) => (
          <div
            key={dish.id}
            id={`sig-dish-card-${index + 1}`}
            className="group bg-white rounded-2xl overflow-hidden border border-[#E8B735]/40 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            {/* Image Box */}
            <div className="relative h-44 overflow-hidden bg-gray-900">
              <img
                src={dish.image}
                alt={dish.bengaliName}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              
              {/* Veg / Non-Veg Indicator */}
              <div className="absolute top-2.5 right-2.5 bg-white/95 px-2 py-0.5 rounded-md flex items-center gap-1 text-[10px] font-bold shadow">
                <span className={`w-2 h-2 rounded-full ${dish.isVegetarian ? 'bg-emerald-600' : 'bg-red-600'}`} />
                <span className={dish.isVegetarian ? 'text-emerald-800' : 'text-red-800'}>
                  {dish.isVegetarian ? 'Veg' : 'Non-Veg'}
                </span>
              </div>

              {/* Signature Badge */}
              <span className="absolute top-2.5 left-2.5 bg-[#E8B735] text-[#2F2F8F] font-bold text-[10px] px-2 py-0.5 rounded-full flex items-center gap-1 shadow">
                <Sparkles className="w-2.5 h-2.5 text-[#2F2F8F]" />
                <span>Signature</span>
              </span>

              <div className="absolute bottom-2 left-3 right-3 text-white">
                <h4 className="text-base font-bold leading-tight drop-shadow-sm">{dish.bengaliName}</h4>
                <p className="text-[11px] text-[#FDF0CD] font-medium opacity-90">{dish.englishName}</p>
              </div>
            </div>

            {/* Description */}
            <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
              <p className="text-xs text-gray-700 leading-relaxed">
                {dish.description}
              </p>

              {dish.tags && (
                <div className="flex flex-wrap gap-1 pt-1">
                  {dish.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[10px] px-2 py-0.5 rounded bg-[#FAF8F3] text-[#2F2F8F] font-semibold border border-gray-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="pt-2 flex items-center justify-between border-t border-gray-100">
                <span className="text-[11px] font-semibold text-gray-700">
                  {dish.priceNote || 'Price on Request'}
                </span>
                {onDishSelect && (
                  <button
                    onClick={() => onDishSelect(dish)}
                    className="text-xs font-bold text-[#2F2F8F] hover:text-[#E8B735] flex items-center gap-1 cursor-pointer"
                  >
                    <span>মেনুতে যোগ করুন</span>
                    <Utensils className="w-3 h-3" />
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
