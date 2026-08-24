import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TrustBar } from './components/TrustBar';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { MenuSection } from './components/MenuSection';
import { MenuBuilder } from './components/MenuBuilder';
import { GallerySection } from './components/GallerySection';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { WorkProcess } from './components/WorkProcess';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { EnquiryForm } from './components/EnquiryForm';
import { FinalCta } from './components/FinalCta';
import { Footer } from './components/Footer';
import { MobileStickyBar } from './components/MobileStickyBar';
import { MenuItem, EventType, EnquiryData } from './types';

export default function App() {
  const [selectedDishes, setSelectedDishes] = useState<string[]>([
    'বাসন্তী পোলাও',
    'ভেটকি মাছের পাতুরি',
    'স্পেশাল কষা মাংস (মাটন)',
    'দিলখুশ প্লাস্টিক চাটনি ও আমসত্ত্ব চাটনি',
    'মাটির ভাঁড়ের মিষ্টি দই ও নলেন গুড়ের রসগোল্লা',
  ]);

  const [enquiryFormData, setEnquiryFormData] = useState<Partial<EnquiryData>>({
    eventType: 'Wedding',
    guestCount: '100–250',
    foodPreference: 'Bengali Traditional',
    serviceType: 'Grand Buffet',
    selectedDishes: [
      'বাসন্তী পোলাও',
      'ভেটকি মাছের পাতুরি',
      'স্পেশাল কষা মাংস (মাটন)',
      'দিলখুশ প্লাস্টিক চাটনি ও আমসত্ত্ব চাটনি',
      'মাটির ভাঁড়ের মিষ্টি দই ও নলেন গুড়ের রসগোল্লা',
    ],
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAddDish = (dish: MenuItem | string) => {
    const dishName = typeof dish === 'string' ? dish : dish.bengaliName;
    if (!selectedDishes.includes(dishName)) {
      const updated = [...selectedDishes, dishName];
      setSelectedDishes(updated);
      setEnquiryFormData((prev) => ({ ...prev, selectedDishes: updated }));
      showToast(`“${dishName}” আপনার মেনুতে যুক্ত হয়েছে ✨`);
    } else {
      showToast(`“${dishName}” ইতিমধ্যে আপনার মেনুতে রয়েছে`);
    }
  };

  const handleRemoveDish = (dishName: string) => {
    const updated = selectedDishes.filter((d) => d !== dishName);
    setSelectedDishes(updated);
    setEnquiryFormData((prev) => ({ ...prev, selectedDishes: updated }));
  };

  const handleClearDishes = () => {
    setSelectedDishes([]);
    setEnquiryFormData((prev) => ({ ...prev, selectedDishes: [] }));
  };

  const handleServiceSelect = (serviceTitle: string) => {
    // Map service title to EventType
    let eventType: EventType = 'Wedding';
    if (serviceTitle.toLowerCase().includes('wedding')) eventType = 'Wedding';
    else if (serviceTitle.toLowerCase().includes('birthday')) eventType = 'Birthday';
    else if (serviceTitle.toLowerCase().includes('rice') || serviceTitle.includes('অন্নপ্রাশন')) eventType = 'Rice Ceremony';
    else if (serviceTitle.toLowerCase().includes('kitty')) eventType = 'Kitty Party';
    else if (serviceTitle.toLowerCase().includes('corporate')) eventType = 'Corporate';
    else if (serviceTitle.toLowerCase().includes('puja')) eventType = 'Puja';

    setEnquiryFormData((prev) => ({
      ...prev,
      eventType,
    }));
    scrollToSection('contact');
  };

  const handleProceedFromBuilder = (builderData: {
    eventType: EventType;
    guestCount: string;
    foodPreference: string;
    serviceType: string;
    dishes: string[];
  }) => {
    setEnquiryFormData((prev) => ({
      ...prev,
      eventType: builderData.eventType,
      guestCount: builderData.guestCount,
      foodPreference: builderData.foodPreference,
      serviceType: builderData.serviceType,
      selectedDishes: builderData.dishes,
    }));
    showToast('আপনার মেনু সেট প্রস্তুত! Enquiry ফর্মটি পূরণ করুন।');
    scrollToSection('contact');
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#222222] font-['Hind_Siliguri',sans-serif] flex flex-col selection:bg-[#E8B735] selection:text-[#2F2F8F]">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 right-4 z-50 bg-[#2F2F8F] text-white px-4 py-2.5 rounded-xl shadow-2xl border border-[#E8B735] text-xs sm:text-sm font-semibold flex items-center gap-2 animate-bounce-slow">
          <span className="w-2 h-2 rounded-full bg-[#E8B735]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 1. Sticky Navigation Header */}
      <Header onBookClick={() => scrollToSection('contact')} />

      <main className="flex-1">
        {/* 2. Hero Section */}
        <Hero
          onBookClick={() => scrollToSection('contact')}
          onMenuClick={() => scrollToSection('menu')}
        />

        {/* 3. Trust Bar */}
        <TrustBar />

        {/* 4. About Section */}
        <AboutSection onLearnMoreClick={() => scrollToSection('services')} />

        {/* 5. Services Section */}
        <ServicesSection onSelectService={handleServiceSelect} />

        {/* 6. Menu Section (includes Signature Dishes & Filterable Menu) */}
        <MenuSection
          onAddDishToBuilder={handleAddDish}
          selectedDishes={selectedDishes}
        />

        {/* 7. Interactive Event Menu Builder */}
        <MenuBuilder
          selectedDishes={selectedDishes}
          onRemoveDish={handleRemoveDish}
          onAddDish={handleAddDish}
          onClearDishes={handleClearDishes}
          onProceedToEnquiry={handleProceedFromBuilder}
        />

        {/* 8. Event Gallery */}
        <GallerySection />

        {/* 9. Event Case Studies */}
        <CaseStudiesSection onEnquireForEvent={handleServiceSelect} />

        {/* 10. Why Choose Us */}
        <WhyChooseUs />

        {/* 11. Work Process (5-step timeline) */}
        <WorkProcess />

        {/* 12. Client Testimonials */}
        <TestimonialsSection />

        {/* 13. FAQ Accordion */}
        <FaqSection />

        {/* 14. Book Catering / Enquiry Form */}
        <EnquiryForm initialData={enquiryFormData} />

        {/* 15. Final CTA Section */}
        <FinalCta onBookClick={() => scrollToSection('contact')} />
      </main>

      {/* 16. Rich Bengali Brand Footer */}
      <Footer />

      {/* 17. Mobile-First Bottom Sticky Bar */}
      <MobileStickyBar onBookClick={() => scrollToSection('contact')} />

    </div>
  );
}
