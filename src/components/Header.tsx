import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageCircle, Utensils, ChevronRight } from 'lucide-react';
import { BRAND_INFO } from '../data/cateringData';

interface HeaderProps {
  onBookClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onBookClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Track active section
      const sections = ['home', 'about', 'services', 'menu', 'builder', 'gallery', 'cases', 'process', 'faq', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160 && rect.bottom >= 160) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { nameBn: 'হোম', nameEn: 'Home', href: '#home', id: 'home' },
    { nameBn: 'আমাদের সম্পর্কে', nameEn: 'About', href: '#about', id: 'about' },
    { nameBn: 'সার্ভিস', nameEn: 'Services', href: '#services', id: 'services' },
    { nameBn: 'মেনু', nameEn: 'Menu', href: '#menu', id: 'menu' },
    { nameBn: 'মেনু বিল্ডার', nameEn: 'Menu Builder', href: '#builder', id: 'builder' },
    { nameBn: 'গ্যালারি', nameEn: 'Gallery', href: '#gallery', id: 'gallery' },
    { nameBn: 'ইভেন্ট কেস স্টাডি', nameEn: 'Events', href: '#cases', id: 'cases' },
    { nameBn: 'প্রশ্নোত্তর', nameEn: 'FAQ', href: '#faq', id: 'faq' },
    { nameBn: 'যোগাযোগ', nameEn: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#2F2F8F]/95 backdrop-blur-md shadow-lg py-2.5 border-b border-[#E8B735]/30'
          : 'bg-[#2F2F8F] py-3.5 border-b border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo / Brand Name */}
          <a
            id="brand-logo-link"
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center gap-2.5 group cursor-pointer focus:outline-none"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#E8B735] to-[#FDE047] flex items-center justify-center shadow-md text-[#2F2F8F] font-bold">
              <Utensils className="w-5 h-5 text-[#2F2F8F]" />
            </div>
            <div className="flex flex-col">
              <span className="text-white font-bold text-lg sm:text-xl tracking-tight leading-none group-hover:text-[#E8B735] transition-colors">
                {BRAND_INFO.nameBn}
              </span>
              <span className="text-white/70 text-[11px] font-normal tracking-wide mt-0.5">
                {BRAND_INFO.taglineBn}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav id="desktop-nav" className="hidden lg:flex items-center space-x-1 xl:space-x-2" aria-label="Desktop Navigation">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  id={`nav-link-${link.id}`}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'text-[#E8B735] bg-white/10 font-semibold shadow-inner'
                      : 'text-white/90 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.nameBn}
                </a>
              );
            })}
          </nav>

          {/* Action CTAs Desktop */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              id="header-whatsapp-btn"
              href={`https://wa.me/${BRAND_INFO.whatsappRaw}?text=${encodeURIComponent('নমস্কার, আমি স্বাদমহল ক্যাটারিং সম্পর্কে জানতে চাই।')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden xl:flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold text-emerald-300 bg-emerald-950/60 border border-emerald-500/40 hover:bg-emerald-900/80 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span>WhatsApp</span>
            </a>

            <button
              id="header-book-cta-btn"
              onClick={onBookClick}
              className="flex items-center gap-2 bg-gradient-to-r from-[#E8B735] to-[#D4AF37] hover:from-[#F3C445] hover:to-[#E5BD44] text-[#1F1D4D] font-bold text-sm px-4 sm:px-5 py-2 rounded-full shadow-md hover:shadow-lg transition-all duration-200 active:scale-95 cursor-pointer"
            >
              <span>Catering বুক করুন</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center lg:hidden gap-2">
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-white hover:bg-white/10 focus:outline-none transition-colors"
              aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-drawer-overlay"
          className="lg:hidden bg-[#1E1E62] border-t border-white/10 px-4 pt-3 pb-6 space-y-1 shadow-2xl transition-all"
        >
          <div className="grid grid-cols-2 gap-1 mb-3">
            {navLinks.map((link) => (
              <a
                key={link.id}
                id={`mobile-nav-${link.id}`}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium ${
                  activeSection === link.id
                    ? 'bg-[#E8B735] text-[#2F2F8F] font-bold'
                    : 'text-white/90 hover:bg-white/10'
                }`}
              >
                <span>{link.nameBn}</span>
                <span className="text-[10px] opacity-75">({link.nameEn})</span>
              </a>
            ))}
          </div>

          <div className="pt-2 border-t border-white/10 flex flex-col gap-2">
            <button
              id="mobile-drawer-book-cta"
              onClick={() => {
                setMobileMenuOpen(false);
                onBookClick();
              }}
              className="w-full bg-[#E8B735] text-[#2F2F8F] font-bold py-2.5 rounded-lg flex items-center justify-center gap-2 shadow-md cursor-pointer"
            >
              <Utensils className="w-4 h-4" />
              <span>Catering বুক করুন</span>
            </button>

            <a
              id="mobile-drawer-call-cta"
              href={`tel:${BRAND_INFO.phone}`}
              className="w-full bg-white/10 hover:bg-white/20 text-white font-medium py-2 rounded-lg flex items-center justify-center gap-2 text-sm"
            >
              <Phone className="w-4 h-4 text-[#E8B735]" />
              <span>কল করুন: {BRAND_INFO.phone}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
