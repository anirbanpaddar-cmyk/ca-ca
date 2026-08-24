import React, { useState, useEffect } from 'react';
import { Send, MessageCircle, CheckCircle2, Phone, Calendar, MapPin, Users, Utensils, IndianRupee, Sparkles, AlertCircle } from 'lucide-react';
import { EventType, EnquiryData } from '../types';
import { BRAND_INFO } from '../data/cateringData';

interface EnquiryFormProps {
  initialData?: Partial<EnquiryData>;
}

export const EnquiryForm: React.FC<EnquiryFormProps> = ({ initialData }) => {
  const [formData, setFormData] = useState<EnquiryData>({
    name: '',
    phone: '',
    eventType: 'Wedding',
    eventDate: '',
    eventLocation: '',
    guestCount: '100–250',
    foodPreference: 'Bengali Traditional',
    serviceType: 'Grand Buffet',
    approxBudget: '',
    additionalRequirements: '',
    selectedDishes: [],
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (initialData) {
      setFormData((prev) => ({
        ...prev,
        ...initialData,
        selectedDishes: initialData.selectedDishes || prev.selectedDishes,
      }));
    }
  }, [initialData]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrorMsg('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      setErrorMsg('দয়া করে আপনার নাম লিখুন।');
      return;
    }
    if (!formData.phone.trim() || formData.phone.length < 8) {
      setErrorMsg('দয়া করে একটি সঠিক মোবাইল বা WhatsApp নম্বর দিন।');
      return;
    }

    // Success frontend simulation
    setIsSubmitted(true);
    setErrorMsg('');
  };

  const generateWhatsAppMessage = () => {
    const dishesText = formData.selectedDishes && formData.selectedDishes.length > 0
      ? `\nবাছাই করা পদসমূহ:\n${formData.selectedDishes.map((d, i) => `${i + 1}. ${d}`).join('\n')}`
      : '';

    return `নমস্কার স্বাদমহল ক্যাটারিং!
আমি একটি ক্যাটারিং এনকোয়ারি পাঠাচ্ছি:
• নাম: ${formData.name || 'উল্লেখ নেই'}
• ফোন: ${formData.phone || 'উল্লেখ নেই'}
• অনুষ্ঠান: ${formData.eventType}
• তারিখ: ${formData.eventDate || 'এখনও চূড়ান্ত হয়নি'}
• স্থান: ${formData.eventLocation || 'কলকাতা / পশ্চিমবঙ্গ'}
• অতিথি সংখ্যা: ${formData.guestCount}
• খাবারের পছন্দ: ${formData.foodPreference}
• বাজেট: ${formData.approxBudget || 'আলোচনা সাপেক্ষ'}
• বিশেষ নির্দেশনা: ${formData.additionalRequirements || 'নেই'}${dishesText}`;
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-[#FAF8F3] relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#2F2F8F]/10 text-[#2F2F8F] text-xs font-bold tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#C89B1A]" />
            <span>বুকিং ও যোগাযোগ</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#2F2F8F]">
            আপনার অনুষ্ঠানের জন্য Catering Enquiry করুন
          </h2>
          <p className="text-sm sm:text-base text-gray-700 leading-relaxed max-w-2xl mx-auto">
            নিচের ফর্মটি পূরণ করুন অথবা সরাসরি WhatsApp-এ বার্তা পাঠিয়ে বিনামূল্যে মেনু পরামর্শ ও আনুমানিক খরচের হিসাব জেনে নিন।
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-gray-200/90 relative overflow-hidden">
          
          {isSubmitted ? (
            <div className="text-center py-12 space-y-6 animate-fade-in">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-[#2F2F8F]">ধন্যবাদ!</h3>
                <p className="text-base text-gray-800 font-semibold max-w-md mx-auto">
                  আপনার enquiry সফলভাবে received হয়েছে। আমরা খুব শীঘ্রই আপনার সঙ্গে ফোনে যোগাযোগ করব।
                </p>
                <p className="text-xs text-gray-700">
                  তাত্ক্ষণিক উত্তরের জন্য আপনি সরাসরি আমাদের WhatsApp-এ মেসেজ পাঠাতে পারেন।
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
                <a
                  id="success-whatsapp-cta"
                  href={`https://wa.me/${BRAND_INFO.whatsappRaw}?text=${encodeURIComponent(generateWhatsAppMessage())}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-6 py-3 rounded-xl shadow transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp-এ বিস্তারিত পাঠান</span>
                </a>
                <button
                  type="button"
                  onClick={() => setIsSubmitted(false)}
                  className="px-5 py-3 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-semibold cursor-pointer"
                >
                  নতুন Enquiry করুন
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {errorMsg && (
                <div className="p-3.5 bg-red-50 border border-red-200 text-red-700 text-xs font-semibold rounded-xl flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Pre-selected dishes summary badge bar if coming from builder */}
              {formData.selectedDishes && formData.selectedDishes.length > 0 && (
                <div className="p-3.5 bg-amber-50 rounded-xl border border-amber-200/80 space-y-1.5">
                  <p className="text-xs font-bold text-[#2F2F8F] flex items-center gap-1.5">
                    <Utensils className="w-3.5 h-3.5 text-[#E8B735]" />
                    <span>মেনু বিল্ডার থেকে নির্বাচিত পদসমূহ ({formData.selectedDishes.length} টি):</span>
                  </p>
                  <div className="flex flex-wrap gap-1.5 max-h-20 overflow-y-auto">
                    {formData.selectedDishes.map((dish, i) => (
                      <span
                        key={i}
                        className="text-[11px] bg-white text-[#2F2F8F] px-2 py-0.5 rounded-md border border-amber-200 font-medium"
                      >
                        {dish}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Row 1: Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-800 block">
                    আপনার নাম (Full Name) <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="উদাঃ অনির্বাঢ় ভট্টাচার্য্য"
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm focus:ring-2 focus:ring-[#2F2F8F] focus:border-transparent outline-none bg-[#FAF8F3]/50"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-800 block">
                    মোবাইল / WhatsApp নম্বর <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-gray-700 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="enquiry-phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98300 XXXXX"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 text-sm focus:ring-2 focus:ring-[#2F2F8F] focus:border-transparent outline-none bg-[#FAF8F3]/50"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Row 2: Event Type & Date */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-800 block">
                    অনুষ্ঠানের ধরন (Event Type) <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="enquiry-event-type"
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm focus:ring-2 focus:ring-[#2F2F8F] focus:border-transparent outline-none bg-[#FAF8F3]/50 cursor-pointer"
                  >
                    <option value="Wedding">Wedding (বিয়ে ও রিসেপশন)</option>
                    <option value="Rice Ceremony">Rice Ceremony (অন্নপ্রাশন)</option>
                    <option value="Birthday">Birthday (জন্মদিন)</option>
                    <option value="Kitty Party">Kitty Party (কিটি পার্টি)</option>
                    <option value="Anniversary">Anniversary (বিবাহবার্ষিকী)</option>
                    <option value="Engagement">Engagement (বাগদান)</option>
                    <option value="Corporate">Corporate (অফিস ও সেমিনার)</option>
                    <option value="Puja">Puja / Religious (পূজা ও পারিবারিক)</option>
                    <option value="Other">অন্যান্য শুভানুষ্ঠান</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-800 block">
                    অনুষ্ঠানের সম্ভাব্য তারিখ (Event Date)
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-gray-700 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="enquiry-date"
                      type="date"
                      name="eventDate"
                      value={formData.eventDate}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 text-sm focus:ring-2 focus:ring-[#2F2F8F] focus:border-transparent outline-none bg-[#FAF8F3]/50"
                    />
                  </div>
                </div>
              </div>

              {/* Row 3: Location & Guests */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-800 block">
                    অনুষ্ঠানের স্থান / এলাকা (Event Location)
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-gray-700 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="enquiry-location"
                      type="text"
                      name="eventLocation"
                      value={formData.eventLocation}
                      onChange={handleChange}
                      placeholder="উদাঃ সল্টলেক, বালিগঞ্জ, হাওড়া..."
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 text-sm focus:ring-2 focus:ring-[#2F2F8F] focus:border-transparent outline-none bg-[#FAF8F3]/50"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-800 block">
                    অতিথির সংখ্যা (Number of Guests)
                  </label>
                  <div className="relative">
                    <Users className="w-4 h-4 text-gray-700 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <select
                      id="enquiry-guests"
                      name="guestCount"
                      value={formData.guestCount}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 text-sm focus:ring-2 focus:ring-[#2F2F8F] focus:border-transparent outline-none bg-[#FAF8F3]/50 cursor-pointer"
                    >
                      <option value="Below 50">Below 50 (৫০ জনের কম)</option>
                      <option value="50–100">50–100 জন</option>
                      <option value="100–250">100–250 জন</option>
                      <option value="250–500">250–500 জন</option>
                      <option value="500+">500+ জন (গ্র্যান্ড ইভেন্ট)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Row 4: Food Preference & Budget */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-800 block">
                    খাদ্যের ধরন (Food Preference)
                  </label>
                  <select
                    id="enquiry-food-pref"
                    name="foodPreference"
                    value={formData.foodPreference}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm focus:ring-2 focus:ring-[#2F2F8F] focus:border-transparent outline-none bg-[#FAF8F3]/50 cursor-pointer"
                  >
                    <option value="Bengali Traditional">বাঙালি ঐতিহ্যবাহী (মাছ, মাংস, পোলাও)</option>
                    <option value="Pure Vegetarian">১০০% খাঁটি নিরামিষ (Pure Veg)</option>
                    <option value="Mixed & Fusion">মিক্সড / নর্থ ইন্ডিয়ান & ফিউশন</option>
                    <option value="Customized Menu">কাস্টমাইজড পছন্দ</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-800 block">
                    আনুমানিক বাজেট (Approximate Budget)
                  </label>
                  <input
                    id="enquiry-budget"
                    type="text"
                    name="approxBudget"
                    value={formData.approxBudget}
                    onChange={handleChange}
                    placeholder="উদাঃ ₹৪৫০ - ₹৮৫০ প্রতি প্লেট অথবা মোট বাজেট"
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm focus:ring-2 focus:ring-[#2F2F8F] focus:border-transparent outline-none bg-[#FAF8F3]/50"
                  />
                </div>
              </div>

              {/* Row 5: Additional Requirements */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-800 block">
                  অন্যান্য কোনো বিশেষ প্রয়োজনীয়তা বা নির্দেশনা (Additional Requirements)
                </label>
                <textarea
                  id="enquiry-requirements"
                  name="additionalRequirements"
                  rows={3}
                  value={formData.additionalRequirements}
                  onChange={handleChange}
                  placeholder="লাইভ কাউন্টার, বিশেষ ডেজার্ট বা পরিবেশন সংক্রান্ত কোনো বিশেষ চাহিদা থাকলে লিখুন..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm focus:ring-2 focus:ring-[#2F2F8F] focus:border-transparent outline-none bg-[#FAF8F3]/50 resize-none"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  id="enquiry-submit-btn"
                  type="submit"
                  className="flex-1 py-4 px-6 bg-[#2F2F8F] hover:bg-[#202068] text-white font-bold text-base rounded-xl shadow-lg hover:shadow-xl flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4 text-[#E8B735]" />
                  <span>Catering Enquiry পাঠান</span>
                </button>

                <a
                  id="enquiry-whatsapp-direct-btn"
                  href={`https://wa.me/${BRAND_INFO.whatsappRaw}?text=${encodeURIComponent(generateWhatsAppMessage())}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-4 px-6 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl flex items-center justify-center gap-2 shadow-md transition-all"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>WhatsApp-এ কথা বলুন</span>
                </a>
              </div>

              <div className="text-center pt-1">
                <p className="text-[11px] text-gray-600">
                  🔒 আপনার তথ্য সম্পূর্ণ সুরক্ষিত থাকবে। আমরা স্প্যাম করি না।
                </p>
              </div>

            </form>
          )}

        </div>

      </div>
    </section>
  );
};
