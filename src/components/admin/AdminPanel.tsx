import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { StudentProfile, Course, Batch, PaymentRecord, ExamRecord } from '../../types';
import { AcademicCalendar } from '../academic/AcademicCalendar';
import { DISTRICT_DISTRIBUTION_DATA } from '../../data/mockData';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import {
  Users,
  BookOpen,
  DollarSign,
  Award,
  ShieldCheck,
  Search,
  Filter,
  Download,
  CheckCircle,
  XCircle,
  MessageSquare,
  Send,
  Calendar,
  BarChart3,
  FileSpreadsheet,
  PlusCircle,
  Phone,
  Mail,
  MapPin
} from 'lucide-react';

export const AdminPanel: React.FC = () => {
  const {
    language,
    students,
    courses,
    batches,
    payments,
    certificates,
    assessments,
    exams,
    verifyPayment,
    generateCertificate,
    sendNotificationAlert
  } = useApp();

  const [activeTab, setActiveTab] = useState<'overview' | 'students' | 'payments' | 'exams' | 'communication' | 'analytics' | 'calendar'>('overview');

  // Student DB Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCourse, setFilterCourse] = useState('all');
  const [filterDistrict, setFilterDistrict] = useState('all');

  // Communication simulator form
  const [commChannel, setCommChannel] = useState<'SMS' | 'Email' | 'WhatsApp'>('SMS');
  const [commEvent, setCommEvent] = useState('Payment Confirmation');
  const [commMobile, setCommMobile] = useState('01712345678');
  const [commMessage, setCommMessage] = useState('আপনার পেমেন্ট ৳১৫০০ সফলভাবে গৃহীত হয়েছে। বিএইচএএমএস পোর্টালে লগইন করুন।');

  const filteredStudents = students.filter(s => {
    const matchesSearch =
      s.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.mobile.includes(searchQuery) ||
      s.id.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCourse = filterCourse === 'all' || s.enrolledCourses.includes(filterCourse as any);
    const matchesDistrict = filterDistrict === 'all' || s.district === filterDistrict;

    return matchesSearch && matchesCourse && matchesDistrict;
  });

  const exportCSV = () => {
    const headers = ['ID,Name,Mobile,District,School,Class,Status\n'];
    const rows = filteredStudents.map(
      s => `${s.id},"${s.studentName}",${s.mobile},${s.district},"${s.schoolOrMadrasah}",${s.className},${s.status}\n`
    );
    const blob = new Blob([...headers, ...rows], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `BHAMS_Student_Database_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  const handleSendNotice = (e: React.FormEvent) => {
    e.preventDefault();
    sendNotificationAlert(commChannel, commMobile, commEvent, commMessage);
  };

  const COLORS = ['#10B981', '#14B8A6', '#06B6D4', '#3B82F6', '#8B5CF6', '#EC4899', '#F59E0B'];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Admin Header Banner */}
        <div className="bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 text-white p-6 sm:p-8 rounded-3xl shadow-xl border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-slate-950 font-black text-2xl flex items-center justify-center shadow-lg">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider bg-emerald-800/80 text-emerald-200 px-2.5 py-0.5 rounded border border-emerald-500/30">
                MASTER ERP ADMIN
              </span>
              <h2 className="text-xl sm:text-3xl font-black text-white mt-1">
                {language === 'bn' ? 'বিএইচএএমএস সেন্ট্রাল এডমিন প্যানেল' : 'BHAMS Central ERP Dashboard'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-300">
                {language === 'bn' ? 'একাডেমিক ইনস্টিটিউট কন্ট্রোল, পেমেন্ট, পরীক্ষা ও এসএমএস ব্রডকাস্ট' : 'Complete ERP management suite for Bangladesh Handwriting Academy'}
              </p>
            </div>
          </div>

          <button
            onClick={exportCSV}
            className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs rounded-xl shadow-lg flex items-center gap-2 transition-all shrink-0"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>{language === 'bn' ? 'ডাটাবেস CSV এক্সপোর্ট' : 'Export DB (CSV)'}</span>
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-200 dark:border-slate-800 scrollbar-none">
          {[
            { id: 'overview', labelEn: 'ERP Dashboard', labelBn: 'ড্যাশবোর্ড ওভারভিউ', icon: <BarChart3 className="w-4 h-4" /> },
            { id: 'students', labelEn: 'Student Database', labelBn: 'শিক্ষার্থী ডাটাবেস', icon: <Users className="w-4 h-4" /> },
            { id: 'payments', labelEn: 'Payment Verification', labelBn: 'পেমেন্ট অনুমোদন', icon: <DollarSign className="w-4 h-4" /> },
            { id: 'exams', labelEn: 'Examination Module', labelBn: 'পরীক্ষা ও ফলাফল', icon: <BookOpen className="w-4 h-4" /> },
            { id: 'communication', labelEn: 'SMS/WhatsApp System', labelBn: 'নোটিফিকেশন সিস্টেম', icon: <MessageSquare className="w-4 h-4" /> },
            { id: 'analytics', labelEn: 'Handwriting Analytics', labelBn: 'এনালাইটিক্স রিপোর্ট', icon: <Award className="w-4 h-4" /> },
            { id: 'calendar', labelEn: 'Academic Calendar', labelBn: 'একাডেমিক ক্যালেন্ডার', icon: <Calendar className="w-4 h-4" /> }
          ].map(tab => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {tab.icon}
                <span>{language === 'bn' ? tab.labelBn : tab.labelEn}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: OVERVIEW METRICS */}
        {activeTab === 'overview' && (
          <div className="space-y-6 animate-in fade-in">
            
            {/* Top 6 KPI Widgets */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <div className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
                <span className="text-[10px] text-slate-500 font-bold uppercase block">{language === 'bn' ? 'মোট শিক্ষার্থী' : 'Total Students'}</span>
                <span className="text-xl font-black text-slate-900 dark:text-white mt-1 block">12,480</span>
                <span className="text-[10px] text-emerald-500 font-semibold">+18% this month</span>
              </div>

              <div className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
                <span className="text-[10px] text-slate-500 font-bold uppercase block">{language === 'bn' ? 'মোট কোর্স' : 'Total Courses'}</span>
                <span className="text-xl font-black text-slate-900 dark:text-white mt-1 block">{courses.length}</span>
                <span className="text-[10px] text-slate-400">Bangla, En, Ar, Ur</span>
              </div>

              <div className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
                <span className="text-[10px] text-slate-500 font-bold uppercase block">{language === 'bn' ? 'রানিং ব্যাচ' : 'Active Batches'}</span>
                <span className="text-xl font-black text-emerald-600 dark:text-emerald-400 mt-1 block">{batches.length}</span>
                <span className="text-[10px] text-slate-400">Across 64 Districts</span>
              </div>

              <div className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
                <span className="text-[10px] text-slate-500 font-bold uppercase block">{language === 'bn' ? 'মাসিক রেভিনিউ' : 'Monthly Revenue'}</span>
                <span className="text-xl font-black text-emerald-600 dark:text-emerald-400 mt-1 block">৳4,250,000</span>
                <span className="text-[10px] text-emerald-500 font-semibold">bKash / Nagad</span>
              </div>

              <div className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
                <span className="text-[10px] text-slate-500 font-bold uppercase block">{language === 'bn' ? 'অপেক্ষমাণ খাতা' : 'Pending Review'}</span>
                <span className="text-xl font-black text-amber-500 mt-1 block">24</span>
                <span className="text-[10px] text-amber-500 font-semibold">Needs Evaluation</span>
              </div>

              <div className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
                <span className="text-[10px] text-slate-500 font-bold uppercase block">{language === 'bn' ? 'ইস্যুকৃত সনদ' : 'Certificates'}</span>
                <span className="text-xl font-black text-purple-600 dark:text-purple-400 mt-1 block">8,920</span>
                <span className="text-[10px] text-purple-400 font-semibold">QR Verified</span>
              </div>
            </div>

            {/* District Distribution Chart & Recent Payments */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl shadow-sm space-y-4">
                <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                  🗺️ {language === 'bn' ? 'জেলা ভিত্তিক শিক্ষার্থী বণ্টন' : 'District-wise Student Distribution'}
                </h3>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={DISTRICT_DISTRIBUTION_DATA}>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                      <XAxis dataKey="name" stroke="#9CA3AF" fontSize={11} />
                      <YAxis stroke="#9CA3AF" fontSize={11} />
                      <Tooltip />
                      <Bar dataKey="students" fill="#10B981" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl shadow-sm space-y-4">
                <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                  💳 {language === 'bn' ? 'সর্বশেষ পেমেন্ট ট্রানজ্যাকশন' : 'Recent Payment Transactions'}
                </h3>

                <div className="space-y-3">
                  {payments.map(p => (
                    <div key={p.id} className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs">
                      <div>
                        <p className="font-bold text-slate-900 dark:text-white">{p.studentName}</p>
                        <p className="text-[10px] text-slate-500">{p.method} • {p.transactionId}</p>
                      </div>
                      <div className="text-right">
                        <span className="font-black text-emerald-600 dark:text-emerald-400 block">৳{p.amount}</span>
                        <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold uppercase">
                          {p.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        )}

        {/* TAB 2: STUDENT DATABASE */}
        {activeTab === 'students' && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-md space-y-6 animate-in fade-in">
            
            {/* Search & Filter Bar */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <div className="md:col-span-2 relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder={language === 'bn' ? 'শিক্ষার্থীর নাম, মোবাইল বা আইডি দিয়ে খুঁজুন...' : 'Search student by name, mobile, or ID...'}
                  className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <select
                value={filterCourse}
                onChange={e => setFilterCourse(e.target.value)}
                className="px-3 py-2 text-xs font-bold rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
              >
                <option value="all">All Courses</option>
                {courses.map(c => (
                  <option key={c.id} value={c.id}>{c.titleBn}</option>
                ))}
              </select>

              <select
                value={filterDistrict}
                onChange={e => setFilterDistrict(e.target.value)}
                className="px-3 py-2 text-xs font-bold rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
              >
                <option value="all">All Districts</option>
                {['Dhaka', 'Chattogram', 'Sylhet', 'Rajshahi', 'Khulna'].map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            {/* Students Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 text-slate-500 uppercase">
                    <th className="p-3">Student ID</th>
                    <th className="p-3">Student Details</th>
                    <th className="p-3">Contact</th>
                    <th className="p-3">District</th>
                    <th className="p-3">School/Class</th>
                    <th className="p-3">Status</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {filteredStudents.map(std => (
                    <tr key={std.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                      <td className="p-3 font-mono font-bold text-emerald-600">{std.id}</td>
                      <td className="p-3 font-bold text-slate-900 dark:text-white">
                        {std.studentName}
                        <span className="text-[10px] text-slate-400 block font-normal">Father: {std.fatherName}</span>
                      </td>
                      <td className="p-3 font-mono">{std.mobile}</td>
                      <td className="p-3">{std.district}</td>
                      <td className="p-3 text-slate-600 dark:text-slate-300">{std.schoolOrMadrasah} ({std.className})</td>
                      <td className="p-3">
                        <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
                          {std.status}
                        </span>
                      </td>
                      <td className="p-3 text-right space-x-1">
                        <button
                          onClick={() => generateCertificate(std.id, 'bangla-hw', 'A+')}
                          className="px-2.5 py-1 bg-emerald-600 text-white text-[10px] font-bold rounded hover:bg-emerald-500"
                        >
                          Issue Cert
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>
        )}

        {/* TAB 3: PAYMENT VERIFICATION */}
        {activeTab === 'payments' && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-md space-y-4 animate-in fade-in">
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
              💳 {language === 'bn' ? 'পেমেন্ট অনুমোদন ও ট্রানজ্যাকশন ভেরিফিকেশন' : 'Payment Verification Desk'}
            </h3>

            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {payments.map(p => (
                <div key={p.id} className="py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-slate-900 dark:text-white">{p.studentName}</span>
                      <span className="text-[10px] font-mono bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                        {p.transactionId}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {p.courseName} • Method: <span className="font-bold text-slate-700 dark:text-slate-300">{p.method}</span> • 📞 {p.mobile}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="font-black text-base text-emerald-600 dark:text-emerald-400">৳{p.amount}</span>
                    {p.status === 'pending' ? (
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => verifyPayment(p.id, true)}
                          className="px-3 py-1.5 bg-emerald-600 text-white font-bold text-xs rounded-xl shadow"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => verifyPayment(p.id, false)}
                          className="px-3 py-1.5 bg-rose-600 text-white font-bold text-xs rounded-xl shadow"
                        >
                          Reject
                        </button>
                      </div>
                    ) : (
                      <span className="text-xs font-bold bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full uppercase">
                        {p.status}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: EXAMS & RESULTS */}
        {activeTab === 'exams' && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-md space-y-4 animate-in fade-in">
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
              📝 {language === 'bn' ? 'পরীক্ষা মডিউল ও রেজাল্ট শিট জেনারেটর' : 'Examination Module & Result Sheets'}
            </h3>

            {exams.map(ex => (
              <div key={ex.id} className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3">
                <div className="flex justify-between items-center">
                  <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">{ex.examTitleBn}</h4>
                  <span className="text-xs font-bold bg-teal-100 text-teal-800 px-2.5 py-0.5 rounded-full">{ex.examType}</span>
                </div>

                <div className="divide-y divide-slate-200 dark:divide-slate-700 text-xs">
                  {ex.results.map(res => (
                    <div key={res.studentId} className="py-2 flex items-center justify-between">
                      <span>{res.position}. {res.studentName}</span>
                      <span className="font-bold text-emerald-600">{res.obtainedMarks} / 100 ({res.grade})</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 5: COMMUNICATION SYSTEM */}
        {activeTab === 'communication' && (
          <div className="max-w-2xl mx-auto bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl space-y-6 animate-in fade-in">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
              <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">
                📲 {language === 'bn' ? 'এসএমএস, ইমেইল ও হোয়াটসঅ্যাপ নোটিফিকেশন সিস্টেম' : 'Multi-Channel Communication Hub'}
              </h3>
              <p className="text-xs text-slate-500">
                {language === 'bn' ? 'নতুন ভর্তি, পেমেন্ট কনফার্মেশন ও ক্লাস রিমাইন্ডার পাঠানোর জন্য' : 'Send SMS, Email & WhatsApp alerts to students and parents.'}
              </p>
            </div>

            <form onSubmit={handleSendNotice} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Channel</label>
                  <select
                    value={commChannel}
                    onChange={e => setCommChannel(e.target.value as any)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                  >
                    <option value="SMS">SMS Notification</option>
                    <option value="Email">Email Alert</option>
                    <option value="WhatsApp">WhatsApp Message</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Trigger Event</label>
                  <select
                    value={commEvent}
                    onChange={e => setCommEvent(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                  >
                    <option value="New Enrollment">New Enrollment</option>
                    <option value="Payment Confirmation">Payment Confirmation</option>
                    <option value="Class Reminder">Class Reminder</option>
                    <option value="Result Published">Result Published</option>
                    <option value="Certificate Issued">Certificate Issued</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Recipient Mobile</label>
                <input
                  type="text"
                  required
                  value={commMobile}
                  onChange={e => setCommMobile(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Message Text</label>
                <textarea
                  rows={3}
                  required
                  value={commMessage}
                  onChange={e => setCommMessage(e.target.value)}
                  className="w-full p-3 text-xs rounded-2xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs rounded-2xl shadow-lg flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Send Alert via {commChannel}</span>
              </button>
            </form>
          </div>
        )}

        {/* TAB 6: ANALYTICS */}
        {activeTab === 'analytics' && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-md space-y-6 animate-in fade-in">
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
              📊 {language === 'bn' ? 'হ্যান্ডরাইটিং ইমপ্রুভমেন্ট এনালাইটিক্স রিপোর্ট' : 'Academy Improvement Analytics'}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-emerald-950 text-white p-6 rounded-3xl border border-emerald-800 text-center space-y-2">
                <span className="text-xs font-bold text-emerald-300 uppercase">Average Improvement Rate</span>
                <span className="text-4xl font-black text-amber-300 block">+88.4%</span>
                <p className="text-xs text-emerald-200">Across 12,000+ Students</p>
              </div>

              <div className="bg-teal-950 text-white p-6 rounded-3xl border border-teal-800 text-center space-y-2">
                <span className="text-xs font-bold text-teal-300 uppercase">Top Performing Course</span>
                <span className="text-xl font-black text-white block">Bangla Beautiful Handwriting</span>
                <p className="text-xs text-teal-200">4,850 Active Enrolments</p>
              </div>

              <div className="bg-slate-950 text-white p-6 rounded-3xl border border-slate-800 text-center space-y-2">
                <span className="text-xs font-bold text-slate-400 uppercase">Course Completion Rate</span>
                <span className="text-4xl font-black text-emerald-400 block">94.2%</span>
                <p className="text-xs text-slate-300">With Official Certificate</p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 7: CALENDAR */}
        {activeTab === 'calendar' && <AcademicCalendar />}

      </div>
    </div>
  );
};
