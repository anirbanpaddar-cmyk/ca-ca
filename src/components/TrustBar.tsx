import React from 'react';
import { Sparkles, Users, UtensilsCrossed, ShieldCheck } from 'lucide-react';
import { TRUST_INDICATORS } from '../data/cateringData';

export const TrustBar: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-[#E8B735]" />;
      case 'Users':
        return <Users className="w-6 h-6 text-[#E8B735]" />;
      case 'UtensilsCrossed':
        return <UtensilsCrossed className="w-6 h-6 text-[#E8B735]" />;
      case 'ShieldCheck':
      default:
        return <ShieldCheck className="w-6 h-6 text-[#E8B735]" />;
    }
  };

  return (
    <section id="trust-bar" className="relative z-20 -mt-6 sm:-mt-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 divide-y sm:divide-y-0 sm:divide-x divide-gray-100">
          {TRUST_INDICATORS.map((indicator, index) => (
            <div
              key={index}
              id={`trust-indicator-${index + 1}`}
              className={`flex items-start gap-4 ${index !== 0 ? 'pt-4 sm:pt-0 sm:pl-6' : ''}`}
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-[#2F2F8F]/10 flex items-center justify-center">
                {getIcon(indicator.icon)}
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-[#2F2F8F] tracking-tight">
                  {indicator.titleBn}
                </h3>
                <p className="text-sm font-semibold text-[#222222]">
                  {indicator.subtitleBn}
                </p>
                <p className="text-xs text-gray-700 leading-relaxed">
                  {indicator.descBn}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
