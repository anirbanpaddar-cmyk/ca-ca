import React, { useState } from 'react';
import { Utensils, Search, Check, Sparkles, Filter } from 'lucide-react';
import { ALL_MENU_ITEMS } from '../data/cateringData';
import { FoodCategory, MenuItem } from '../types';
import { SignatureDishes } from './SignatureDishes';

interface MenuSectionProps {
  onAddDishToBuilder: (dish: MenuItem) => void;
  selectedDishes: string[];
}

export const MenuSection: React.FC<MenuSectionProps> = ({ onAddDishToBuilder, selectedDishes }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [dietFilter, setDietFilter] = useState<'all' | 'veg' | 'non-veg'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories: { labelBn: string; value: string }[] = [
    { labelBn: 'সব পদ (All)', value: 'All' },
    { labelBn: 'বাঙালি খানা (Bengali)', value: 'Bengali' },
    { labelBn: 'স্টার্টার (Starter)', value: 'Starter' },
    { labelBn: 'মেইন কোর্স (Main Course)', value: 'Main Course' },
    { labelBn: 'মাছের পদ (Fish)', value: 'Fish' },
    { labelBn: 'চিকেন (Chicken)', value: 'Chicken' },
    { labelBn: 'মাটন (Mutton)', value: 'Mutton' },
    { labelBn: 'পোলাও ও ভাত (Rice)', value: 'Rice' },
    { labelBn: 'মিষ্টি ও ডেজার্ট (Dessert)', value: 'Dessert' },
    { labelBn: 'পানীয় (Beverage)', value: 'Beverage' },
  ];

  const filteredDishes = ALL_MENU_ITEMS.filter((item) => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesDiet =
      dietFilter === 'all' ||
      (dietFilter === 'veg' && item.isVegetarian) ||
      (dietFilter === 'non-veg' && !item.isVegetarian);
    const matchesSearch =
      item.bengaliName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.englishName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesDiet && matchesSearch;
  });

  return (
    <section id="menu" className="py-16 sm:py-24 bg-[#FAF8F3] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#2F2F8F]/10 text-[#2F2F8F] text-xs font-bold tracking-wider uppercase">
            <Utensils className="w-3.5 h-3.5 text-[#C89B1A]" />
            <span>স্বাদে ঐতিহ্যের স্পর্শ</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#2F2F8F]">
            আমাদের Special Menu
          </h2>
          <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
            খাঁটি ঘি, সর্ষের ঝাঁঝ ও খাঁটি মশলার সুঘ্রাণে তৈরি প্রতিটি পদ। আপনি আপনার পছন্দ অনুযায়ী যেকোনো পদ সমন্বয় করে নিজস্ব মেনু সাজাতে পারেন।
          </p>
        </div>

        {/* Signature Dishes Spotlight First */}
        <SignatureDishes onDishSelect={onAddDishToBuilder} />

        {/* Controls: Search + Categories + Veg Filter */}
        <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-md border border-gray-200/80 mb-8 space-y-4">
          
          {/* Top Row: Search & Veg filter */}
          <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
            {/* Search Input */}
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-gray-700 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                id="menu-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="পদ বা আইটেম খুঁজুন..."
                className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2F2F8F] focus:bg-white"
              />
            </div>

            {/* Veg / Non-Veg Toggle Tabs */}
            <div className="flex items-center gap-1.5 bg-gray-100 p-1 rounded-xl w-full sm:w-auto justify-center">
              <button
                id="filter-all-diet"
                onClick={() => setDietFilter('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  dietFilter === 'all' ? 'bg-[#2F2F8F] text-white shadow-sm' : 'text-gray-600 hover:text-black'
                }`}
              >
                সকল পদ
              </button>
              <button
                id="filter-veg-diet"
                onClick={() => setDietFilter('veg')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  dietFilter === 'veg' ? 'bg-emerald-600 text-white shadow-sm' : 'text-emerald-800 hover:bg-emerald-50'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>নিরামিষ (Veg)</span>
              </button>
              <button
                id="filter-nonveg-diet"
                onClick={() => setDietFilter('non-veg')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  dietFilter === 'non-veg' ? 'bg-red-600 text-white shadow-sm' : 'text-red-800 hover:bg-red-50'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-red-400" />
                <span>আমিষ (Non-Veg)</span>
              </button>
            </div>
          </div>

          {/* Category Tabs Scrollable */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-thin pt-1">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.value;
              return (
                <button
                  key={cat.value}
                  id={`cat-tab-${cat.value.toLowerCase().replace(/\s+/g, '-')}`}
                  onClick={() => setActiveCategory(cat.value)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[#2F2F8F] text-[#E8B735] shadow-md border border-[#E8B735]/40'
                      : 'bg-[#FAF8F3] text-gray-700 hover:bg-gray-100 hover:text-[#2F2F8F] border border-gray-200'
                  }`}
                >
                  {cat.labelBn}
                </button>
              );
            })}
          </div>

        </div>

        {/* Menu Items Grid */}
        {filteredDishes.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredDishes.map((dish, idx) => {
              const isSelected = selectedDishes.includes(dish.bengaliName);
              return (
                <div
                  key={dish.id}
                  id={`menu-item-card-${idx + 1}`}
                  className="bg-white rounded-2xl overflow-hidden border border-gray-200/80 hover:border-[#2F2F8F] shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                >
                  {/* Card Header Image */}
                  <div className="relative h-44 overflow-hidden bg-gray-900">
                    <img
                      src={dish.image}
                      alt={dish.bengaliName}
                      className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                    
                    {/* Diet tag */}
                    <div className="absolute top-2.5 right-2.5 bg-white/95 px-2 py-0.5 rounded-md flex items-center gap-1 text-[10px] font-bold shadow">
                      <span className={`w-2 h-2 rounded-full ${dish.isVegetarian ? 'bg-emerald-600' : 'bg-red-600'}`} />
                      <span className={dish.isVegetarian ? 'text-emerald-800' : 'text-red-800'}>
                        {dish.isVegetarian ? 'Veg' : 'Non-Veg'}
                      </span>
                    </div>

                    {/* Category Label */}
                    <span className="absolute top-2.5 left-2.5 bg-black/60 text-[#E8B735] text-[10px] font-semibold px-2 py-0.5 rounded backdrop-blur-sm">
                      {dish.category}
                    </span>

                    <div className="absolute bottom-2 left-3 right-3 text-white">
                      <h4 className="text-base font-bold leading-tight drop-shadow-sm">{dish.bengaliName}</h4>
                      <p className="text-[11px] text-gray-200">{dish.englishName}</p>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                    <p className="text-xs text-gray-700 leading-relaxed line-clamp-3">
                      {dish.description}
                    </p>

                    <div className="pt-2 flex items-center justify-between border-t border-gray-100">
                      <div>
                        <span className="text-[11px] font-semibold text-gray-700 block">মূল্য:</span>
                        <span className="text-xs font-bold text-[#2F2F8F]">
                          {dish.priceNote || 'Price on Request'}
                        </span>
                      </div>

                      <button
                        id={`add-dish-btn-${dish.id}`}
                        onClick={() => onAddDishToBuilder(dish)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                            : 'bg-[#2F2F8F]/10 text-[#2F2F8F] hover:bg-[#2F2F8F] hover:text-white'
                        }`}
                      >
                        {isSelected ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span>যুক্ত হয়েছে</span>
                          </>
                        ) : (
                          <>
                            <Utensils className="w-3.5 h-3.5" />
                            <span>মেনুতে নিন</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-2xl border border-gray-200">
            <p className="text-base font-bold text-gray-700">কোনো খাবার পদ পাওয়া যায়নি</p>
            <p className="text-xs text-gray-600 mt-1">অন্য ক্যাটাগরি অথবা সার্চ টার্ম দিয়ে চেষ্টা করুন।</p>
          </div>
        )}

      </div>
    </section>
  );
};
