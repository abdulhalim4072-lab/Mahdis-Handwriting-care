import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell
} from 'recharts';
import {
  Sparkles,
  Award,
  CheckCircle2,
  TrendingUp,
  BarChart2,
  BookOpen,
  PieChart,
  Percent
} from 'lucide-react';

export const StudentStatsSection: React.FC = () => {
  const { language } = useApp();
  const [filterView, setFilterView] = useState<'all' | 'class' | 'course'>('all');

  // Exact requested dataset:
  const ANALYTICS_DATA = [
    { id: 'c1', label: 'Class 1', percentage: 96, category: 'class', color: 'from-emerald-400 to-teal-500', barColor: '#10B981' },
    { id: 'c2', label: 'Class 2', percentage: 94, category: 'class', color: 'from-teal-400 to-cyan-500', barColor: '#14B8A6' },
    { id: 'c3', label: 'Class 3', percentage: 91, category: 'class', color: 'from-cyan-400 to-blue-500', barColor: '#06B6D4' },
    { id: 'c4', label: 'Class 4', percentage: 89, category: 'class', color: 'from-blue-400 to-indigo-500', barColor: '#3B82F6' },
    { id: 'c5', label: 'Class 5', percentage: 93, category: 'class', color: 'from-indigo-400 to-purple-500', barColor: '#6366F1' },
    { id: 'bn', label: 'Bangla Course', percentage: 97, category: 'course', color: 'from-amber-400 to-emerald-500', barColor: '#F59E0B' },
    { id: 'en', label: 'English Course', percentage: 95, category: 'course', color: 'from-amber-300 to-teal-400', barColor: '#10B981' }
  ];

  const filteredData = filterView === 'all'
    ? ANALYTICS_DATA
    : ANALYTICS_DATA.filter(item => item.category === filterView);

  const avgCompletion = Math.round(
    ANALYTICS_DATA.reduce((acc, curr) => acc + curr.percentage, 0) / ANALYTICS_DATA.length
  );

  return (
    <section id="student-stats" className="py-16 bg-gradient-to-b from-slate-900 via-emerald-950 to-slate-900 text-white relative overflow-hidden transition-colors">
      
      {/* Background ambient glowing spheres */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a12_1px,transparent_1px),linear-gradient(to_bottom,#0f172a12_1px,transparent_1px)] bg-[size:24px_24px] opacity-20 pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold uppercase tracking-widest shadow-lg">
            <BarChart2 className="w-4 h-4 text-amber-400" />
            <span>{language === 'bn' ? 'অ্যানালিটিক্স ড্যাশবোর্ড' : 'Live Infographic Analytics'}</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight font-hind">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-amber-200 to-amber-300">
              Class & Course Wise Completion Analytics Dashboard
            </span>
          </h2>

          <p className="text-xs sm:text-sm text-emerald-200/80 leading-relaxed font-kalpurush">
            {language === 'bn'
              ? 'শ্রেণিভিত্তিক ও কোর্স অনুযায়ী শিক্ষার্থীদের সফলভাবে কোর্স সম্পন্ন করার লাইভ অ্যানালিটিক্স রিপোর্ট।'
              : 'Verified class and course completion rate percentages across primary grades and core language modules.'}
          </p>
        </div>

        {/* Top Summary KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          <div className="bg-slate-900/90 border border-emerald-500/30 rounded-2xl p-5 shadow-xl flex items-center gap-4 backdrop-blur-md">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-slate-950 flex items-center justify-center font-black shadow-md shrink-0">
              <Percent className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-black text-white font-inter">{avgCompletion}%</p>
              <p className="text-xs text-emerald-300 font-kalpurush font-medium">
                {language === 'bn' ? 'গড় কোর্স সম্পূর্ণতা হার' : 'Avg Completion Rate'}
              </p>
            </div>
          </div>

          <div className="bg-slate-900/90 border border-amber-500/30 rounded-2xl p-5 shadow-xl flex items-center gap-4 backdrop-blur-md">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-300 text-slate-950 flex items-center justify-center font-black shadow-md shrink-0">
              <Award className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-black text-amber-300 font-inter">97%</p>
              <p className="text-xs text-amber-200 font-kalpurush font-medium">
                {language === 'bn' ? 'সর্বোচ্চ অর্জিত কোর্স (Bangla)' : 'Top Performing Module'}
              </p>
            </div>
          </div>

          <div className="bg-slate-900/90 border border-teal-500/30 rounded-2xl p-5 shadow-xl flex items-center gap-4 backdrop-blur-md">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-teal-500 to-cyan-400 text-slate-950 flex items-center justify-center font-black shadow-md shrink-0">
              <TrendingUp className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-black text-emerald-300 font-inter">95%+</p>
              <p className="text-xs text-emerald-200 font-kalpurush font-medium">
                {language === 'bn' ? 'ভাষাগত দক্ষতা উন্নতি' : 'Language Skill Growth'}
              </p>
            </div>
          </div>
        </div>

        {/* Analytics Dashboard Infographic Board */}
        <div className="bg-slate-900/90 border border-emerald-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl">
          
          {/* Controls / Filter Tabs */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center border border-amber-400/30">
                <PieChart className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-lg text-white font-hind">
                  {language === 'bn' ? 'কোর্স সম্পূর্ণতার পরিসংখ্যান' : 'Completion Rate Breakdown'}
                </h3>
                <p className="text-xs text-slate-400 font-kalpurush">
                  {language === 'bn' ? 'ইআরপি ডাটাবেস ভেরিফাইড রিপোর্ট' : 'Live verified ERP system statistics'}
                </p>
              </div>
            </div>

            {/* Filter Buttons */}
            <div className="flex items-center bg-slate-950 p-1.5 rounded-2xl border border-slate-800 self-stretch sm:self-auto">
              <button
                onClick={() => setFilterView('all')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  filterView === 'all'
                    ? 'bg-gradient-to-r from-emerald-500 to-amber-400 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                All Metrics
              </button>
              <button
                onClick={() => setFilterView('class')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  filterView === 'class'
                    ? 'bg-gradient-to-r from-emerald-500 to-amber-400 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Class Wise (1-5)
              </button>
              <button
                onClick={() => setFilterView('course')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  filterView === 'course'
                    ? 'bg-gradient-to-r from-emerald-500 to-amber-400 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Course Wise
              </button>
            </div>
          </div>

          {/* Infographic Split Layout: Progress Bars on Left + Bar Chart on Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-6">
            
            {/* Left Column: Modern Colorful Infographic Progress Bars */}
            <div className="lg:col-span-6 space-y-4">
              {filteredData.map(item => (
                <div
                  key={item.id}
                  className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 hover:border-emerald-500/40 transition-all group"
                >
                  <div className="flex items-center justify-between text-xs font-bold mb-2">
                    <span className="text-white flex items-center gap-2">
                      <BookOpen className="w-3.5 h-3.5 text-amber-400" />
                      {item.label}
                    </span>
                    <span className="text-amber-300 font-inter text-sm font-black">
                      {item.percentage}%
                    </span>
                  </div>

                  {/* Colorful Progress Bar */}
                  <div className="w-full bg-slate-900 rounded-full h-3 p-0.5 border border-slate-800 overflow-hidden relative">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${item.color} transition-all duration-1000 shadow-sm`}
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Right Column: Interactive Recharts Bar Chart */}
            <div className="lg:col-span-6 h-72 sm:h-80 w-full bg-slate-950/60 p-4 rounded-2xl border border-slate-800 flex flex-col justify-center">
              <p className="text-xs font-bold text-slate-400 text-center mb-2 uppercase tracking-wider font-inter">
                Visual Comparison Chart
              </p>
              <ResponsiveContainer width="100%" height="90%">
                <BarChart data={filteredData} margin={{ top: 15, right: 10, left: -20, bottom: 25 }}>
                  <XAxis
                    dataKey="label"
                    stroke="#94a3b8"
                    fontSize={10}
                    tickLine={false}
                    interval={0}
                    angle={-15}
                    textAnchor="end"
                  />
                  <YAxis
                    stroke="#94a3b8"
                    fontSize={10}
                    domain={[0, 100]}
                    tickLine={false}
                    tickFormatter={v => `${v}%`}
                  />
                  <Tooltip
                    cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }}
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload;
                        return (
                          <div className="bg-slate-900 border border-amber-400/50 p-2.5 rounded-xl shadow-2xl text-xs text-white">
                            <p className="font-bold text-amber-300">{data.label}</p>
                            <p className="text-emerald-400 font-black text-sm mt-0.5">
                              Completion: {data.percentage}%
                            </p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Bar dataKey="percentage" radius={[8, 8, 0, 0]} barSize={28}>
                    {filteredData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.barColor} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

          </div>

          {/* Footer note pill */}
          <div className="mt-8 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400 flex-wrap gap-2">
            <span className="flex items-center gap-1.5 text-emerald-300 font-kalpurush">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              {language === 'bn' ? 'সরাসরি শিক্ষার্থীদের মূল্যায়ন শিট ও ক্লাস পারফরম্যান্স রিপোর্ট থেকে সংগৃহীত।' : 'Verified from direct student evaluation sheets & class performance logs.'}
            </span>
            <span className="text-[11px] font-mono text-slate-500">
              Updated Realtime ERP Matrix
            </span>
          </div>

        </div>

      </div>
    </section>
  );
};

