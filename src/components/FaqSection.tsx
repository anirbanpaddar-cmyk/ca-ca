import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, MessageCircle } from 'lucide-react';
import { FAQ_ITEMS, BRAND_INFO } from '../data/cateringData';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center space-y-3 mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#2F2F8F]/10 text-[#2F2F8F] text-xs font-bold tracking-wider uppercase">
            <HelpCircle className="w-3.5 h-3.5 text-[#C89B1A]" />
            <span>সচরাচর জিজ্ঞাস্য</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#2F2F8F]">
            সাধারণ প্রশ্নোত্তর (Frequently Asked Questions)
          </h2>
          <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
            ক্যাটারিং বুকিং, মেনু কাস্টমাইজেশন ও পরিবেশন সংক্রান্ত সাধারণ কিছু প্রশ্নের উত্তর এখানে দেওয়া হলো।
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3.5">
          {FAQ_ITEMS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.id}
                id={`faq-item-${index + 1}`}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'bg-[#FAF8F3] border-[#2F2F8F] shadow-md'
                    : 'bg-white border-gray-200 hover:border-gray-300'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(index)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 focus:outline-none cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm sm:text-base font-bold text-[#2F2F8F] flex items-center gap-2.5">
                    <span className="w-6 h-6 rounded-full bg-[#2F2F8F]/10 text-[#2F2F8F] flex items-center justify-center text-xs flex-shrink-0">
                      {index + 1}
                    </span>
                    <span>{faq.question}</span>
                  </span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform ${isOpen ? 'bg-[#2F2F8F] text-white rotate-180' : 'bg-gray-100 text-gray-600'}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-gray-700 leading-relaxed border-t border-gray-200/60 whitespace-pre-line animate-fade-in">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Extra Question Assistance */}
        <div className="mt-10 p-5 rounded-2xl bg-gradient-to-r from-[#2F2F8F]/5 to-[#6C44CC]/5 border border-[#2F2F8F]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h3 className="text-sm font-bold text-[#2F2F8F]">আপনার কি অন্য কোনো প্রশ্ন রয়েছে?</h3>
            <p className="text-xs text-gray-600">আমাদের কনসালট্যান্টদের সঙ্গে সরাসরি কথা বলে জেনে নিন।</p>
          </div>
          <a
            id="faq-whatsapp-cta"
            href={`https://wa.me/${BRAND_INFO.whatsappRaw}?text=${encodeURIComponent('নমস্কার! আমার ক্যাটারিং নিয়ে কিছু প্রশ্ন ছিল।')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp-এ প্রশ্ন করুন</span>
          </a>
        </div>

      </div>
    </section>
  );
};
