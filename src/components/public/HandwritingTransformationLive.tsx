import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { BEFORE_AFTER_SAMPLES } from '../../data/mockData';
import { BeforeAfterSample } from '../../types';
import {
  Sparkles,
  Sliders,
  CheckCircle2,
  Maximize2,
  X,
  ArrowRight,
  Zap,
  Star,
  Layers
} from 'lucide-react';

export const HandwritingTransformationLive: React.FC = () => {
  const { language } = useApp();
  const [selectedLang, setSelectedLang] = useState<'all' | 'bangla' | 'english' | 'arabic'>('all');
  const [activeSampleIndex, setActiveSampleIndex] = useState(0);
  const [sliderPos, setSliderPos] = useState(50);
  const [viewMode, setViewMode] = useState<'slider' | 'cards'>('slider');
  const [zoomSample, setZoomSample] = useState<BeforeAfterSample | null>(null);

  const filteredSamples = BEFORE_AFTER_SAMPLES.filter(
    s => selectedLang === 'all' || s.language === selectedLang
  );

  const activeSample = filteredSamples[activeSampleIndex] || filteredSamples[0] || BEFORE_AFTER_SAMPLES[0];

  return (
    <section id="transformation-live" className="py-16 bg-slate-900 text-white relative overflow-hidden transition-colors">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold uppercase tracking-widest mb-3">
            <Zap className="w-4 h-4 text-amber-400" />
            <span>{language === 'bn' ? 'বাস্তব শিক্ষার্থী সাফল্য' : 'Real Student Transformations'}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight font-hind">
            {language === 'bn' ? 'হ্যান্ডরাইটিং ট্রান্সফরমেশন লাইভ' : 'Handwriting Transformation Live Showcase'}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed font-kalpurush">
            {language === 'bn'
              ? 'কোর্সে ভর্তির পূর্বে ও মাত্র ৩ থেকে ৪ সপ্তাহ অনুশীলনের পরের বাস্তব হাতের লেখার তুলনামূলক পরিবর্তন লাইভ স্লাইডার দিয়ে নিজেই পরীক্ষা করুন।'
              : 'Slide to compare the exact before-and-after handwriting results of students after completing Mahdi Academy training.'}
          </p>

          {/* Filter Categories */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            <button
              onClick={() => { setSelectedLang('all'); setActiveSampleIndex(0); }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedLang === 'all'
                  ? 'bg-emerald-500 text-slate-950 shadow-lg scale-105'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {language === 'bn' ? 'সব রূপান্তর' : 'All Transformations'}
            </button>
            <button
              onClick={() => { setSelectedLang('bangla'); setActiveSampleIndex(0); }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedLang === 'bangla'
                  ? 'bg-emerald-500 text-slate-950 shadow-lg scale-105'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              🇧🇩 {language === 'bn' ? 'বাংলা সুন্দর লেখা' : 'Bangla Script'}
            </button>
            <button
              onClick={() => { setSelectedLang('english'); setActiveSampleIndex(0); }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedLang === 'english'
                  ? 'bg-emerald-500 text-slate-950 shadow-lg scale-105'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              🇬🇧 {language === 'bn' ? 'ইংরেজি কার্সিভ' : 'English Cursive'}
            </button>
            <button
              onClick={() => { setSelectedLang('arabic'); setActiveSampleIndex(0); }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedLang === 'arabic'
                  ? 'bg-emerald-500 text-slate-950 shadow-lg scale-105'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              🌙 {language === 'bn' ? 'আরবি নাসখ' : 'Arabic Naskh'}
            </button>
          </div>
        </div>

        {/* View Mode Switcher Header */}
        <div className="flex items-center justify-between mb-6 bg-slate-950 p-2 rounded-2xl border border-slate-800">
          <div className="flex items-center gap-2 pl-2">
            <span className="text-xs text-emerald-400 font-bold flex items-center gap-1.5 font-kalpurush">
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              {language === 'bn' ? 'শিক্ষার্থীর সংখ্যা:' : 'Sample count:'} {filteredSamples.length} টি লাইভ কেস স্টাডি
            </span>
          </div>

          <div className="flex items-center bg-slate-900 p-1 rounded-xl">
            <button
              onClick={() => setViewMode('slider')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                viewMode === 'slider' ? 'bg-emerald-500 text-slate-950' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>{language === 'bn' ? 'লাইভ স্লাইডার ভিউ' : 'Interactive Slider'}</span>
            </button>
            <button
              onClick={() => setViewMode('cards')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                viewMode === 'cards' ? 'bg-emerald-500 text-slate-950' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{language === 'bn' ? 'কার্ড গ্রিড ভিউ' : 'Card Grid'}</span>
            </button>
          </div>
        </div>

        {/* MODE 1: Interactive Before/After Comparison Slider */}
        {viewMode === 'slider' && activeSample && (
          <div className="bg-slate-950/90 border border-emerald-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Left Column: Student Details & Info Panel */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <span className="text-xs font-bold bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded-full border border-emerald-500/30">
                    {activeSample.className || 'Class 1'} • {activeSample.district || 'Dhaka'}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white mt-3 font-hind">
                    {activeSample.titleBn}
                  </h3>
                  <p className="text-sm text-slate-300 font-kalpurush mt-1">
                    {language === 'bn' ? 'শিক্ষার্থী:' : 'Student:'} <strong className="text-emerald-300">{activeSample.studentName}</strong>
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {language === 'bn' ? 'কোর্স:' : 'Course:'} {activeSample.courseName}
                  </p>
                </div>

                {/* Performance Metrics */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 text-center">
                    <p className="text-xs text-rose-400 font-medium">{language === 'bn' ? 'ভর্তির পূর্বের স্কোর' : 'Before Score'}</p>
                    <p className="text-2xl font-black text-rose-400 mt-1 font-inter">{activeSample.beforeScore || 35}/100</p>
                    <span className="text-[10px] text-slate-400">{language === 'bn' ? 'আকাবাঁকা ও অস্পষ্ট' : 'Messy / Weak'}</span>
                  </div>
                  <div className="bg-slate-900 p-4 rounded-2xl border border-emerald-500/40 text-center">
                    <p className="text-xs text-emerald-400 font-medium">{language === 'bn' ? 'বর্তমান স্কোর' : 'After Score'}</p>
                    <p className="text-2xl font-black text-emerald-400 mt-1 font-inter">{activeSample.afterScore || 94}/100</p>
                    <span className="text-[10px] text-emerald-300 font-bold">{language === 'bn' ? 'সোজা ও আকর্ষণীয়' : 'Neat & Straight'}</span>
                  </div>
                </div>

                <div className="bg-emerald-950/60 border border-emerald-500/30 p-4 rounded-2xl flex items-center justify-between">
                  <div>
                    <p className="text-xs text-emerald-200 font-medium">{language === 'bn' ? 'মোট সময় লেগেছে:' : 'Time Taken:'}</p>
                    <p className="text-lg font-bold text-white font-kalpurush">{activeSample.weeksTaken} সপ্তাহ (২১ দিন প্র্যাকটিস)</p>
                  </div>
                  <div className="bg-emerald-500 text-slate-950 font-extrabold text-sm px-3.5 py-2 rounded-xl shadow-md">
                    +{activeSample.improvementPercentage}% {language === 'bn' ? 'উন্নতি' : 'Improvement'}
                  </div>
                </div>

                {/* Sample Selector Thumbnails */}
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 font-kalpurush">
                    {language === 'bn' ? 'অন্যান্য রূপান্তর সিলেক্ট করুন:' : 'Select Other Case Studies:'}
                  </p>
                  <div className="flex items-center gap-2 overflow-x-auto pb-2">
                    {filteredSamples.map((sample, idx) => (
                      <button
                        key={sample.id}
                        onClick={() => setActiveSampleIndex(idx)}
                        className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
                          activeSampleIndex === idx
                            ? 'bg-emerald-500 text-slate-950 border-emerald-400 scale-105 shadow-md'
                            : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        {sample.studentName.split(' ')[0]} ({sample.className || 'Cls'})
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Interactive Before/After Comparison Image Slider */}
              <div className="lg:col-span-7">
                <div className="relative h-80 sm:h-96 rounded-2xl overflow-hidden border-2 border-emerald-500/40 shadow-2xl bg-white select-none group">
                  
                  {/* AFTER Image (Bottom Layer) */}
                  <img
                    src={activeSample.afterImg}
                    alt="After Handwriting"
                    className="absolute inset-0 w-full h-full object-contain p-4 bg-emerald-50/30"
                  />
                  <div className="absolute top-4 right-4 bg-emerald-600 text-white font-bold text-xs px-3 py-1 rounded-full shadow-lg z-10 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{language === 'bn' ? 'কোর্সের পর (নিখুঁত)' : 'AFTER COURSE'}</span>
                  </div>

                  {/* BEFORE Image (Top Layer clipped by sliderPos) */}
                  <div
                    className="absolute inset-y-0 left-0 bg-rose-50/40 overflow-hidden"
                    style={{ width: `${sliderPos}%` }}
                  >
                    <img
                      src={activeSample.beforeImg}
                      alt="Before Handwriting"
                      className="absolute inset-0 w-full h-full object-contain p-4"
                      style={{ width: '100%', maxWidth: 'none' }}
                    />
                    <div className="absolute top-4 left-4 bg-rose-600 text-white font-bold text-xs px-3 py-1 rounded-full shadow-lg z-10">
                      {language === 'bn' ? 'ভর্তির পূর্বে (আকাবাঁকা)' : 'BEFORE COURSE'}
                    </div>
                  </div>

                  {/* Vertical Divider Drag Bar */}
                  <div
                    className="absolute inset-y-0 w-1 bg-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.8)] cursor-ew-resize z-20"
                    style={{ left: `${sliderPos}%` }}
                  >
                    <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center shadow-xl border-2 border-white font-bold text-xs">
                      ↔
                    </div>
                  </div>

                  {/* Range Input overlay for easy mouse/touch dragging */}
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={sliderPos}
                    onChange={e => setSliderPos(Number(e.target.value))}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
                  />

                  {/* Zoom Fullscreen Trigger */}
                  <button
                    onClick={() => setZoomSample(activeSample)}
                    className="absolute bottom-4 right-4 p-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-900 text-white z-40 transition-colors shadow-lg"
                    title="Zoom sample full screen"
                  >
                    <Maximize2 className="w-4 h-4 text-emerald-400" />
                  </button>
                </div>

                <p className="text-center text-xs text-slate-400 mt-3 font-kalpurush">
                  💡 {language === 'bn' ? 'স্লাইডারটি বাঁয়ে ও ডানে টেনে রূপান্তর নিখুঁতভাবে পরীক্ষা করুন।' : 'Drag the slider handle left and right to inspect the before/after differences.'}
                </p>
              </div>

            </div>

          </div>
        )}

        {/* MODE 2: Card Grid View */}
        {viewMode === 'cards' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSamples.map(sample => (
              <div
                key={sample.id}
                className="bg-slate-950 border border-slate-800 rounded-3xl p-5 hover:border-emerald-500/50 transition-all shadow-xl space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-white text-base font-hind">{sample.studentName}</h4>
                    <p className="text-xs text-emerald-400 font-kalpurush">{sample.className || 'Class'} • {sample.district || 'BD'}</p>
                  </div>
                  <span className="text-xs font-black bg-emerald-500/20 text-emerald-300 px-2.5 py-1 rounded-lg border border-emerald-500/30">
                    +{sample.improvementPercentage}%
                  </span>
                </div>

                {/* Side-by-Side Images */}
                <div className="grid grid-cols-2 gap-2 bg-white rounded-2xl p-2">
                  <div className="border-r border-slate-200 pr-1 text-center">
                    <span className="text-[10px] font-bold text-rose-600 block mb-1">BEFORE</span>
                    <img src={sample.beforeImg} alt="Before" className="h-28 w-full object-contain" />
                  </div>
                  <div className="pl-1 text-center">
                    <span className="text-[10px] font-bold text-emerald-600 block mb-1">AFTER</span>
                    <img src={sample.afterImg} alt="After" className="h-28 w-full object-contain" />
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-300 font-kalpurush pt-2 border-t border-slate-900">
                  <span>{sample.courseName}</span>
                  <button
                    onClick={() => setZoomSample(sample)}
                    className="text-emerald-400 hover:underline flex items-center gap-1 font-bold"
                  >
                    <span>{language === 'bn' ? 'জুম করে দেখুন' : 'Zoom Sample'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* Fullscreen Sample Zoom Modal */}
      {zoomSample && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 max-w-4xl w-full text-white relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setZoomSample(null)}
              className="absolute top-4 right-4 p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-bold font-hind mb-1">{zoomSample.titleBn}</h3>
            <p className="text-xs text-emerald-400 font-kalpurush mb-6">
              {zoomSample.studentName} ({zoomSample.className}) • {zoomSample.courseName}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-6 rounded-2xl text-slate-900">
              <div className="border border-rose-200 bg-rose-50/50 p-4 rounded-xl text-center">
                <span className="font-bold text-xs bg-rose-600 text-white px-3 py-1 rounded-full uppercase tracking-wider">
                  {language === 'bn' ? 'ভর্তির পূর্বে (স্কোর: ৩-৪/১০)' : 'Before Training'}
                </span>
                <img src={zoomSample.beforeImg} alt="Before" className="w-full h-48 object-contain mt-4" />
              </div>

              <div className="border border-emerald-200 bg-emerald-50/50 p-4 rounded-xl text-center">
                <span className="font-bold text-xs bg-emerald-600 text-white px-3 py-1 rounded-full uppercase tracking-wider">
                  {language === 'bn' ? 'কোর্সের পর (স্কোর: ৯-১০/১০)' : 'After Training'}
                </span>
                <img src={zoomSample.afterImg} alt="After" className="w-full h-48 object-contain mt-4" />
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setZoomSample(null)}
                className="px-6 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-sm"
              >
                {language === 'bn' ? 'বন্ধ করুন' : 'Close View'}
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};
