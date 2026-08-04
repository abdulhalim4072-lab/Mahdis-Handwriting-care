import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Sparkles,
  Play,
  Star,
  ShieldCheck,
  Zap,
  BookOpen,
  ArrowRight,
  Wifi,
  Battery,
  Award,
  CheckCircle2
} from 'lucide-react';

interface SmartphoneCourseAdMockupProps {
  onEnrollClick?: () => void;
  onDemoClick?: () => void;
}

export const SmartphoneCourseAdMockup: React.FC<SmartphoneCourseAdMockupProps> = ({
  onEnrollClick,
  onDemoClick
}) => {
  const { language } = useApp();

  return (
    <section id="mobile-app-showcase" className="py-16 bg-gradient-to-b from-slate-900 via-emerald-950 to-slate-900 text-white relative overflow-hidden transition-colors">
      
      {/* Ambient glow and subtle grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a12_1px,transparent_1px),linear-gradient(to_bottom,#0f172a12_1px,transparent_1px)] bg-[size:24px_24px] opacity-20 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header with Heading Above the Phone */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/30 text-xs font-bold uppercase tracking-widest shadow-lg">
            <Zap className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span>{language === 'bn' ? 'স্মার্টফোন কোর্স ডিসপ্লে' : 'Smartphone Display Ad'}</span>
          </div>

          {/* Above the phone heading */}
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight font-hind">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-amber-200 to-amber-300">
              Explore Our Master Course On Your Smartphone Display
            </span>
          </h2>

          <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed font-kalpurush">
            {language === 'bn'
              ? 'মোবাইলেই সুন্দর ও আকর্ষণীয় ইন্টারফেসে হাতের লেখা শেখার বৈজ্ঞানিক গাইডলাইন।'
              : 'Practice handwriting anytime directly on your smartphone screen.'}
          </p>
        </div>

        {/* Center Container for Smartphone Showcase */}
        <div className="flex justify-center items-center relative">
          
          {/* Floating Decorative Glass Badges */}
          <div className="hidden md:flex absolute top-10 left-12 lg:left-32 z-20 items-center gap-3 bg-slate-900/90 border border-emerald-500/40 backdrop-blur-md px-4 py-3 rounded-2xl shadow-2xl">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-400/30">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-black text-white font-inter">৯,৮০০+ গ্র্যাজুয়েট</p>
              <p className="text-[10px] text-amber-300 font-kalpurush">সফল শিক্ষার্থী</p>
            </div>
          </div>

          <div className="hidden md:flex absolute bottom-12 right-12 lg:right-32 z-20 items-center gap-3 bg-slate-900/90 border border-amber-500/40 backdrop-blur-md px-4 py-3 rounded-2xl shadow-2xl">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-400/30">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-black text-white font-inter">৪.৯/৫ রেটিং</p>
              <p className="text-[10px] text-emerald-300 font-kalpurush">৩,২০০+ রিভিও</p>
            </div>
          </div>

          {/* Smartphone Frame Outer Container */}
          <div className="w-[320px] sm:w-[370px] bg-slate-950 rounded-[48px] p-3.5 border-[7px] border-slate-800 shadow-[0_25px_70px_-15px_rgba(16,185,129,0.35)] relative overflow-hidden group">
            
            {/* Phone Top Camera Notch / Island */}
            <div className="w-36 h-5 bg-slate-900 rounded-b-2xl mx-auto flex items-center justify-center gap-2 mb-1.5 z-30 relative">
              <div className="w-3.5 h-3.5 rounded-full bg-slate-950 border border-slate-700 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-900" />
              </div>
              <div className="w-10 h-1 rounded-full bg-slate-800" />
            </div>

            {/* Phone Status Bar */}
            <div className="flex items-center justify-between px-5 py-1 text-[11px] text-slate-300 font-mono">
              <span className="font-bold text-white">09:41</span>
              <div className="flex items-center gap-2">
                <Wifi className="w-3.5 h-3.5 text-emerald-400" />
                <span className="font-bold text-amber-300">5G</span>
                <Battery className="w-4 h-4 text-emerald-400" />
              </div>
            </div>

            {/* Smartphone Screen Content */}
            <div className="bg-gradient-to-b from-slate-900 via-emerald-950 to-slate-950 rounded-[38px] p-4 text-white space-y-3.5 border border-emerald-500/30 shadow-inner">
              
              {/* Header: Mahdi Academy */}
              <div className="flex items-center justify-between border-b border-emerald-800/60 pb-2.5">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-400 to-amber-400 text-slate-950 flex items-center justify-center font-black shadow-sm">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-xs text-white tracking-tight">Mahdi Academy</h4>
                    <span className="text-[10px] text-amber-300 font-script block leading-tight">Handwriting Care</span>
                  </div>
                </div>

                {/* Small Badge: LIVE AD */}
                <span className="text-[9px] bg-rose-500/20 text-rose-300 px-2.5 py-0.5 rounded-full border border-rose-500/40 font-bold tracking-wider animate-pulse flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
                  LIVE AD
                </span>
              </div>

              {/* Main Title & Offer Badge */}
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-black text-white font-hind tracking-tight">
                    হস্তলিপি মাস্টারকোর্স
                  </h3>
                  <span className="text-[10px] text-emerald-300 font-bold block uppercase tracking-wide">
                    Special Enrollment Offer
                  </span>
                </div>

                {/* Offer Badge: ৬৮% ছাড় */}
                <div className="bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 font-black text-xs px-3 py-1 rounded-full shadow-md border border-amber-300 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-slate-950" />
                  <span>৬৮% ছাড়</span>
                </div>
              </div>

              {/* Course Description */}
              <p className="text-xs text-slate-200 font-kalpurush bg-slate-900/80 p-2.5 rounded-xl border border-emerald-500/20 leading-relaxed">
                Master Handwriting Course in Bangla & English
              </p>

              {/* Video Preview Card */}
              <div
                onClick={onDemoClick}
                className="relative h-32 rounded-2xl overflow-hidden bg-slate-950 border border-emerald-500/40 cursor-pointer group/vid shadow-md"
              >
                <img
                  src="https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=600&q=80"
                  alt="Course Video Preview"
                  className="w-full h-full object-cover group-hover/vid:scale-105 transition-transform opacity-75"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-emerald-400 to-amber-400 text-slate-950 flex items-center justify-center shadow-xl group-hover/vid:scale-110 transition-transform">
                    <Play className="w-5 h-5 fill-current ml-0.5" />
                  </div>
                </div>

                {/* Label Overlay */}
                <div className="absolute top-2 left-2 bg-slate-950/80 text-white text-[10px] font-bold px-2 py-0.5 rounded-md border border-slate-700">
                  Course Video Preview
                </div>

                <span className="absolute bottom-2 right-2 bg-slate-950/90 text-amber-300 text-[10px] font-mono font-bold px-2 py-0.5 rounded border border-amber-500/40">
                  04:30 HD
                </span>
              </div>

              {/* Rating & Achievement Metrics */}
              <div className="grid grid-cols-2 gap-2 text-[10px]">
                <div className="bg-slate-900/90 p-2 rounded-xl border border-slate-800 flex items-center gap-1.5">
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400 shrink-0" />
                  <div>
                    <p className="font-extrabold text-white text-[11px]">4.9/5 Rating</p>
                    <p className="text-[9px] text-slate-400">(3,200+ Reviews)</p>
                  </div>
                </div>

                <div className="bg-slate-900/90 p-2 rounded-xl border border-slate-800 flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <div>
                    <p className="font-extrabold text-emerald-300 text-[11px]">Achievement</p>
                    <p className="text-[9px] text-slate-300">9,800+ Graduates</p>
                  </div>
                </div>
              </div>

              {/* Pricing Section */}
              <div className="bg-slate-900 p-3 rounded-2xl border border-emerald-500/40 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">Course Fee</span>
                  <div className="flex items-baseline gap-2 mt-0.5">
                    {/* Make the discounted price much larger and more eye-catching */}
                    <span className="text-2xl sm:text-3xl font-black text-amber-300 font-inter tracking-tight drop-shadow-md">
                      ৳990
                    </span>
                    <span className="text-xs text-slate-500 line-through font-inter font-semibold">
                      ৳2990
                    </span>
                  </div>
                </div>

                <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950 border border-emerald-500/30 px-2 py-1 rounded-lg">
                  Save ৳2000
                </span>
              </div>

              {/* Bottom CTA Button: Enroll Now */}
              <button
                onClick={() => {
                  const el = document.getElementById('courses-section');
                  el?.scrollIntoView({ behavior: 'smooth' });
                  if (onEnrollClick) onEnrollClick();
                }}
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-400 to-amber-400 hover:from-emerald-400 hover:to-amber-300 text-slate-950 font-black text-sm shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Enroll Now</span>
                <ArrowRight className="w-4 h-4 stroke-[3]" />
              </button>

              {/* Below the button note */}
              <div className="text-center pt-1">
                <p className="text-[10px] text-emerald-200 font-kalpurush flex items-center justify-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                  <span>Instant Access via bKash / Nagad</span>
                </p>
              </div>

            </div>

            {/* Phone Bottom Home Indicator Bar */}
            <div className="w-32 h-1 bg-slate-700 rounded-full mx-auto mt-3" />

          </div>

        </div>

      </div>
    </section>
  );
};

