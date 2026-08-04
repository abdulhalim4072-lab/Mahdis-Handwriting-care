import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AcademicCalendarEvent } from '../../types';
import { Calendar as CalendarIcon, Clock, Video, MapPin, Award, CheckCircle } from 'lucide-react';

export const AcademicCalendar: React.FC = () => {
  const { language, events } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredEvents =
    selectedCategory === 'all'
      ? events
      : events.filter(e => e.type === selectedCategory);

  const getEventBadge = (type: AcademicCalendarEvent['type']) => {
    switch (type) {
      case 'class':
        return { label: 'Live Class', color: 'bg-emerald-100 text-emerald-800 border-emerald-300' };
      case 'exam':
        return { label: 'Examination', color: 'bg-rose-100 text-rose-800 border-rose-300' };
      case 'workshop':
        return { label: 'Workshop', color: 'bg-teal-100 text-teal-800 border-teal-300' };
      case 'holiday':
        return { label: 'Holiday', color: 'bg-slate-200 text-slate-800 border-slate-300' };
      case 'live_session':
        return { label: 'Webinar', color: 'bg-amber-100 text-amber-800 border-amber-300' };
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xl space-y-6">
      
      {/* Header & Category Filter Pills */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4 gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-emerald-500 text-slate-950 flex items-center justify-center font-bold">
            <CalendarIcon className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
              📅 {language === 'bn' ? 'একাডেমিক ক্যালেন্ডার ও ক্লাস সিডিউল' : 'Academic Calendar & Class Schedules'}
            </h3>
            <p className="text-xs text-slate-500">
              {language === 'bn' ? 'আগস্ট ২০২৬ - লাইভ ক্লাস, পরীক্ষা ও ওয়ার্কশপ' : 'August 2026 - Live Classes, Exams & Holidays'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {['all', 'class', 'exam', 'workshop', 'holiday', 'live_session'].map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                selectedCategory === cat
                  ? 'bg-emerald-600 text-white shadow'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Calendar Events */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredEvents.map(evt => {
          const badge = getEventBadge(evt.type);
          return (
            <div
              key={evt.id}
              className="p-5 rounded-3xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-emerald-600 dark:text-emerald-400 font-mono">
                  🗓️ {evt.date}
                </span>
                <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${badge.color}`}>
                  {badge.label}
                </span>
              </div>

              <div>
                <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">
                  {language === 'bn' ? evt.titleBn : evt.titleEn}
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">{evt.batchOrCourse}</p>
              </div>

              <div className="pt-2 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
                <span className="flex items-center gap-1 font-semibold">
                  <Clock className="w-3.5 h-3.5 text-emerald-500" />
                  {evt.time}
                </span>

                {evt.locationOrLink && (
                  <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-bold">
                    <Video className="w-3.5 h-3.5" />
                    Zoom Link
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
