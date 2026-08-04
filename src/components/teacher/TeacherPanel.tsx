import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { HandwritingAssessment } from '../../types';
import { HandwritingEvaluator } from '../assessment/HandwritingEvaluator';
import {
  Users,
  CheckCircle,
  FileText,
  Upload,
  Calendar,
  Sparkles,
  Search,
  Sliders,
  Check,
  X,
  Clock,
  BookOpen
} from 'lucide-react';

export const TeacherPanel: React.FC = () => {
  const { language, batches, students, assessments, courses } = useApp();

  const [activeTab, setActiveTab] = useState<'assessments' | 'students' | 'attendance' | 'notes'>('assessments');
  const [selectedAssessment, setSelectedAssessment] = useState<HandwritingAssessment | null>(
    assessments.find(a => a.status === 'pending') || assessments[0] || null
  );

  const [selectedBatchId, setSelectedBatchId] = useState<string>(batches[0]?.id || '');
  const [attendanceRecords, setAttendanceRecords] = useState<Record<string, 'present' | 'absent' | 'late'>>({
    'STD-1001': 'present',
    'STD-1002': 'present',
    'STD-1003': 'absent',
    'STD-1004': 'present'
  });

  const [notesTitle, setNotesTitle] = useState('Bangla Matra Practice Worksheet Grid (পিডিএফ)');
  const [notesBatch, setNotesBatch] = useState('BATCH-BN-2026-A');
  const [uploadedNotesList, setUploadedNotesList] = useState([
    { id: '1', title: 'Bangla Matra & Letter Grid Sheet.pdf', batch: 'Bangla Batch B-24', date: '2026-02-10' },
    { id: '2', title: 'English Cursive Slant Guide (4-Line).pdf', batch: 'English Batch C-12', date: '2026-02-15' }
  ]);

  const handleNoteUpload = (e: React.FormEvent) => {
    e.preventDefault();
    setUploadedNotesList([
      {
        id: Date.now().toString(),
        title: notesTitle,
        batch: batches.find(b => b.id === notesBatch)?.batchNameBn || 'Batch',
        date: new Date().toISOString().split('T')[0]
      },
      ...uploadedNotesList
    ]);
    setNotesTitle('');
  };

  const pendingCount = assessments.filter(a => a.status === 'pending').length;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Teacher Banner Header */}
        <div className="bg-gradient-to-r from-teal-900 via-emerald-900 to-slate-900 text-white p-6 sm:p-8 rounded-3xl shadow-xl border border-teal-800/50 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-800/80 text-teal-200 text-xs font-bold border border-teal-600/30">
              <Users className="w-4 h-4 text-teal-300" />
              <span>{language === 'bn' ? 'শিক্ষক প্যানেল ইআরপি' : 'Instructor Workspace'}</span>
            </div>
            <h2 className="text-xl sm:text-3xl font-black text-white mt-2">
              Md. Kamrul Hasan ({language === 'bn' ? 'প্রধান হস্তলিপি প্রশিক্ষক' : 'Chief Specialist'})
            </h2>
            <p className="text-xs sm:text-sm text-teal-100/90 mt-1">
              {language === 'bn'
                ? 'অনলাইন ব্যাচসমূহ পরিচালনা করুন, জমা পড়া খাতা মূল্যায়ন করুন এবং হাজিরা গ্রহণ করুন।'
                : 'Manage batches, evaluate handwriting scripts, and upload practice materials.'}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-slate-950/80 p-3 rounded-2xl border border-teal-700/40 text-center">
              <span className="text-[10px] text-teal-300 uppercase font-bold block">{language === 'bn' ? 'মূল্যায়ন অপেক্ষমাণ' : 'Pending Review'}</span>
              <span className="text-xl font-black text-amber-300">{pendingCount} {language === 'bn' ? 'টি খাতা' : 'scripts'}</span>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-200 dark:border-slate-800 scrollbar-none">
          {[
            { id: 'assessments', labelEn: 'Handwriting Evaluator', labelBn: 'হস্তলিপি মূল্যায়ন', icon: <Sliders className="w-4 h-4" />, badge: pendingCount },
            { id: 'students', labelEn: 'Assigned Students', labelBn: 'বরাদ্দকৃত শিক্ষার্থী', icon: <Users className="w-4 h-4" /> },
            { id: 'attendance', labelEn: 'Class Attendance', labelBn: 'শ্রেণি হাজিরা', icon: <Calendar className="w-4 h-4" /> },
            { id: 'notes', labelEn: 'Upload Practice Worksheets', labelBn: 'প্র্যাকটিস শিট আপলোড', icon: <FileText className="w-4 h-4" /> }
          ].map(tab => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-teal-600 text-white shadow-md'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {tab.icon}
                <span>{language === 'bn' ? tab.labelBn : tab.labelEn}</span>
                {tab.badge !== undefined && tab.badge > 0 && (
                  <span className="w-5 h-5 rounded-full bg-amber-500 text-slate-950 font-black text-[10px] flex items-center justify-center">
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* TAB 1: HANDWRITING EVALUATOR */}
        {activeTab === 'assessments' && (
          <div className="space-y-6 animate-in fade-in">
            
            {/* List of Submissions to select */}
            <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                📋 {language === 'bn' ? 'শিক্ষার্থীদের জমা দেওয়া খাতার তালিকা' : 'Student Submissions Queue'}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {assessments.map(asm => {
                  const isSelected = selectedAssessment?.id === asm.id;
                  return (
                    <button
                      key={asm.id}
                      onClick={() => setSelectedAssessment(asm)}
                      className={`p-3.5 rounded-2xl border text-left transition-all ${
                        isSelected
                          ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/40 ring-2 ring-teal-500'
                          : 'border-slate-200 dark:border-slate-800 hover:border-teal-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-slate-900 dark:text-white">
                          {asm.studentName}
                        </span>
                        {asm.status === 'pending' ? (
                          <span className="text-[10px] bg-amber-500 text-slate-950 px-2 py-0.5 rounded font-black">
                            Pending
                          </span>
                        ) : (
                          <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold">
                            {asm.totalScore}/100
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-500 truncate mt-1">{asm.title}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Evaluator Panel */}
            {selectedAssessment && (
              <HandwritingEvaluator assessment={selectedAssessment} />
            )}

          </div>
        )}

        {/* TAB 2: ASSIGNED STUDENTS */}
        {activeTab === 'students' && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-md space-y-4 animate-in fade-in">
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
              👨‍🎓 {language === 'bn' ? 'আমার ব্যাচের নিবন্ধিত শিক্ষার্থীবৃন্দ' : 'Enrolled Students in My Batches'}
            </h3>

            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {students.map(s => (
                <div key={s.id} className="py-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <img src={s.profilePhoto} alt={s.studentName} className="w-12 h-12 rounded-2xl object-cover border border-teal-500" />
                    <div>
                      <h4 className="font-bold text-sm text-slate-900 dark:text-white">{s.studentName}</h4>
                      <p className="text-xs text-slate-500">
                        {s.schoolOrMadrasah} ({s.className}) • {s.district} • 📞 {s.mobile}
                      </p>
                    </div>
                  </div>

                  <span className="text-xs font-bold bg-teal-100 text-teal-800 px-3 py-1 rounded-full">
                    Active Batch B-24
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: ATTENDANCE REGISTER */}
        {activeTab === 'attendance' && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-md space-y-6 animate-in fade-in">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4 gap-4">
              <div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                  📅 {language === 'bn' ? 'দৈনিক লাইভ ক্লাস হাজিরা রেজিস্টার' : 'Class Attendance Register'}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  তারিখ: {new Date().toLocaleDateString()}
                </p>
              </div>

              <select
                value={selectedBatchId}
                onChange={e => setSelectedBatchId(e.target.value)}
                className="px-3 py-2 text-xs font-bold rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
              >
                {batches.map(b => (
                  <option key={b.id} value={b.id}>
                    {b.batchNameBn} ({b.schedule})
                  </option>
                ))}
              </select>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {students.map(std => {
                const status = attendanceRecords[std.id] || 'present';
                return (
                  <div key={std.id} className="py-3 flex items-center justify-between">
                    <div>
                      <p className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white">{std.studentName}</p>
                      <p className="text-[11px] text-slate-500">ID: {std.id}</p>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => setAttendanceRecords({ ...attendanceRecords, [std.id]: 'present' })}
                        className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                          status === 'present'
                            ? 'bg-emerald-600 text-white shadow'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 hover:bg-emerald-100'
                        }`}
                      >
                        ✓ Present
                      </button>

                      <button
                        onClick={() => setAttendanceRecords({ ...attendanceRecords, [std.id]: 'absent' })}
                        className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                          status === 'absent'
                            ? 'bg-rose-600 text-white shadow'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 hover:bg-rose-100'
                        }`}
                      >
                        ✕ Absent
                      </button>

                      <button
                        onClick={() => setAttendanceRecords({ ...attendanceRecords, [std.id]: 'late' })}
                        className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                          status === 'late'
                            ? 'bg-amber-500 text-slate-950 shadow'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 hover:bg-amber-100'
                        }`}
                      >
                        ⏱ Late
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 4: UPLOAD NOTES */}
        {activeTab === 'notes' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-in fade-in">
            
            <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl shadow-md space-y-4">
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                📤 {language === 'bn' ? 'নতুন প্র্যাকটিস ওয়ার্কবুক আপলোড' : 'Upload Worksheet Grid'}
              </h3>

              <form onSubmit={handleNoteUpload} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    {language === 'bn' ? 'ব্যাচ নির্বাচন করুন' : 'Select Batch'}
                  </label>
                  <select
                    value={notesBatch}
                    onChange={e => setNotesBatch(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                  >
                    {batches.map(b => (
                      <option key={b.id} value={b.id}>
                        {b.batchNameBn}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    {language === 'bn' ? 'প্র্যাকটিস শিটের নাম (PDF)' : 'Worksheet File Title'}
                  </label>
                  <input
                    type="text"
                    required
                    value={notesTitle}
                    onChange={e => setNotesTitle(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-teal-600 hover:bg-teal-500 text-white font-extrabold text-xs rounded-xl shadow"
                >
                  {language === 'bn' ? 'ফাইল শেয়ার করুন' : 'Upload File to Students'}
                </button>
              </form>
            </div>

            <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl shadow-md space-y-4">
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                📁 {language === 'bn' ? 'শেয়ারকৃত প্র্যাকটিস ফাইলসমূহ' : 'Shared Practice Worksheets'}
              </h3>

              <div className="space-y-3">
                {uploadedNotesList.map(item => (
                  <div
                    key={item.id}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <FileText className="w-6 h-6 text-teal-500" />
                      <div>
                        <h4 className="font-bold text-xs text-slate-900 dark:text-white">{item.title}</h4>
                        <p className="text-[11px] text-slate-500">
                          {item.batch} • Uploaded {item.date}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
