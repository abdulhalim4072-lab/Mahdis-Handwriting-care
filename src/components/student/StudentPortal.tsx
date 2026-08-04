import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Course, HandwritingAssessment, PaymentRecord } from '../../types';
import { HandwritingTrackerCharts } from '../assessment/HandwritingTrackerCharts';
import { CertificateView } from '../certificates/CertificateView';
import { PaymentGatewayModal } from '../payments/PaymentGatewayModal';
import { AIHandwritingEvaluator } from '../assessment/AIHandwritingEvaluator';
import {
  User,
  BookOpen,
  Upload,
  TrendingUp,
  Award,
  CreditCard,
  CheckCircle,
  FileText,
  Clock,
  Sparkles,
  PlusCircle,
  Phone,
  Mail,
  MapPin,
  Building
} from 'lucide-react';

export const StudentPortal: React.FC = () => {
  const {
    language,
    activeStudent,
    courses,
    assessments,
    payments,
    certificates,
    submitAssessment,
    registerStudent
  } = useApp();

  const [activeTab, setActiveTab] = useState<'dashboard' | 'profile' | 'courses' | 'upload' | 'ai-evaluator' | 'progress' | 'certificates' | 'payments'>('dashboard');
  const [selectedCourseForEnroll, setSelectedCourseForEnroll] = useState<Course | null>(null);

  // New Assessment Upload Form state
  const [uploadCourseId, setUploadCourseId] = useState<Course['id']>('bangla-hw');
  const [uploadTitle, setUploadTitle] = useState('Week 2 Practice Worksheet (স্বরবর্ণ ও মাত্রা)');
  const [uploadWeek, setUploadWeek] = useState(2);
  const [uploadSampleImg, setUploadSampleImg] = useState<string>(
    'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="200" viewBox="0 0 600 200"><rect width="100%" height="100%" fill="%23FAF8F5"/><line x1="0" y1="100" x2="600" y2="100" stroke="%239CA3AF" stroke-width="2"/><text x="30" y="90" font-family="sans-serif" font-size="28" fill="%23065F46">আমার সোনার বাংলা আমি তোমায় ভালোবাসি</text></svg>'
  );

  // Profile Edit form state
  const [profileForm, setProfileForm] = useState({
    studentName: activeStudent ? activeStudent.studentName : 'Tanvir Hossain',
    fatherName: activeStudent ? activeStudent.fatherName : 'Anwar Hossain',
    motherName: activeStudent ? activeStudent.motherName : 'Laila Begum',
    mobile: activeStudent ? activeStudent.mobile : '01712345678',
    email: activeStudent ? activeStudent.email : 'tanvir.hossain@gmail.com',
    address: activeStudent ? activeStudent.address : 'House 14, Road 5, Mirpur-10, Dhaka',
    district: activeStudent ? activeStudent.district : 'Dhaka',
    schoolOrMadrasah: activeStudent ? activeStudent.schoolOrMadrasah : 'Dhaka Residential Model College',
    className: activeStudent ? activeStudent.className : 'Class 9',
    profilePhoto: activeStudent ? activeStudent.profilePhoto : 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=200&auto=format&fit=crop&q=80'
  });

  const studentAssessments = assessments.filter(a => a.studentId === activeStudent?.id);
  const studentPayments = payments.filter(p => p.studentId === activeStudent?.id);
  const studentCertificates = certificates.filter(c => c.studentId === activeStudent?.id);

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeStudent) return;

    const courseObj = courses.find(c => c.id === uploadCourseId);
    submitAssessment({
      studentId: activeStudent.id,
      studentName: activeStudent.studentName,
      courseId: uploadCourseId,
      courseName: courseObj ? courseObj.titleBn : 'Course',
      batchName: 'Bangla Batch B-24',
      weekNumber: uploadWeek,
      title: uploadTitle,
      sampleImageUrl: uploadSampleImg
    });

    setActiveTab('dashboard');
  };

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    registerStudent({
      ...profileForm,
      enrolledCourses: activeStudent ? activeStudent.enrolledCourses : ['bangla-hw'],
      activeBatchId: activeStudent ? activeStudent.activeBatchId : 'BATCH-BN-2026-A'
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Student Welcome Header Banner */}
        <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white p-6 sm:p-8 rounded-3xl shadow-xl border border-emerald-800/50 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-amber-400 p-1 shadow-lg shrink-0 overflow-hidden">
              <img
                src={profileForm.profilePhoto}
                alt="Student"
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
            <div>
              <span className="text-[11px] font-bold bg-emerald-700/80 text-emerald-200 px-2.5 py-0.5 rounded uppercase tracking-wider">
                ID: {activeStudent?.id || 'STD-1001'}
              </span>
              <h2 className="text-xl sm:text-3xl font-black text-white mt-1">
                {activeStudent?.studentName || 'Tanvir Hossain'}
              </h2>
              <p className="text-xs sm:text-sm text-emerald-200 mt-0.5">
                🏫 {activeStudent?.schoolOrMadrasah} ({activeStudent?.className}) • {activeStudent?.district}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setActiveTab('upload')}
              className="px-4 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs rounded-xl shadow-lg flex items-center gap-2 transition-transform hover:scale-105"
            >
              <Upload className="w-4 h-4" />
              <span>{language === 'bn' ? 'হোমওয়ার্ক জমা দিন' : 'Upload Assignment'}</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-200 dark:border-slate-800 scrollbar-none">
          {[
            { id: 'dashboard', labelEn: 'Dashboard Overview', labelBn: 'ড্যাশবোর্ড', icon: <BookOpen className="w-4 h-4" /> },
            { id: 'ai-evaluator', labelEn: 'AI Live Scan', labelBn: 'এআই লাইভ স্ক্যান', icon: <Sparkles className="w-4 h-4 text-emerald-400" /> },
            { id: 'progress', labelEn: 'Improvement Tracker', labelBn: 'প্রোগ্রেস ট্র্যাকার', icon: <TrendingUp className="w-4 h-4" /> },
            { id: 'upload', labelEn: 'Submit Assessment', labelBn: 'হস্তলিপি আপলোড', icon: <Upload className="w-4 h-4" /> },
            { id: 'courses', labelEn: 'Course Catalog', labelBn: 'কোর্সসমূহ', icon: <PlusCircle className="w-4 h-4" /> },
            { id: 'certificates', labelEn: 'Certificates', labelBn: 'সনদপত্র', icon: <Award className="w-4 h-4" /> },
            { id: 'payments', labelEn: 'Invoices & Payments', labelBn: 'পেমেন্ট ও চালান', icon: <CreditCard className="w-4 h-4" /> },
            { id: 'profile', labelEn: 'My Profile', labelBn: 'প্রোফাইল তথ্য', icon: <User className="w-4 h-4" /> }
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

        {/* TAB 1: DASHBOARD OVERVIEW */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6 animate-in fade-in">
            
            {/* Quick Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
                <div>
                  <span className="text-[11px] text-slate-500 font-bold uppercase">{language === 'bn' ? 'এনরোল করা কোর্স' : 'Enrolled Courses'}</span>
                  <span className="text-2xl font-black text-slate-900 dark:text-white mt-1 block">
                    {activeStudent?.enrolledCourses.length || 1}
                  </span>
                </div>
                <div className="w-10 h-10 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                  <BookOpen className="w-5 h-5" />
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
                <div>
                  <span className="text-[11px] text-slate-500 font-bold uppercase">{language === 'bn' ? 'জমা দেওয়া অ্যাসাইনমেন্ট' : 'Submitted Tasks'}</span>
                  <span className="text-2xl font-black text-slate-900 dark:text-white mt-1 block">
                    {studentAssessments.length}
                  </span>
                </div>
                <div className="w-10 h-10 rounded-2xl bg-teal-100 dark:bg-teal-950 text-teal-600 dark:text-teal-400 flex items-center justify-center">
                  <Upload className="w-5 h-5" />
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
                <div>
                  <span className="text-[11px] text-slate-500 font-bold uppercase">{language === 'bn' ? 'সর্বশেষ প্রাপ্ত স্কোর' : 'Latest Score'}</span>
                  <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1 block">
                    {studentAssessments[0]?.totalScore || 92} / 100
                  </span>
                </div>
                <div className="w-10 h-10 rounded-2xl bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                  <Sparkles className="w-5 h-5" />
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
                <div>
                  <span className="text-[11px] text-slate-500 font-bold uppercase">{language === 'bn' ? 'অর্জিত সনদপত্র' : 'Certificates'}</span>
                  <span className="text-2xl font-black text-slate-900 dark:text-white mt-1 block">
                    {studentCertificates.length}
                  </span>
                </div>
                <div className="w-10 h-10 rounded-2xl bg-purple-100 dark:bg-purple-950 text-purple-600 dark:text-purple-400 flex items-center justify-center">
                  <Award className="w-5 h-5" />
                </div>
              </div>
            </div>

            {/* Enrolled Courses & Latest Homework Feed */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                    📚 {language === 'bn' ? 'আমার সক্রিয় কোর্সসমূহ' : 'My Active Enrolled Courses'}
                  </h3>
                  <button
                    onClick={() => setActiveTab('courses')}
                    className="text-xs text-emerald-600 dark:text-emerald-400 font-bold hover:underline"
                  >
                    + {language === 'bn' ? 'নতুন কোর্স যোগ করুন' : 'Add New Course'}
                  </button>
                </div>

                <div className="space-y-3">
                  {courses
                    .filter(c => activeStudent?.enrolledCourses.includes(c.id))
                    .map(course => (
                      <div
                        key={course.id}
                        className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-3">
                          <img src={course.image} alt={course.titleEn} className="w-14 h-14 rounded-2xl object-cover shrink-0" />
                          <div>
                            <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                              {language === 'bn' ? course.titleBn : course.titleEn}
                            </h4>
                            <p className="text-xs text-slate-500 mt-0.5">
                              👨‍🏫 {course.teacherName} • {course.totalClasses} {language === 'bn' ? 'ক্লাস' : 'classes'}
                            </p>
                          </div>
                        </div>

                        <button
                          onClick={() => setActiveTab('upload')}
                          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow"
                        >
                          {language === 'bn' ? 'অ্যাসাইনমেন্ট দিন' : 'Submit Practice'}
                        </button>
                      </div>
                    ))}
                </div>
              </div>

              {/* Assessment Submissions & Teacher Feedback List */}
              <div className="lg:col-span-5 space-y-4">
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                  📝 {language === 'bn' ? 'হস্তলিপি মূল্যায়ন ও শিক্ষকের মন্তব্য' : 'Assessed Homework & Feedback'}
                </h3>

                <div className="space-y-3">
                  {studentAssessments.map(asm => (
                    <div
                      key={asm.id}
                      className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-slate-900 dark:text-white">
                          {asm.title}
                        </span>
                        {asm.status === 'evaluated' ? (
                          <span className="text-xs font-black bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full">
                            {asm.totalScore}/100 Marks
                          </span>
                        ) : (
                          <span className="text-xs font-bold bg-amber-100 text-amber-800 px-2.5 py-0.5 rounded-full">
                            Pending Review
                          </span>
                        )}
                      </div>

                      {asm.teacherRemarks && (
                        <div className="bg-slate-50 dark:bg-slate-800/60 p-3 rounded-2xl border border-slate-200 dark:border-slate-700 text-xs italic text-slate-700 dark:text-slate-300">
                          "{asm.teacherRemarks}" – <span className="font-bold text-emerald-600">{asm.teacherName}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        )}

        {/* TAB: AI LIVE SCAN & EVALUATOR */}
        {activeTab === 'ai-evaluator' && (
          <div className="animate-in fade-in">
            <AIHandwritingEvaluator />
          </div>
        )}

        {/* TAB 2: HANDWRITING TRACKER CHARTS */}
        {activeTab === 'progress' && (
          <div className="animate-in fade-in">
            <HandwritingTrackerCharts assessments={studentAssessments} studentName={activeStudent?.studentName} />
          </div>
        )}

        {/* TAB 3: UPLOAD HANDWRITING */}
        {activeTab === 'upload' && (
          <div className="max-w-2xl mx-auto bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl space-y-6 animate-in fade-in">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
              <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">
                📤 {language === 'bn' ? 'হস্তলিপি প্র্যাকটিস শিট আপলোড করুন' : 'Submit Handwriting Practice Sample'}
              </h3>
              <p className="text-xs text-slate-500">
                {language === 'bn'
                  ? 'আপনার খাতার স্পষ্ট ছবি বা পিডিএফ আপলোড করুন। প্রশিক্ষকগণ ২৪ ঘণ্টার মধ্যে মূল্যায়ন করবেন।'
                  : 'Upload clean image or practice page. Certified teachers will evaluate on 6 parameters.'}
              </p>
            </div>

            <form onSubmit={handleUploadSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {language === 'bn' ? 'কোর্স নির্বাচন করুন' : 'Select Course'}
                </label>
                <select
                  value={uploadCourseId}
                  onChange={e => setUploadCourseId(e.target.value as any)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                >
                  {courses.map(c => (
                    <option key={c.id} value={c.id}>
                      {c.titleBn} ({c.titleEn})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    {language === 'bn' ? 'সপ্তাহ নম্বর (Week)' : 'Week Number'}
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={12}
                    value={uploadWeek}
                    onChange={e => setUploadWeek(Number(e.target.value))}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    {language === 'bn' ? 'অ্যাসাইনমেন্টের শিরোনাম' : 'Task Title'}
                  </label>
                  <input
                    type="text"
                    required
                    value={uploadTitle}
                    onChange={e => setUploadTitle(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              {/* Sample Upload Drag & Drop Preview */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {language === 'bn' ? 'হাতের লেখার ছবি নির্বাচন করুন' : 'Upload Image / PDF Sample'}
                </label>
                <div className="border-2 border-dashed border-emerald-500/40 bg-slate-50 dark:bg-slate-800/40 p-6 rounded-2xl text-center space-y-2">
                  <Upload className="w-8 h-8 text-emerald-500 mx-auto" />
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-200">
                    {language === 'bn' ? 'ছবি সিলেক্ট করতে ক্লিক করুন অথবা ড্রাগ করুন' : 'Click or Drag & drop image page here'}
                  </p>
                  <p className="text-[10px] text-slate-400">PNG, JPG, JPEG, or PDF up to 10MB</p>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs rounded-2xl shadow-lg transition-all"
              >
                {language === 'bn' ? 'জমা প্রদান করুন (Submit Task)' : 'Submit Assessment'}
              </button>
            </form>
          </div>
        )}

        {/* TAB 4: COURSES CATALOG */}
        {activeTab === 'courses' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in">
            {courses.map(course => (
              <div
                key={course.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-md flex flex-col justify-between"
              >
                <img src={course.image} alt={course.titleEn} className="w-full h-40 object-cover" />
                <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">
                      {language === 'bn' ? course.titleBn : course.titleEn}
                    </h4>
                    <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold mt-1">
                      ৳{course.fee} • {course.durationWeeks} {language === 'bn' ? 'সপ্তাহ' : 'weeks'}
                    </p>
                  </div>

                  <button
                    onClick={() => setSelectedCourseForEnroll(course)}
                    className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow"
                  >
                    {language === 'bn' ? 'এনরোল ও পেমেন্ট করুন' : 'Enroll & Pay'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 5: CERTIFICATES */}
        {activeTab === 'certificates' && (
          <div className="space-y-6 animate-in fade-in">
            {studentCertificates.length > 0 ? (
              studentCertificates.map(cert => <CertificateView key={cert.id} certificate={cert} />)
            ) : (
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 rounded-3xl text-center space-y-2">
                <Award className="w-12 h-12 text-amber-400 mx-auto" />
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                  {language === 'bn' ? 'এখনো কোনো সনদপত্র ইস্যু হয়নি' : 'No Certificates Issued Yet'}
                </h4>
                <p className="text-xs text-slate-500">
                  {language === 'bn'
                    ? 'কোর্সের সকল অ্যাসাইনমেন্ট ও ফাইনাল পরীক্ষায় উত্তীর্ণ হলে ডিজিটাল ও প্রিন্টযোগ্য সনদপত্র মিলবে।'
                    : 'Complete all weekly assignments to unlock your verified certificate.'}
                </p>
              </div>
            )}
          </div>
        )}

        {/* TAB 6: PAYMENTS & INVOICES */}
        {activeTab === 'payments' && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-md space-y-4 animate-in fade-in">
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
              💳 {language === 'bn' ? 'পেমেন্ট হিস্ট্রি ও চালান' : 'Payment History & Invoices'}
            </h3>

            <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              {studentPayments.map(p => (
                <div key={p.id} className="py-3 flex items-center justify-between">
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white">{p.courseName}</p>
                    <p className="text-[11px] text-slate-500">
                      TxID: <span className="font-mono text-emerald-600">{p.transactionId}</span> • {p.method} • {p.date}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="font-black text-sm text-emerald-600 dark:text-emerald-400 block">৳{p.amount}</span>
                    <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded uppercase font-bold">
                      {p.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 7: EDIT PROFILE */}
        {activeTab === 'profile' && (
          <div className="max-w-3xl mx-auto bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl space-y-6 animate-in fade-in">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
              <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">
                👤 {language === 'bn' ? 'শিক্ষার্থীর প্রোফাইল ও নিবন্ধিত তথ্য' : 'Student Profile Registration Details'}
              </h3>
            </div>

            <form onSubmit={handleProfileSave} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {language === 'bn' ? 'শিক্ষার্থীর নাম' : 'Student Name'}
                </label>
                <input
                  type="text"
                  required
                  value={profileForm.studentName}
                  onChange={e => setProfileForm({ ...profileForm, studentName: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {language === 'bn' ? 'পিতার নাম' : "Father's Name"}
                </label>
                <input
                  type="text"
                  required
                  value={profileForm.fatherName}
                  onChange={e => setProfileForm({ ...profileForm, fatherName: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {language === 'bn' ? 'মাতার নাম' : "Mother's Name"}
                </label>
                <input
                  type="text"
                  required
                  value={profileForm.motherName}
                  onChange={e => setProfileForm({ ...profileForm, motherName: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {language === 'bn' ? 'মোবাইল নম্বর' : 'Mobile Number'}
                </label>
                <input
                  type="text"
                  required
                  value={profileForm.mobile}
                  onChange={e => setProfileForm({ ...profileForm, mobile: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {language === 'bn' ? 'ইমেইল ঠিকানা' : 'Email Address'}
                </label>
                <input
                  type="email"
                  required
                  value={profileForm.email}
                  onChange={e => setProfileForm({ ...profileForm, email: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {language === 'bn' ? 'জেলা' : 'District'}
                </label>
                <input
                  type="text"
                  required
                  value={profileForm.district}
                  onChange={e => setProfileForm({ ...profileForm, district: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {language === 'bn' ? 'স্কুল বা মাদরাসা' : 'School/Madrasah'}
                </label>
                <input
                  type="text"
                  required
                  value={profileForm.schoolOrMadrasah}
                  onChange={e => setProfileForm({ ...profileForm, schoolOrMadrasah: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {language === 'bn' ? 'শ্রেণি / শ্রেণি বিভাগ' : 'Class / Grade'}
                </label>
                <input
                  type="text"
                  required
                  value={profileForm.className}
                  onChange={e => setProfileForm({ ...profileForm, className: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs rounded-2xl shadow-lg transition-all"
                >
                  {language === 'bn' ? 'প্রোফাইল আপডেট করুন' : 'Update Profile Information'}
                </button>
              </div>
            </form>
          </div>
        )}

      </div>

      {/* Payment Gateway Modal */}
      {selectedCourseForEnroll && (
        <PaymentGatewayModal
          course={selectedCourseForEnroll}
          onClose={() => setSelectedCourseForEnroll(null)}
          onSuccess={() => {
            setSelectedCourseForEnroll(null);
            setActiveTab('dashboard');
          }}
        />
      )}

    </div>
  );
};
