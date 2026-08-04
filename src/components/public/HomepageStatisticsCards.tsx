import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Users,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Star,
  Award,
  BookOpen
} from 'lucide-react';

export const HomepageStatisticsCards: React.FC = () => {
  const { language } = useApp();

  // Animated counters state for 1,223 and 574
  const [studentsCount, setStudentsCount] = useState(0);
  const [completedCount, setCompletedCount] = useState(0);

  useEffect(() => {
    const duration = 1800;
    const steps = 40;
    const intervalTime = duration / steps;

    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      
      setStudentsCount(Math.min(Math.floor(progress * 1223), 1223));
      setCompletedCount(Math.min(Math.floor(progress * 574), 574));

      if (step >= steps) {
        clearInterval(timer);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  return (
    <section id="homepage-statistics" className="py-16 bg-gradient-to-b from-slate-900 via-emerald-950 to-slate-900 text-white border-t border-emerald-900/60 relative overflow-hidden transition-colors">
      
      {/* Background soft glow and ambient pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-10 right-10 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/30 text-xs font-bold uppercase tracking-widest shadow-lg">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>{language === 'bn' ? 'বাংলাদেশ ইমপ্যাক্ট' : 'Bangladesh Impact'}</span>
          </div>
          
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight font-hind">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-amber-200 to-amber-300">
              Empowering Millions Across Bangladesh
            </span>
          </h2>

          <p className="text-xs sm:text-sm text-emerald-100/90 font-kalpurush leading-relaxed">
            {language === 'bn'
              ? 'মাহদী\'স হ্যান্ডরাইটিং কেয়ারের মাধ্যমে সারাদেশের শিক্ষার্থীদের হাতের লেখা চমৎকার ও দ্রতগতিসম্পন্ন করার জাতীয় অর্জন।'
              : 'Proven national impact transforming student handwriting with certified academic excellence.'}
          </p>
        </div>

        {/* Elegant Statistics Cards (Total Registered Students & Successful Completed) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          
          {/* Card 1: Total Registered Students */}
          <div className="bg-slate-900/90 border border-emerald-500/40 rounded-3xl p-8 shadow-2xl hover:border-amber-400/60 transition-all duration-300 group relative overflow-hidden backdrop-blur-xl flex flex-col justify-between">
            <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-400" />

            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border border-emerald-400/40 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
                  <Users className="w-8 h-8 text-emerald-300" />
                </div>
                <span className="text-xs font-black bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded-full border border-emerald-400/30 uppercase tracking-wider">
                  64 Districts
                </span>
              </div>

              <h3 className="text-4xl sm:text-5xl font-black text-white font-inter tracking-tight flex items-baseline gap-1">
                <span>{studentsCount.toLocaleString()}</span>
              </h3>

              <p className="font-extrabold text-lg text-amber-300 mt-2 font-hind">
                Total Registered Students
              </p>
              <p className="text-xs text-slate-300 font-kalpurush mt-1">
                {language === 'bn' ? 'সারাদেশের প্রাথমিক ও মাধ্যমিক শ্রেণির নিবন্ধিত শিক্ষার্থী' : 'Enrolled students across Bangladesh'}
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-800 flex items-center gap-2 text-xs font-semibold text-emerald-400">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Verified Enrolment Database</span>
            </div>
          </div>

          {/* Card 2: Successful Completed */}
          <div className="bg-slate-900/90 border border-amber-500/40 rounded-3xl p-8 shadow-2xl hover:border-emerald-400/60 transition-all duration-300 group relative overflow-hidden backdrop-blur-xl flex flex-col justify-between">
            <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-amber-400 via-amber-300 to-emerald-400" />

            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500/20 to-amber-300/20 border border-amber-400/40 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
                  <Award className="w-8 h-8 text-amber-300" />
                </div>
                <span className="text-xs font-black bg-amber-500/20 text-amber-300 px-3 py-1 rounded-full border border-amber-400/30 uppercase tracking-wider">
                  Certified
                </span>
              </div>

              <h3 className="text-4xl sm:text-5xl font-black text-amber-300 font-inter tracking-tight flex items-baseline gap-1">
                <span>{completedCount.toLocaleString()}</span>
              </h3>

              <p className="font-extrabold text-lg text-emerald-300 mt-2 font-hind">
                Successful Completed
              </p>
              <p className="text-xs text-slate-300 font-kalpurush mt-1">
                {language === 'bn' ? 'সফলভাবে টেস্ট সম্পন্ন করে চূড়ান্ত সার্টিফিকেট অর্জনকারী' : 'Certified course completion graduates'}
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-800 flex items-center gap-2 text-xs font-semibold text-amber-300">
              <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Govt Registered Certification</span>
            </div>
          </div>

        </div>

        {/* Bottom Guarantee Banner */}
        <div className="mt-12 max-w-4xl mx-auto bg-slate-950/80 border border-emerald-500/30 rounded-2xl p-4 sm:p-5 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-amber-400 text-slate-950 flex items-center justify-center font-bold shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <p className="font-extrabold text-sm text-white font-hind">
                {language === 'bn' ? 'বাংলাদেশ সরকারি নিবন্ধিত ও আইএসও ৯০০১ সার্টিফাইড একাডেমি' : 'Govt Registered & ISO Certified ERP Academy'}
              </p>
              <p className="text-xs text-slate-400 font-kalpurush">
                Reg: MHA/REG/2026 • Mahdi's Handwriting Care
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-bold text-amber-300 bg-amber-500/10 px-4 py-2 rounded-xl border border-amber-400/30 shrink-0">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            <span>4.9/5 Student Rating</span>
          </div>
        </div>

      </div>
    </section>
  );
};

