import React from 'react';
import { Sparkles, Calendar, MessageSquare, ChefHat, Utensils, CheckCircle } from 'lucide-react';
import { WORK_PROCESS_STEPS } from '../data/cateringData';

export const WorkProcess: React.FC = () => {
  const getStepIcon = (step: string) => {
    switch (step) {
      case '01':
        return <MessageSquare className="w-5 h-5" />;
      case '02':
        return <Calendar className="w-5 h-5" />;
      case '03':
        return <Utensils className="w-5 h-5" />;
      case '04':
        return <ChefHat className="w-5 h-5" />;
      case '05':
      default:
        return <Sparkles className="w-5 h-5" />;
    }
  };

  return (
    <section id="process" className="py-16 sm:py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-14 sm:mb-20">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#2F2F8F]/10 text-[#2F2F8F] text-xs font-bold tracking-wider uppercase">
            <CheckCircle className="w-3.5 h-3.5 text-[#C89B1A]" />
            <span>সহজ ও সুশৃঙ্খল প্রক্রিয়া</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#2F2F8F]">
            আমাদের কাজের ৫টি ধাপ (Work Process)
          </h2>
          <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
            প্রথম যোগাযোগ থেকে শুরু করে অনুষ্ঠানের দিন রাজকীয় পরিবেশন পর্যন্ত—আমরা কীভাবে প্রতিটি ধাপ সুন্দরভাবে পরিচালনা করি।
          </p>
        </div>

        {/* Timeline Desktop (Horizontal) & Mobile (Vertical) */}
        <div className="relative">
          
          {/* Connecting Line Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-10 right-10 h-0.5 bg-gradient-to-r from-[#2F2F8F]/20 via-[#E8B735] to-[#2F2F8F]/20 -translate-y-12 pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 sm:gap-8 relative z-10">
            {WORK_PROCESS_STEPS.map((step, idx) => (
              <div
                key={idx}
                id={`process-step-${idx + 1}`}
                className="bg-[#FAF8F3] rounded-2xl p-5 border border-gray-200 hover:border-[#E8B735] shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between space-y-4 relative group"
              >
                {/* Step Number Bubble */}
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-[#2F2F8F] text-[#E8B735] flex items-center justify-center font-bold text-lg shadow-md group-hover:scale-110 group-hover:bg-[#E8B735] group-hover:text-[#2F2F8F] transition-all">
                    {getStepIcon(step.step)}
                  </div>
                  <span className="text-2xl font-black text-gray-300 group-hover:text-[#E8B735] transition-colors">
                    {step.step}
                  </span>
                </div>

                {/* Content */}
                <div className="space-y-2">
                  <h3 className="text-base font-bold text-[#2F2F8F]">
                    {step.titleBn}
                  </h3>
                  <p className="text-xs font-semibold text-gray-800">
                    {step.subtitleBn}
                  </p>
                  <p className="text-xs text-gray-700 leading-relaxed">
                    {step.descBn}
                  </p>
                </div>

                {/* Status Indicator */}
                <div className="pt-2 border-t border-gray-200/80 flex items-center gap-1 text-[10px] text-gray-700 font-semibold">
                  <span>ধাপ 0{idx + 1} সম্পন্ন</span>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
