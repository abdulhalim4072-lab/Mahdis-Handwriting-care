import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Course } from '../../types';
import { BEFORE_AFTER_SAMPLES, FAQS, TESTIMONIALS } from '../../data/mockData';
import { PaymentGatewayModal } from '../payments/PaymentGatewayModal';
import { StudentStatsSection } from './StudentStatsSection';
import { SmartphoneCourseAdMockup } from './SmartphoneCourseAdMockup';
import { AIHandwritingEvaluator } from '../assessment/AIHandwritingEvaluator';
import { HomepageStatisticsCards } from './HomepageStatisticsCards';
import {
  Sparkles,
  Play,
  CheckCircle,
  Users,
  Award,
  BookOpen,
  Star,
  ArrowRight,
  Sliders,
  ChevronDown,
  HelpCircle,
  PhoneCall,
  X,
  FileText,
  Brain,
  Zap,
  Wifi,
  Battery,
  ShieldCheck
} from 'lucide-react';

export const PublicHomepage: React.FC = () => {
  const { language, courses, setRole } = useApp();

  const [selectedCourseForPayment, setSelectedCourseForPayment] = useState<Course | null>(null);
  const [selectedDemoCourse, setSelectedDemoCourse] = useState<Course | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [activeTabCategory, setActiveTabCategory] = useState<string>('All');

  const filteredCourses =
    activeTabCategory === 'All'
      ? courses
      : courses.filter(c => c.category === activeTabCategory);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-emerald-950 via-emerald-900 to-slate-900 text-white py-16 sm:py-24">
        {/* Decorative Grid Lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#05966915_1px,transparent_1px),linear-gradient(to_bottom,#05966915_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Hero Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-800/60 border border-emerald-500/30 text-emerald-300 text-xs font-bold tracking-wide shadow-inner mx-auto lg:mx-0">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <span>
                  {language === 'bn'
                    ? 'বাংলাদেশের ১ নম্বর অনলাইন হস্তলিপি ইনস্টিটিউট'
                    : '#1 Online Handwriting Academy in Bangladesh'}
                </span>
              </div>

              {/* SINGLE-LINE MAIN HERO TITLE */}
              <div className="space-y-2 py-1">
                <h1 className="text-4xl sm:text-6xl lg:text-7xl font-script tracking-wide text-amber-300 drop-shadow-md leading-tight">
                  Mahdi's Handwriting Care
                </h1>
                <p className="text-base sm:text-xl font-hind text-emerald-200 font-bold">
                  {language === 'bn' ? 'মাহদী\'স হ্যান্ডরাইটিং কেয়ার | হাতের লেখা করুন সুন্দর ও দ্রুত' : 'Improve Your Handwriting Fast & Neat'}
                </p>
              </div>

              <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                {language === 'bn'
                  ? 'বিজ্ঞানসম্মত উপায়ে মাত্র ৪ সপ্তাহে বাংলা, ইংরেজি, আরবি ও উর্দু হাতের লেখা সুন্দর করুন। পরীক্ষার খাতায় দ্বিগুণ গতিতে স্পষ্ট ও আকর্ষণীয় লেখার বিশেষ কৌশল শিখুন।'
                  : 'Scientific online handwriting courses for Bangla, English, Arabic & Urdu. Double your exam writing speed with elegant line alignment, matra perfection, and neat presentation.'}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <button
                  onClick={() => {
                    const el = document.getElementById('courses-section');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full sm:w-auto px-7 py-4 bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-black text-sm rounded-2xl shadow-xl shadow-emerald-500/20 flex items-center justify-center gap-2 transition-transform hover:scale-105"
                >
                  <BookOpen className="w-5 h-5" />
                  <span>{language === 'bn' ? 'এখনই এনরোল করুন' : 'Enroll Now'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => setSelectedDemoCourse(courses[0])}
                  className="w-full sm:w-auto px-6 py-4 bg-emerald-900/80 hover:bg-emerald-800 text-white font-bold text-sm rounded-2xl border border-emerald-600/40 flex items-center justify-center gap-2.5 transition-all"
                >
                  <div className="w-7 h-7 rounded-full bg-emerald-500/30 flex items-center justify-center text-emerald-300">
                    <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                  </div>
                  <span>{language === 'bn' ? 'ফ্রি ডেমো ক্লাস দেখুন' : 'Free Demo Class'}</span>
                </button>
              </div>

              {/* Key Trust Signals */}
              <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-emerald-200">
                <span className="flex items-center gap-1.5 font-medium">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  {language === 'bn' ? '১০০% অনলাইন টিউটোরিয়াল' : '100% Online Tutorials'}
                </span>
                <span className="flex items-center gap-1.5 font-medium">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  {language === 'bn' ? 'কিউআর কোডসহ লাইফটাইম সনদ' : 'Verified QR Certificate'}
                </span>
                <span className="flex items-center gap-1.5 font-medium">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  {language === 'bn' ? 'বিকাশ/নগদ পেমেন্ট' : 'bKash / Nagad Direct'}
                </span>
              </div>

            </div>

            {/* Right Hero Smartphone Display Ad Showcase */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center">
              
              {/* Header pill & Title above smartphone */}
              <div className="text-center mb-3 space-y-1">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/30 text-[10px] font-bold uppercase tracking-widest shadow-md">
                  <Zap className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  <span>SMARTPHONE DISPLAY AD</span>
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold text-white tracking-tight leading-snug font-hind">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-amber-200 to-amber-300">
                    Explore Our Master Course On Your Smartphone Display
                  </span>
                </h3>
                <p className="text-[11px] text-emerald-100/80 font-kalpurush">
                  Practice handwriting anytime directly on your smartphone screen.
                </p>
              </div>

              {/* Compact Smartphone Chassis Frame */}
              <div className="w-[300px] sm:w-[330px] bg-slate-950 rounded-[40px] p-3 border-[5px] border-slate-800 shadow-[0_20px_50px_-10px_rgba(16,185,129,0.3)] relative overflow-hidden group">
                
                {/* Phone Top Camera Notch / Island */}
                <div className="w-28 h-4 bg-slate-900 rounded-b-xl mx-auto flex items-center justify-center gap-1.5 mb-1 z-30 relative">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-950 border border-slate-700 flex items-center justify-center">
                    <div className="w-1 h-1 rounded-full bg-blue-900" />
                  </div>
                  <div className="w-8 h-1 rounded-full bg-slate-800" />
                </div>

                {/* Phone Status Bar */}
                <div className="flex items-center justify-between px-3.5 py-0.5 text-[10px] text-slate-300 font-mono">
                  <span className="font-bold text-white">09:41</span>
                  <div className="flex items-center gap-1.5">
                    <Wifi className="w-3 h-3 text-emerald-400" />
                    <span className="font-bold text-amber-300">5G</span>
                    <Battery className="w-3.5 h-3.5 text-emerald-400" />
                  </div>
                </div>

                {/* Smartphone Screen Inner Content */}
                <div className="bg-gradient-to-b from-slate-900 via-emerald-950 to-slate-950 rounded-[32px] p-3 text-white space-y-2.5 border border-emerald-500/30 shadow-inner">
                  
                  {/* Header: Mahdi Academy */}
                  <div className="flex items-center justify-between border-b border-emerald-800/60 pb-2">
                    <div className="flex items-center gap-1.5">
                      <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-emerald-400 to-amber-400 text-slate-950 flex items-center justify-center font-black shadow-sm">
                        <BookOpen className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <h4 className="font-extrabold text-[11px] text-white tracking-tight">Mahdi Academy</h4>
                        <span className="text-[9px] text-amber-300 font-script block leading-tight">Handwriting Care</span>
                      </div>
                    </div>

                    {/* Small Badge: LIVE AD */}
                    <span className="text-[8px] bg-rose-500/20 text-rose-300 px-2 py-0.5 rounded-full border border-rose-500/40 font-bold tracking-wider animate-pulse flex items-center gap-1">
                      <span className="w-1 h-1 rounded-full bg-rose-500"></span>
                      LIVE AD
                    </span>
                  </div>

                  {/* Main Title & Offer Badge */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-black text-white font-hind tracking-tight">
                        হস্তলিপি মাস্টারকোর্স
                      </h4>
                      <span className="text-[9px] text-emerald-300 font-bold block uppercase tracking-wide">
                        Special Enrollment Offer
                      </span>
                    </div>

                    {/* Offer Badge: ৬৮% ছাড় */}
                    <div className="bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 font-black text-[10px] px-2.5 py-0.5 rounded-full shadow-md border border-amber-300 flex items-center gap-1">
                      <Sparkles className="w-2.5 h-2.5 text-slate-950" />
                      <span>৬৮% ছাড়</span>
                    </div>
                  </div>

                  {/* Course Description */}
                  <p className="text-[10px] text-slate-200 font-kalpurush bg-slate-900/80 p-2 rounded-xl border border-emerald-500/20 leading-tight">
                    Master Handwriting Course in Bangla & English
                  </p>

                  {/* Video Preview Card */}
                  <div
                    onClick={() => setSelectedDemoCourse(courses[0])}
                    className="relative h-24 rounded-xl overflow-hidden bg-slate-950 border border-emerald-500/40 cursor-pointer group/vid shadow-md"
                  >
                    <img
                      src="https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=600&q=80"
                      alt="Course Video Preview"
                      className="w-full h-full object-cover group-hover/vid:scale-105 transition-transform opacity-75"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent flex items-center justify-center">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-r from-emerald-400 to-amber-400 text-slate-950 flex items-center justify-center shadow-lg group-hover/vid:scale-110 transition-transform">
                        <Play className="w-4 h-4 fill-current ml-0.5" />
                      </div>
                    </div>

                    {/* Label Overlay */}
                    <div className="absolute top-1.5 left-1.5 bg-slate-950/80 text-white text-[9px] font-bold px-1.5 py-0.5 rounded border border-slate-700">
                      Course Video Preview
                    </div>

                    <span className="absolute bottom-1.5 right-1.5 bg-slate-950/90 text-amber-300 text-[9px] font-mono font-bold px-1.5 py-0.5 rounded border border-amber-500/40">
                      04:30 HD
                    </span>
                  </div>

                  {/* Rating & Achievement Metrics */}
                  <div className="grid grid-cols-2 gap-1.5 text-[9px]">
                    <div className="bg-slate-900/90 p-1.5 rounded-lg border border-slate-800 flex items-center gap-1">
                      <Star className="w-3 h-3 text-amber-400 fill-amber-400 shrink-0" />
                      <div>
                        <p className="font-extrabold text-white text-[10px]">4.9/5 Rating</p>
                        <p className="text-[8px] text-slate-400">(3,200+ Reviews)</p>
                      </div>
                    </div>

                    <div className="bg-slate-900/90 p-1.5 rounded-lg border border-slate-800 flex items-center gap-1">
                      <Award className="w-3 h-3 text-emerald-400 shrink-0" />
                      <div>
                        <p className="font-extrabold text-emerald-300 text-[10px]">Achievement</p>
                        <p className="text-[8px] text-slate-300">9,800+ Graduates</p>
                      </div>
                    </div>
                  </div>

                  {/* Pricing Section */}
                  <div className="bg-slate-900 p-2 rounded-xl border border-emerald-500/40 flex items-center justify-between">
                    <div>
                      <span className="text-[9px] text-slate-400 uppercase font-bold tracking-wider block">Course Fee</span>
                      <div className="flex items-baseline gap-1.5 mt-0.5">
                        <span className="text-xl sm:text-2xl font-black text-amber-300 font-inter tracking-tight drop-shadow-md">
                          ৳990
                        </span>
                        <span className="text-[10px] text-slate-500 line-through font-inter font-semibold">
                          ৳2990
                        </span>
                      </div>
                    </div>

                    <span className="text-[9px] font-bold text-emerald-400 bg-emerald-950 border border-emerald-500/30 px-1.5 py-0.5 rounded">
                      Save ৳2000
                    </span>
                  </div>

                  {/* Bottom CTA Button: Enroll Now */}
                  <button
                    onClick={() => {
                      const el = document.getElementById('courses-section');
                      el?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-400 to-amber-400 hover:from-emerald-400 hover:to-amber-300 text-slate-950 font-black text-xs shadow-lg hover:scale-[1.02] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Enroll Now</span>
                    <ArrowRight className="w-3.5 h-3.5 stroke-[3]" />
                  </button>

                  {/* Below the button note */}
                  <div className="text-center pt-0.5">
                    <p className="text-[9px] text-emerald-200 font-kalpurush flex items-center justify-center gap-1">
                      <ShieldCheck className="w-3 h-3 text-amber-400" />
                      <span>Instant Access via bKash / Nagad</span>
                    </p>
                  </div>

                </div>

                {/* Phone Bottom Home Indicator Bar */}
                <div className="w-24 h-1 bg-slate-700 rounded-full mx-auto mt-2" />

              </div>

            </div>

          </div>
        </div>
      </section>

      {/* AVAILABLE COURSES SECTION */}
      <section id="courses-section" className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950 px-3 py-1 rounded-full border border-emerald-300 dark:border-emerald-800">
            {language === 'bn' ? 'কোর্স ক্যাটালগ' : 'Course Catalog'}
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white">
            {language === 'bn' ? 'আমাদের বিশেষায়িত হস্তলিপি কোর্সসমূহ' : 'Explore Our Specialized Courses'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            {language === 'bn'
              ? 'বাংলা, ইংরেজি, আরবি ও উর্দু ভাষা অনুসারে সাজানো বৈজ্ঞানিক কোর্স মডেল'
              : 'Choose your handwriting target from our expert curated curriculum'}
          </p>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            {['All', 'Bangla', 'English', 'Arabic', 'Urdu', 'Master'].map(cat => (
              <button
                key={cat}
                onClick={() => setActiveTabCategory(cat)}
                className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  activeTabCategory === cat
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Course Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map(course => (
            <div
              key={course.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col group"
            >
              {/* Course Thumbnail Image */}
              <div className="relative h-48 overflow-hidden bg-slate-800">
                <img
                  src={course.image}
                  alt={course.titleEn}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
                
                {/* Badge */}
                {course.badgeBn && (
                  <span className="absolute top-3 left-3 bg-amber-500 text-slate-950 text-[10px] font-extrabold px-2.5 py-1 rounded-full shadow-md">
                    {language === 'bn' ? course.badgeBn : course.badgeEn}
                  </span>
                )}

                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
                  <span className="flex items-center gap-1 font-semibold">
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    {course.rating} ({course.enrolledStudents} {language === 'bn' ? 'শিক্ষার্থী' : 'enrolled'})
                  </span>
                  <span className="bg-slate-950/80 px-2 py-0.5 rounded text-[11px] font-mono">
                    {course.durationWeeks} {language === 'bn' ? 'সপ্তাহ' : 'weeks'} ({course.totalClasses} {language === 'bn' ? 'ক্লাস' : 'classes'})
                  </span>
                </div>
              </div>

              {/* Course Info Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="font-extrabold text-base sm:text-lg text-slate-900 dark:text-white leading-snug">
                    {language === 'bn' ? course.titleBn : course.titleEn}
                  </h3>
                  <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold mt-1">
                    👨‍🏫 {course.teacherName} ({course.teacherTitle})
                  </p>

                  <ul className="mt-4 space-y-2 text-xs text-slate-600 dark:text-slate-300">
                    {(language === 'bn' ? course.benefitsBn : course.benefitsEn).map((b, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Pricing & Actions */}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] text-slate-400 block uppercase font-bold">{language === 'bn' ? 'কোর্স ফি' : 'Course Fee'}</span>
                    <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400">
                      ৳{course.fee}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSelectedDemoCourse(course)}
                      className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200"
                      title="Watch Demo"
                    >
                      <Play className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setSelectedCourseForPayment(course)}
                      className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5"
                    >
                      <span>{language === 'bn' ? 'এনরোল করুন' : 'Enroll'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. SMARTPHONE MOCKUP SECTION (Course Ad Showcase) */}
      <SmartphoneCourseAdMockup
        onEnrollClick={() => {
          const el = document.getElementById('courses-section');
          el?.scrollIntoView({ behavior: 'smooth' });
        }}
        onDemoClick={() => setSelectedDemoCourse(courses[0])}
      />

      {/* 4. AI HANDWRITING EVALUATION TOOL SECTION (Directly Below Smartphone Mockup) */}
      <AIHandwritingEvaluator />

      {/* STUDENT STATISTICS ANALYTICS SECTION */}
      <StudentStatsSection />
      <section className="bg-slate-100 dark:bg-slate-900/60 py-16 sm:py-24 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center space-y-3 max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950 px-3 py-1 rounded-full border border-emerald-300 dark:border-emerald-800">
              {language === 'bn' ? 'হ্যান্ডরাইটিং গ্যালারি' : 'Transformation Gallery'}
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white">
              {language === 'bn' ? 'শিক্ষার্থীদের হাতের লেখার আগে ও পরের পরিবর্তন' : 'Real Student Before & After Specimens'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              {language === 'bn'
                ? 'অনলাইন কোর্সের মাধ্যমে কীভাবে বাংলা ও ইংরেজি লেখার মান আমূল পরিবর্তন হয় তার বাস্তব প্রমাণ'
                : 'See authentic improvements achieved within 4 to 6 weeks'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {BEFORE_AFTER_SAMPLES.map(sample => (
              <div
                key={sample.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl shadow-lg space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                      {language === 'bn' ? sample.titleBn : sample.titleEn}
                    </h3>
                    <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                      👤 {sample.studentName} • {sample.courseName}
                    </p>
                  </div>
                  <span className="text-xs font-extrabold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 px-3 py-1 rounded-full border border-emerald-300 dark:border-emerald-800">
                    +{sample.improvementPercentage}% Improvement ({sample.weeksTaken} {language === 'bn' ? 'সপ্তাহ' : 'weeks'})
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="bg-slate-50 dark:bg-slate-950 p-3 rounded-2xl border border-slate-200 dark:border-slate-800">
                    <p className="text-[11px] font-bold text-rose-500 uppercase mb-2">
                      {language === 'bn' ? '১ম দিনের নমুনা (কোণ ও মাত্রা অনিয়মিত)' : 'Day 1 Baseline'}
                    </p>
                    <img
                      src={sample.beforeImg}
                      alt="Before sample"
                      className="w-full h-28 object-contain rounded bg-white p-1"
                    />
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-950 p-3 rounded-2xl border border-emerald-500/30">
                    <p className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 uppercase mb-2">
                      {language === 'bn' ? 'কোর্স শেষের নমুনা (নিখুঁত মাত্রা)' : 'Final Graduation Specimen'}
                    </p>
                    <img
                      src={sample.afterImg}
                      alt="After sample"
                      className="w-full h-28 object-contain rounded bg-white p-1"
                    />
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white">
            {language === 'bn' ? 'অভিভাবক ও শিক্ষার্থীদের মতামত' : 'What Parents & Students Say'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            {language === 'bn'
              ? 'সারাদেশের হাজারো সন্তুষ্ট শিক্ষার্থী ও অভিভাবকদের অভিজ্ঞতা'
              : 'Trusted by thousands of families across Bangladesh'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map(t => (
            <div
              key={t.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl shadow-md space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 italic leading-relaxed">
                  "{language === 'bn' ? t.textBn : t.textEn}"
                </p>
              </div>

              <div className="flex items-center gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover border border-emerald-500"
                />
                <div>
                  <h4 className="font-bold text-xs text-slate-900 dark:text-white">{t.name}</h4>
                  <p className="text-[11px] text-slate-500">{t.role} ({t.district})</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="bg-slate-100 dark:bg-slate-900/40 py-16 sm:py-24 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              {language === 'bn' ? 'সাধারণ জিজ্ঞাসা (FAQ)' : 'Frequently Asked Questions'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              {language === 'bn'
                ? 'কোর্স সংক্রান্ত যে কোনো প্রশ্নের দ্রুত উত্তর'
                : 'Everything you need to know about BHAMS online courses'}
            </p>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden transition-all"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full p-4 text-left font-bold text-xs sm:text-sm flex items-center justify-between text-slate-900 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400"
                  >
                    <span>{language === 'bn' ? faq.qBn : faq.qEn}</span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 pt-1 text-xs text-slate-600 dark:text-slate-300 border-t border-slate-100 dark:border-slate-800 leading-relaxed">
                      {language === 'bn' ? faq.aBn : faq.aEn}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 5. HOMEPAGE MILESTONE STATISTICS CARDS (At the bottom of the page) */}
      <HomepageStatisticsCards />

      {/* DEMO CLASS VIDEO MODAL */}
      {selectedDemoCourse && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-2xl w-full p-6 space-y-4 shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                  🎥 {language === 'bn' ? 'ফ্রি ডেমো ক্লাস টিউটোরিয়াল' : 'Free Demo Class Tutorial'}
                </h3>
                <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                  {selectedDemoCourse.titleBn}
                </p>
              </div>
              <button
                onClick={() => setSelectedDemoCourse(null)}
                className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Video Player Box */}
            <div className="aspect-video bg-slate-950 rounded-2xl overflow-hidden relative flex items-center justify-center border border-slate-800">
              <iframe
                src={selectedDemoCourse.demoVideoUrl}
                title="Demo Class Video"
                className="w-full h-full"
                allowFullScreen
              ></iframe>
            </div>

            <div className="flex items-center justify-between pt-2">
              <p className="text-xs text-slate-500">
                {language === 'bn'
                  ? 'প্র্যাকটিস করার জন্য ডেমো ওয়ার্কবুক শিট ডাউনলোড করুন।'
                  : 'Download free practice grid sheets to follow along.'}
              </p>
              <button
                onClick={() => {
                  setSelectedCourseForPayment(selectedDemoCourse);
                  setSelectedDemoCourse(null);
                }}
                className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow"
              >
                {language === 'bn' ? 'সম্পূর্ণ কোর্সে ভর্তি হন' : 'Enroll Full Course'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PAYMENT GATEWAY MODAL */}
      {selectedCourseForPayment && (
        <PaymentGatewayModal
          course={selectedCourseForPayment}
          onClose={() => setSelectedCourseForPayment(null)}
          onSuccess={() => {
            setSelectedCourseForPayment(null);
            setRole('student');
          }}
        />
      )}

    </div>
  );
};
