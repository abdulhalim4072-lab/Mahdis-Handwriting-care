import React from 'react';
import { useApp } from '../../context/AppContext';
import { BookOpen, Phone, Mail, MapPin, Award, CheckCircle } from 'lucide-react';

export const Footer: React.FC = () => {
  const { language, setRole } = useApp();

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500 text-slate-950 flex items-center justify-center font-bold">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-script text-2xl text-amber-300">Mahdi's Handwriting Care</h3>
                <p className="text-xs text-emerald-400 font-medium font-kalpurush">
                  {language === 'bn' ? 'মাহদী\'স হ্যান্ডরাইটিং কেয়ার' : 'Mahdi\'s Handwriting Care'}
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              {language === 'bn'
                ? 'বাংলাদেশের সেরা ও বিশ্বস্ত অনলাইন হস্তলিপি ইনস্টিটিউট। শিশু থেকে বয়স্ক সবার বাংলা, ইংরেজি, আরবি ও উর্দু হাতের লেখা সুন্দর ও দ্রুত করার বৈজ্ঞানিক ইআরপি প্ল্যাটফর্ম।'
                : 'Leading handwriting institute in Bangladesh with online courses for Bangla, English, Arabic, and Urdu handwriting improvement with scientific feedback and progress tracking.'}
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-semibold bg-emerald-950/80 px-3 py-1.5 rounded-lg border border-emerald-800/60 w-fit">
              <Award className="w-4 h-4" />
              <span>{language === 'bn' ? 'সরকারি নিবন্ধিত নম্বর: MHA/REG/2026' : 'Govt Reg: MHA/REG/2026'}</span>
            </div>
          </div>

          {/* Quick Portal Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider border-b border-slate-800 pb-2">
              {language === 'bn' ? 'পোর্টাল ও ফিচারসমূহ' : 'Portals & Features'}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => setRole('public')} className="hover:text-emerald-400 transition-colors">
                  {language === 'bn' ? 'হোমপেজ ও কোর্সসমূহ' : 'Homepage & Available Courses'}
                </button>
              </li>
              <li>
                <button onClick={() => setRole('student')} className="hover:text-emerald-400 transition-colors">
                  {language === 'bn' ? 'স্টুডেন্ট এনরোলমেন্ট ও পেমেন্ট' : 'Student Enrollment & Payment'}
                </button>
              </li>
              <li>
                <button onClick={() => setRole('student')} className="hover:text-emerald-400 transition-colors">
                  {language === 'bn' ? 'হ্যান্ডরাইটিং ইভালুয়েশন ও গ্রাফ' : 'Handwriting Evaluation & Graphs'}
                </button>
              </li>
              <li>
                <button onClick={() => setRole('teacher')} className="hover:text-emerald-400 transition-colors">
                  {language === 'bn' ? 'শিক্ষক প্যানেল ও অ্যাসাইনমেন্ট স্কোর' : 'Teacher Panel & Scoring'}
                </button>
              </li>
              <li>
                <button onClick={() => setRole('admin')} className="hover:text-emerald-400 transition-colors">
                  {language === 'bn' ? 'এডমিন ইআরপি ও ডাটাবেস' : 'Admin ERP & Student Database'}
                </button>
              </li>
            </ul>
          </div>

          {/* Supported Payments */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider border-b border-slate-800 pb-2">
              {language === 'bn' ? 'পেমেন্ট মেথডসমূহ' : 'Supported Payment Methods'}
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-slate-900 border border-slate-800 p-2 rounded-lg flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-pink-500"></span>
                <span className="font-semibold text-pink-400">bKash</span>
              </div>
              <div className="bg-slate-900 border border-slate-800 p-2 rounded-lg flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                <span className="font-semibold text-orange-400">Nagad</span>
              </div>
              <div className="bg-slate-900 border border-slate-800 p-2 rounded-lg flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                <span className="font-semibold text-purple-400">Rocket</span>
              </div>
              <div className="bg-slate-900 border border-slate-800 p-2 rounded-lg flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                <span className="font-semibold text-blue-400">SSLCommerz</span>
              </div>
            </div>
            <p className="text-[11px] text-slate-400 mt-2">
              {language === 'bn' ? 'ইনস্ট্যান্ট পেমেন্ট ভেরিফিকেশন ও ডিজিটাল চালান প্রাপ্তি' : 'Instant automated payment verification & downloadable invoices.'}
            </p>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider border-b border-slate-800 pb-2">
              {language === 'bn' ? 'যোগাযোগ ও হেল্পলাইন' : 'Contact & Helpline'}
            </h4>
            <div className="space-y-2 text-xs text-slate-400">
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="font-medium text-white">+880 1700-000000, 01900-112233</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>support@mahdihandwriting.edu.bd</span>
              </p>
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Level 5, Academic Tower, Panthapath, Dhanmondi, Dhaka 1205</span>
              </p>
            </div>
          </div>

        </div>

        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} Mahdi Handwriting Academy (মাহদী হ্যান্ডরাইটিং একাডেমি). All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-emerald-400">
              <CheckCircle className="w-3.5 h-3.5" /> ISO 9001:2026 Certified ERP
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
