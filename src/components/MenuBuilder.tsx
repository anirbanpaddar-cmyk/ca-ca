import React, { useState } from 'react';
import { Sparkles, Check, Trash2, ArrowRight, Utensils, MessageCircle, RefreshCw, Layers } from 'lucide-react';
import { EventType, MenuItem } from '../types';
import { ALL_MENU_ITEMS, BRAND_INFO } from '../data/cateringData';

interface MenuBuilderProps {
  selectedDishes: string[];
  onRemoveDish: (dishName: string) => void;
  onAddDish: (dishName: string) => void;
  onClearDishes: () => void;
  onProceedToEnquiry: (builderData: {
    eventType: EventType;
    guestCount: string;
    foodPreference: string;
    serviceType: string;
    dishes: string[];
  }) => void;
}

export const MenuBuilder: React.FC<MenuBuilderProps> = ({
  selectedDishes,
  onRemoveDish,
  onAddDish,
  onClearDishes,
  onProceedToEnquiry,
}) => {
  const [eventType, setEventType] = useState<EventType>('Wedding');
  const [guestCount, setGuestCount] = useState<string>('100–250');
  const [foodPreference, setFoodPreference] = useState<string>('Bengali');
  const [serviceType, setServiceType] = useState<string>('Buffet');

  const eventTypes: { labelBn: string; value: EventType }[] = [
    { labelBn: 'বিয়ে ও রিসেপশন (Wedding)', value: 'Wedding' },
    { labelBn: 'জন্মদিন (Birthday)', value: 'Birthday' },
    { labelBn: 'অন্নপ্রাশন (Rice Ceremony)', value: 'Rice Ceremony' },
    { labelBn: 'কিটি পার্টি (Kitty Party)', value: 'Kitty Party' },
    { labelBn: 'কর্পোরেট ইভেন্ট (Corporate)', value: 'Corporate' },
    { labelBn: 'পূজা অনুষ্ঠান (Puja)', value: 'Puja' },
    { labelBn: 'পারিবারিক অনুষ্ঠান (Family Function)', value: 'Family Function' },
  ];

  const guestCountOptions = [
    'Below 50',
    '50–100',
    '100–250',
    '250–500',
    '500+',
  ];

  const foodPreferences = [
    { labelBn: 'খাঁটি বাঙালি (Bengali Traditional)', value: 'Bengali' },
    { labelBn: 'সম্পূর্ণ নিরামিষ (Pure Vegetarian)', value: 'Vegetarian' },
    { labelBn: 'মিশ্র / ফিউশন (Mixed & Fusion)', value: 'Mixed' },
    { labelBn: 'কাস্টমাইজড (Customized)', value: 'Custom' },
  ];

  const serviceTypes = [
    { labelBn: 'গ্র্যান্ড বুফে (Grand Buffet)', value: 'Buffet' },
    { labelBn: 'টেবিল পরিবেশন (Table Service)', value: 'Table Service' },
    { labelBn: 'প্যাকড মিল বক্স (Packed Meal)', value: 'Packed Meal' },
    { labelBn: 'কাস্টম সার্ভিস (Custom Setup)', value: 'Custom' },
  ];

  // Quick preset template loads
  const loadPresetMenu = (type: 'wedding' | 'annaprashan' | 'veg' | 'corporate') => {
    onClearDishes();
    let presets: string[] = [];
    if (type === 'wedding') {
      presets = [
        'গন্ধরাজ ঘোল ও রিফ্রেশিং মকটেল',
        'ক্রিস্পি ফিশ ফ্রাই (কাসুন্দি সহ)',
        'চিকেন রেশমি কাবাব',
        'কড়াইশুঁটির কচুরি ও আলুর দম',
        'বাসন্তী পোলাও',
        'ভেটকি মাছের পাতুরি',
        'স্পেশাল কষা মাংস (মাটন)',
        'দিলখুশ প্লাস্টিক চাটনি ও আমসত্ত্ব চাটনি',
        'নলেন গুড়ের কাঁচাগোল্লা ও বেকড রসগোল্লা',
      ];
    } else if (type === 'annaprashan') {
      presets = [
        'গরম লুচি ও ছোলার ডাল',
        'বাসন্তী পোলাও',
        'কাতলা মাছের কালিয়া',
        'ইলিশ ভাপা / সর্ষে ইলিশ',
        'স্পেশাল কষা মাংস (মাটন)',
        'দিলখুশ প্লাস্টিক চাটনি ও আমসত্ত্ব চাটনি',
        'মাটির ভাঁড়ের মিষ্টি দই ও নলেন গুড়ের রসগোল্লা',
      ];
    } else if (type === 'veg') {
      presets = [
        'গন্ধরাজ ঘোল ও রিফ্রেশিং মকটেল',
        'ধনেপাতা পনির টিক্কা',
        'কড়াইশুঁটির কচুরি ও আলুর দম',
        'বাসন্তী পোলাও',
        'ছানার ডালনা / কাশ্মীরি পোলাও',
        'নবরত্ন কোপ্তা কারি',
        'দিলখুশ প্লাস্টিক চাটনি ও আমসত্ত্ব চাটনি',
        'মাটির ভাঁড়ের মিষ্টি দই ও নলেন গুড়ের রসগোল্লা',
      ];
    } else {
      presets = [
        'গন্ধরাজ ঘোল ও রিফ্রেশিং মকটেল',
        'চিকেন রেশমি কাবাব',
        'মাটন বিরিয়ানি (কলকাতা স্টাইল)',
        'চিকেন চাঁপ / কড়াই চিকেন',
        'মাটির ভাঁড়ের মিষ্টি দই ও নলেন গুড়ের রসগোল্লা',
      ];
    }

    presets.forEach((p) => onAddDish(p));
  };

  const handleBuildMyMenu = () => {
    onProceedToEnquiry({
      eventType,
      guestCount,
      foodPreference,
      serviceType,
      dishes: selectedDishes,
    });
  };

  return (
    <section id="builder" className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#2F2F8F]/10 text-[#2F2F8F] text-xs font-bold tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#C89B1A]" />
            <span>স্মার্ট ইভেন্ট প্ল্যানার</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#2F2F8F]">
            আপনার অনুষ্ঠানের Menu তৈরি করুন
          </h2>
          <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
            আপনার অনুষ্ঠানের ধরন, অতিথি সংখ্যা এবং খাদ্য পছন্দ নির্বাচন করুন। আমাদের স্মার্ট মেনু বিল্ডার আপনার প্রয়োজন অনুযায়ী তাৎক্ষণিক রূপরেখা তৈরি করবে।
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Form Step Controls (8 Cols) */}
          <div className="lg:col-span-7 xl:col-span-8 space-y-6">
            
            {/* Step 1: Event Type */}
            <div className="bg-[#FAF8F3] p-5 sm:p-6 rounded-2xl border border-gray-200 shadow-sm space-y-3">
              <label className="text-sm font-bold text-[#2F2F8F] flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#2F2F8F] text-white flex items-center justify-center text-xs">১</span>
                <span>অনুষ্ঠানের ধরন (Event Type) নির্বাচন করুন:</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 pt-1">
                {eventTypes.map((et) => {
                  const isSel = eventType === et.value;
                  return (
                    <button
                      key={et.value}
                      type="button"
                      onClick={() => setEventType(et.value)}
                      className={`p-3 rounded-xl text-left text-xs font-semibold border transition-all cursor-pointer ${
                        isSel
                          ? 'bg-[#2F2F8F] text-white border-[#2F2F8F] shadow-sm'
                          : 'bg-white text-gray-800 border-gray-200 hover:border-[#E8B735]'
                      }`}
                    >
                      {et.labelBn}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Guest Count */}
            <div className="bg-[#FAF8F3] p-5 sm:p-6 rounded-2xl border border-gray-200 shadow-sm space-y-3">
              <label className="text-sm font-bold text-[#2F2F8F] flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#2F2F8F] text-white flex items-center justify-center text-xs">২</span>
                <span>অতিথির সংখ্যা (Guest Count) নির্বাচন করুন:</span>
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-1">
                {guestCountOptions.map((gc) => {
                  const isSel = guestCount === gc;
                  return (
                    <button
                      key={gc}
                      type="button"
                      onClick={() => setGuestCount(gc)}
                      className={`p-2.5 rounded-xl text-center text-xs font-bold border transition-all cursor-pointer ${
                        isSel
                          ? 'bg-[#E8B735] text-[#2F2F8F] border-[#E8B735] shadow-sm'
                          : 'bg-white text-gray-800 border-gray-200 hover:border-[#2F2F8F]'
                      }`}
                    >
                      {gc}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Food Preference & Service Type in 2 cols */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Food Preference */}
              <div className="bg-[#FAF8F3] p-5 rounded-2xl border border-gray-200 shadow-sm space-y-3">
                <label className="text-xs sm:text-sm font-bold text-[#2F2F8F] flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-[#2F2F8F] text-white flex items-center justify-center text-[10px]">৩</span>
                  <span>খাদ্য পছন্দ (Food Preference):</span>
                </label>
                <div className="space-y-2 pt-1">
                  {foodPreferences.map((fp) => {
                    const isSel = foodPreference === fp.value;
                    return (
                      <button
                        key={fp.value}
                        type="button"
                        onClick={() => setFoodPreference(fp.value)}
                        className={`w-full p-2.5 rounded-xl text-left text-xs font-semibold border transition-all flex items-center justify-between cursor-pointer ${
                          isSel
                            ? 'bg-[#2F2F8F] text-white border-[#2F2F8F]'
                            : 'bg-white text-gray-800 border-gray-200 hover:bg-gray-50'
                        }`}
                      >
                        <span>{fp.labelBn}</span>
                        {isSel && <Check className="w-4 h-4 text-[#E8B735]" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Service Type */}
              <div className="bg-[#FAF8F3] p-5 rounded-2xl border border-gray-200 shadow-sm space-y-3">
                <label className="text-xs sm:text-sm font-bold text-[#2F2F8F] flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-[#2F2F8F] text-white flex items-center justify-center text-[10px]">৪</span>
                  <span>সার্ভিস ব্যবস্থা (Service Type):</span>
                </label>
                <div className="space-y-2 pt-1">
                  {serviceTypes.map((st) => {
                    const isSel = serviceType === st.value;
                    return (
                      <button
                        key={st.value}
                        type="button"
                        onClick={() => setServiceType(st.value)}
                        className={`w-full p-2.5 rounded-xl text-left text-xs font-semibold border transition-all flex items-center justify-between cursor-pointer ${
                          isSel
                            ? 'bg-[#2F2F8F] text-white border-[#2F2F8F]'
                            : 'bg-white text-gray-800 border-gray-200 hover:bg-gray-50'
                        }`}
                      >
                        <span>{st.labelBn}</span>
                        {isSel && <Check className="w-4 h-4 text-[#E8B735]" />}
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Quick Presets Recommendation Bar */}
            <div className="bg-amber-50/60 p-4 rounded-2xl border border-amber-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-amber-900">✨ দ্রুত জনপ্রিয় মেনু সেট লোড করুন:</p>
                <p className="text-[11px] text-amber-700">এক ক্লিকেই বিয়ের স্পেশাল, অন্নপ্রাশন বা নিরামিষ মেনু যোগ করুন।</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => loadPresetMenu('wedding')}
                  className="px-3 py-1 bg-white text-[#2F2F8F] font-bold text-xs rounded-lg border border-amber-300 hover:bg-[#2F2F8F] hover:text-white transition-colors cursor-pointer"
                >
                  বিয়ের সেট
                </button>
                <button
                  type="button"
                  onClick={() => loadPresetMenu('annaprashan')}
                  className="px-3 py-1 bg-white text-[#2F2F8F] font-bold text-xs rounded-lg border border-amber-300 hover:bg-[#2F2F8F] hover:text-white transition-colors cursor-pointer"
                >
                  অন্নপ্রাশন সেট
                </button>
                <button
                  type="button"
                  onClick={() => loadPresetMenu('veg')}
                  className="px-3 py-1 bg-white text-emerald-800 font-bold text-xs rounded-lg border border-emerald-300 hover:bg-emerald-700 hover:text-white transition-colors cursor-pointer"
                >
                  নিরামিষ সেট
                </button>
              </div>
            </div>

          </div>

          {/* Right Summary & Selected Dish List (4 Cols) */}
          <div className="lg:col-span-5 xl:col-span-4 sticky top-24">
            <div className="bg-[#1D1B59] text-white rounded-2xl p-6 shadow-2xl border border-[#E8B735]/40 space-y-5">
              
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <div className="flex items-center gap-2">
                  <Utensils className="w-5 h-5 text-[#E8B735]" />
                  <h3 className="text-base font-bold text-white">আপনার মেনুর বিবরণ</h3>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-[#E8B735] text-[#2F2F8F] text-xs font-bold">
                  {selectedDishes.length} টি পদ যুক্ত
                </span>
              </div>

              {/* Selections Overview Badges */}
              <div className="space-y-2 text-xs bg-white/5 p-3.5 rounded-xl border border-white/10">
                <div className="flex justify-between">
                  <span className="text-white/70">অনুষ্ঠান:</span>
                  <span className="font-bold text-[#E8B735]">{eventType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/70">অতিথি সংখ্যা:</span>
                  <span className="font-bold text-white">{guestCount} Guests</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/70">খাদ্য পছন্দ:</span>
                  <span className="font-bold text-white">{foodPreference}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/70">সার্ভিস:</span>
                  <span className="font-bold text-white">{serviceType}</span>
                </div>
              </div>

              {/* Selected Dishes Box */}
              <div>
                <div className="flex items-center justify-between text-xs font-semibold text-white/90 mb-2">
                  <span>বাছাই করা খাবারের তালিকা:</span>
                  {selectedDishes.length > 0 && (
                    <button
                      onClick={onClearDishes}
                      className="text-red-300 hover:text-red-100 flex items-center gap-1 text-[11px] cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>মুছে ফেলুন</span>
                    </button>
                  )}
                </div>

                <div className="max-h-48 overflow-y-auto space-y-1.5 pr-1 scrollbar-thin">
                  {selectedDishes.length > 0 ? (
                    selectedDishes.map((dish, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between bg-white/10 px-3 py-1.5 rounded-lg text-xs"
                      >
                        <span className="truncate pr-2 font-medium">{dish}</span>
                        <button
                          onClick={() => onRemoveDish(dish)}
                          className="text-white/60 hover:text-red-300 transition-colors flex-shrink-0 cursor-pointer"
                          aria-label={`Remove ${dish}`}
                        >
                          ✕
                        </button>
                      </div>
                    ))
                  ) : (
                    <div className="p-4 bg-white/5 rounded-lg text-center text-xs text-white/60">
                      মেনু সেকশন বা উপরের প্রিসেট সেট থেকে খাবারের পদ পছন্দ করুন।
                    </div>
                  )}
                </div>
              </div>

              {/* Call to Actions */}
              <div className="space-y-2.5 pt-2">
                <button
                  id="builder-build-menu-cta"
                  onClick={handleBuildMyMenu}
                  className="w-full py-3.5 px-4 bg-gradient-to-r from-[#E8B735] to-[#D4AF37] hover:from-[#F3C445] hover:to-[#E5BD44] text-[#1D1B59] font-bold text-sm rounded-xl flex items-center justify-center gap-2 shadow-lg transition-all active:scale-98 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>আমার জন্য Menu তৈরি করুন</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  id="builder-whatsapp-share-btn"
                  href={`https://wa.me/${BRAND_INFO.whatsappRaw}?text=${encodeURIComponent(
                    `নমস্কার স্বাদমহল! আমি মেনু তৈরি করেছি:\nঅনুষ্ঠান: ${eventType}\nঅতিথি: ${guestCount}\nখাবার: ${foodPreference}\nসার্ভিস: ${serviceType}\nতালিকা:\n${selectedDishes.map((d, i) => `${i + 1}. ${d}`).join('\n')}\nদয়া করে আনুমানিক কোটেশন দিন।`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 bg-emerald-600/90 hover:bg-emerald-600 text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp-এ সরাসরি কোটেশন চান</span>
                </a>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
