import React from 'react';
import { Leaf, Flame, Sparkles, ChefHat, Users, Clock, CheckCircle2 } from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/cateringData';

export const WhyChooseUs: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Leaf':
        return <Leaf className="w-6 h-6 text-[#2F2F8F]" />;
      case 'Flame':
        return <Flame className="w-6 h-6 text-[#2F2F8F]" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-[#2F2F8F]" />;
      case 'ChefHat':
        return <ChefHat className="w-6 h-6 text-[#2F2F8F]" />;
      case 'Users':
        return <Users className="w-6 h-6 text-[#2F2F8F]" />;
      case 'Clock':
      default:
        return <Clock className="w-6 h-6 text-[#2F2F8F]" />;
    }
  };

  return (
    <section id="why-us" className="py-16 sm:py-24 bg-[#FAF8F3] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#2F2F8F]/10 text-[#2F2F8F] text-xs font-bold tracking-wider uppercase">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#C89B1A]" />
            <span>আমাদের বিশেষত্ব</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#2F2F8F]">
            কেন আমাদের Catering Service?
          </h2>
          <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
            আমরা শুধু খাবার রান্না করি না—আপনার শুভদিনের প্রতিটি মুহূর্তকে সুস্বাদু আতিথেয়তায় স্মরণীয় করে তুলি।
          </p>
        </div>

        {/* 6 Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_US.map((item, idx) => (
            <div
              key={idx}
              id={`why-card-${idx + 1}`}
              className="bg-white p-6 rounded-2xl border border-gray-200/90 hover:border-[#E8B735] shadow-sm hover:shadow-lg transition-all duration-300 space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#FAF8F3] to-[#E8B735]/25 border border-[#E8B735]/30 flex items-center justify-center">
                  {getIcon(item.icon)}
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#2F2F8F]">{item.titleBn}</h3>
                  <p className="text-xs font-semibold text-gray-700 mt-0.5">{item.subtitleBn}</p>
                </div>
                <p className="text-xs text-gray-700 leading-relaxed">
                  {item.descBn}
                </p>
              </div>

              <div className="pt-2 border-t border-gray-100 flex items-center gap-1.5 text-[11px] text-[#2F2F8F] font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E8B735]" />
                <span>১০০% প্রতিশ্রুত পরিষেবা</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
