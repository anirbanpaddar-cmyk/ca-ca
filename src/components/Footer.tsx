import React from 'react';
import { Utensils, Phone, MessageCircle, Mail, MapPin, Facebook, Instagram, Youtube, ArrowUp } from 'lucide-react';
import { BRAND_INFO } from '../data/cateringData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickLinks = [
    { labelBn: 'হোম (Home)', href: '#home' },
    { labelBn: 'আমাদের সম্পর্কে (About)', href: '#about' },
    { labelBn: 'ক্যাটারিং সার্ভিস (Services)', href: '#services' },
    { labelBn: 'স্পেশাল মেনু (Menu)', href: '#menu' },
    { labelBn: 'ইভেন্ট কেস স্টাডি (Events)', href: '#cases' },
    { labelBn: 'গ্যালারি (Gallery)', href: '#gallery' },
    { labelBn: 'প্রশ্নোত্তর (FAQ)', href: '#faq' },
    { labelBn: 'যোগাযোগ (Contact)', href: '#contact' },
  ];

  const services = [
    'Wedding Catering (বিবাহ)',
    'Rice Ceremony (অন্নপ্রাশন)',
    'Birthday Catering (জন্মদিন)',
    'Kitty Party Catering (কিটি পার্টি)',
    'Corporate Catering (কর্পোরেট)',
    'Puja & Family Feast (পূজা ও মহোৎসব)',
  ];

  return (
    <footer id="footer" className="bg-[#121124] text-white pt-16 pb-24 sm:pb-16 border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Col (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#E8B735] to-[#FDE047] flex items-center justify-center text-[#2F2F8F]">
                <Utensils className="w-5 h-5 font-bold" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white tracking-tight">{BRAND_INFO.nameBn}</h3>
                <p className="text-[11px] text-white/60">{BRAND_INFO.nameEn}</p>
              </div>
            </div>

            <p className="text-sm font-semibold text-[#E8B735] tracking-wide">
              {BRAND_INFO.taglineBn}
            </p>

            <p className="text-xs text-white/70 leading-relaxed">
              কলকাতা ও সমগ্র পশ্চিমবঙ্গের প্রতিটি পরিবারের শুভ মুহূর্তকে সুস্বাদু ঐতিহ্যবাহী খাবার ও রাজকীয় আতিথেয়তায় ভরিয়ে তুলতে আমরা অঙ্গীকারবদ্ধ।
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#E8B735] hover:text-[#2F2F8F] flex items-center justify-center transition-colors text-white"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#E8B735] hover:text-[#2F2F8F] flex items-center justify-center transition-colors text-white"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#E8B735] hover:text-[#2F2F8F] flex items-center justify-center transition-colors text-white"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href={`https://wa.me/${BRAND_INFO.whatsappRaw}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-emerald-600/80 hover:bg-emerald-500 flex items-center justify-center transition-colors text-white"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-bold text-[#E8B735] uppercase tracking-wider">
              দ্রুত লিংক (Quick Links)
            </h4>
            <ul className="space-y-2 text-xs text-white/80">
              {quickLinks.map((link, i) => (
                <li key={i}>
                  <a
                    href={link.href}
                    className="hover:text-[#E8B735] transition-colors flex items-center gap-1.5"
                  >
                    <span>›</span>
                    <span>{link.labelBn}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services List (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-[#E8B735] uppercase tracking-wider">
              আমাদের সেবাসমূহ (Services)
            </h4>
            <ul className="space-y-2 text-xs text-white/80">
              {services.map((srv, i) => (
                <li key={i}>
                  <a
                    href="#services"
                    className="hover:text-[#E8B735] transition-colors flex items-center gap-1.5"
                  >
                    <span>›</span>
                    <span>{srv}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Col (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-[#E8B735] uppercase tracking-wider">
              যোগাযোগ (Contact Us)
            </h4>
            <div className="space-y-2.5 text-xs text-white/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E8B735] mt-0.5 flex-shrink-0" />
                <span>{BRAND_INFO.addressBn}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#E8B735] flex-shrink-0" />
                <a href={`tel:${BRAND_INFO.phone}`} className="hover:text-white">
                  {BRAND_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <a
                  href={`https://wa.me/${BRAND_INFO.whatsappRaw}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-300"
                >
                  WhatsApp: {BRAND_INFO.whatsapp}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#E8B735] flex-shrink-0" />
                <a href={`mailto:${BRAND_INFO.email}`} className="hover:text-white truncate">
                  {BRAND_INFO.email}
                </a>
              </div>
            </div>

            <div className="pt-2">
              <span className="text-[11px] text-[#E8B735] font-semibold block">সার্ভিস এরিয়া:</span>
              <p className="text-[10px] text-white/60 leading-relaxed">
                {BRAND_INFO.serviceAreas}
              </p>
            </div>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>© 2026 {BRAND_INFO.nameBn} ({BRAND_INFO.nameEn}). All Rights Reserved.</p>
          <div className="flex items-center gap-4">
            <span>কলকাতা ও পশ্চিমবঙ্গের প্রিমিয়াম ক্যাটারিং সার্ভিস</span>
            <button
              onClick={scrollToTop}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#E8B735] hover:text-[#2F2F8F] text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
