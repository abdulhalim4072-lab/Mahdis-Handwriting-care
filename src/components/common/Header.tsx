import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  GraduationCap,
  Globe2,
  Moon,
  Sun,
  Bell,
  User,
  ShieldCheck,
  BookOpen,
  UserCheck,
  CheckCircle2,
  X
} from 'lucide-react';
import { UserRole } from '../../types';

export const Header: React.FC = () => {
  const {
    language,
    toggleLanguage,
    theme,
    toggleTheme,
    role,
    setRole,
    activeStudentId,
    setActiveStudentId,
    students,
    activeStudent,
    notifications
  } = useApp();

  const [showNotifications, setShowNotifications] = useState(false);

  const roleLabels: Record<UserRole, { en: string; bn: string; icon: React.ReactNode }> = {
    public: { en: 'Homepage', bn: 'মূল পাতা', icon: <Globe2 className="w-4 h-4" /> },
    student: { en: 'Student Portal', bn: 'স্টুডেন্ট পোর্টাল', icon: <GraduationCap className="w-4 h-4" /> },
    teacher: { en: 'Teacher Panel', bn: 'শিক্ষক প্যানেল', icon: <UserCheck className="w-4 h-4" /> },
    admin: { en: 'Admin ERP', bn: 'এডমিন প্যানেল', icon: <ShieldCheck className="w-4 h-4" /> }
  };

  return (
    <header className="sticky top-0 z-50 bg-emerald-900/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-emerald-800/50 dark:border-slate-800 text-white shadow-lg transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-2 sm:gap-4">
          
          {/* Logo & Brand Title */}
          <div
            onClick={() => setRole('public')}
            className="flex items-center gap-3 cursor-pointer group shrink-0"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-300 flex items-center justify-center text-emerald-950 font-black shadow-md shadow-emerald-950/40 group-hover:scale-105 transition-transform">
              <BookOpen className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-script text-xl sm:text-2xl text-amber-300 group-hover:text-amber-200 transition-colors drop-shadow-sm">
                  Mahdi's Handwriting Care
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded border border-amber-400/40">
                  CARE
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-emerald-200/90 font-medium hidden sm:block font-kalpurush">
                {language === 'bn' ? 'মাহদী\'স হ্যান্ডরাইটিং কেয়ার' : 'Mahdi\'s Handwriting Care'}
              </p>
            </div>
          </div>

          {/* Role Navigation Switcher Bar */}
          <nav className="hidden lg:flex items-center bg-emerald-950/60 dark:bg-slate-950/80 p-1.5 rounded-2xl border border-emerald-700/40 dark:border-slate-800">
            {(['public', 'student', 'teacher', 'admin'] as UserRole[]).map(r => {
              const isActive = role === r;
              return (
                <button
                  key={r}
                  onClick={() => setRole(r)}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 shadow-md shadow-emerald-900/50 scale-[1.02]'
                      : 'text-emerald-200 hover:text-white hover:bg-emerald-800/40'
                  }`}
                >
                  {roleLabels[r].icon}
                  <span>{language === 'bn' ? roleLabels[r].bn : roleLabels[r].en}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 sm:gap-3">

            {/* Student Switcher Dropdown (When in Student portal) */}
            {role === 'student' && (
              <div className="hidden md:flex items-center gap-1.5 bg-emerald-800/50 dark:bg-slate-800 px-2.5 py-1 rounded-xl border border-emerald-600/30">
                <span className="text-[11px] text-emerald-200 font-medium">
                  {language === 'bn' ? 'শিক্ষার্থী:' : 'Student:'}
                </span>
                <select
                  value={activeStudentId}
                  onChange={e => setActiveStudentId(e.target.value)}
                  className="bg-transparent text-xs font-semibold text-white focus:outline-none cursor-pointer pr-1"
                >
                  {students.map(s => (
                    <option key={s.id} value={s.id} className="bg-slate-900 text-white">
                      {s.studentName} ({s.id})
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Language Switcher */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-emerald-800/60 hover:bg-emerald-700/80 dark:bg-slate-800 dark:hover:bg-slate-700 text-emerald-100 border border-emerald-700/50 text-xs font-bold transition-all"
              title="Change Language"
            >
              <span className="text-sm">{language === 'bn' ? '🇧🇩' : '🇬🇧'}</span>
              <span>{language === 'bn' ? 'English' : 'বাংলা'}</span>
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl bg-emerald-800/60 hover:bg-emerald-700/80 dark:bg-slate-800 dark:hover:bg-slate-700 text-emerald-200 transition-all border border-emerald-700/50"
              title="Toggle Light/Dark Theme"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-300" />
              ) : (
                <Moon className="w-4 h-4 text-emerald-200" />
              )}
            </button>

            {/* Notifications Bell */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 rounded-xl bg-emerald-800/60 hover:bg-emerald-700/80 dark:bg-slate-800 text-emerald-200 transition-all border border-emerald-700/50 relative"
              >
                <Bell className="w-4 h-4" />
                {notifications.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-black flex items-center justify-center animate-pulse">
                    {notifications.length}
                  </span>
                )}
              </button>

              {/* Notifications Dropdown */}
              {showNotifications && (
                <div className="absolute right-0 mt-3 w-80 sm:w-96 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl z-50 text-slate-800 dark:text-slate-100 overflow-hidden animate-in fade-in slide-in-from-top-2">
                  <div className="p-3.5 bg-emerald-900 text-white flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Bell className="w-4 h-4 text-emerald-300" />
                      <span className="font-bold text-sm">
                        {language === 'bn' ? 'নোটিফিকেশনসমূহ' : 'Notifications'}
                      </span>
                    </div>
                    <button
                      onClick={() => setShowNotifications(false)}
                      className="text-emerald-300 hover:text-white"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
                    {notifications.map(n => (
                      <div key={n.id} className="p-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                        <div className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <div>
                            <p className="text-xs font-bold text-slate-900 dark:text-white">{n.title}</p>
                            <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">
                              {n.message}
                            </p>
                            <span className="text-[10px] text-slate-400 mt-1 block">{n.time}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Active User Avatar */}
            <div className="flex items-center gap-2 pl-1 border-l border-emerald-700/40">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-amber-400 to-orange-500 text-slate-900 font-bold text-xs flex items-center justify-center shadow-inner overflow-hidden">
                {role === 'student' && activeStudent?.profilePhoto ? (
                  <img src={activeStudent.profilePhoto} alt="Student Avatar" className="w-full h-full object-cover" />
                ) : (
                  <User className="w-4 h-4" />
                )}
              </div>
            </div>

          </div>
        </div>

        {/* Mobile Sub-Header Navigation */}
        <div className="lg:hidden flex items-center justify-around py-2 border-t border-emerald-800/60 dark:border-slate-800 overflow-x-auto gap-1">
          {(['public', 'student', 'teacher', 'admin'] as UserRole[]).map(r => {
            const isActive = role === r;
            return (
              <button
                key={r}
                onClick={() => setRole(r)}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-emerald-500 text-slate-950 font-bold'
                    : 'text-emerald-200 hover:text-white'
                }`}
              >
                {roleLabels[r].icon}
                <span>{language === 'bn' ? roleLabels[r].bn : roleLabels[r].en}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
