import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { HandwritingAssessment, AssessmentCriteria } from '../../types';
import { Sliders, Save, CheckCircle, Sparkles, MessageSquare, AlertCircle } from 'lucide-react';

interface HandwritingEvaluatorProps {
  assessment: HandwritingAssessment;
  onEvaluated?: () => void;
}

export const HandwritingEvaluator: React.FC<HandwritingEvaluatorProps> = ({
  assessment,
  onEvaluated
}) => {
  const { language, evaluateAssessment } = useApp();

  const initialScores: AssessmentCriteria = assessment.criteriaScores || {
    letterFormation: 16,
    alignment: 15,
    spacing: 12,
    sizeConsistency: 12,
    speed: 12,
    presentation: 13
  };

  const [scores, setScores] = useState<AssessmentCriteria>(initialScores);
  const [teacherRemarks, setTeacherRemarks] = useState(
    assessment.teacherRemarks || 'অক্ষর ও মাত্রার বাঁধন বেশ সোজা ও সুন্দর হয়েছে। নিয়মিত অনুশীলনে আরও গতি আসবে।'
  );

  const totalScore =
    scores.letterFormation +
    scores.alignment +
    scores.spacing +
    scores.sizeConsistency +
    scores.speed +
    scores.presentation;

  const getGrade = (score: number) => {
    if (score >= 90) return { label: 'A+', color: 'bg-emerald-500 text-slate-950' };
    if (score >= 80) return { label: 'A', color: 'bg-teal-500 text-slate-950' };
    if (score >= 70) return { label: 'A-', color: 'bg-amber-500 text-slate-950' };
    if (score >= 60) return { label: 'B', color: 'bg-orange-500 text-white' };
    return { label: 'C', color: 'bg-rose-500 text-white' };
  };

  const gradeInfo = getGrade(totalScore);

  const handleSaveEvaluation = (e: React.FormEvent) => {
    e.preventDefault();
    evaluateAssessment(assessment.id, scores, teacherRemarks, 'Md. Kamrul Hasan');
    if (onEvaluated) onEvaluated();
  };

  const quickRemarkTemplates = [
    'অসাধারণ লাইন সেটিং ও মাত্রার সমান্তরালতা!',
    'অক্ষরগুলো সুন্দর হলেও মাত্রায় আরও বাঁক কমাতে হবে।',
    'শব্দের মধ্যবর্তী ফাঁকা স্থান (spacing) ঠিক রাখুন।',
    'পরীক্ষায় আরও দ্রুত লেখার জন্য পেন গ্রিপ সোজা করুন।'
  ];

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xl space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4 gap-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950 px-2.5 py-0.5 rounded-full">
            {language === 'bn' ? 'হ্যান্ডরাইটিং ইভালুয়েশন টুল' : 'Handwriting Evaluator Suite'}
          </span>
          <h3 className="font-extrabold text-base sm:text-lg text-slate-900 dark:text-white mt-1">
            {assessment.title}
          </h3>
          <p className="text-xs text-slate-500">
            {language === 'bn' ? 'শিক্ষার্থী:' : 'Student:'} <span className="font-bold text-slate-800 dark:text-slate-200">{assessment.studentName}</span> ({assessment.courseName})
          </p>
        </div>

        {/* Live Score Display Badge */}
        <div className="flex items-center gap-3 bg-slate-950 text-white p-3 rounded-2xl border border-slate-800">
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-bold block">{language === 'bn' ? 'মোট প্রাপ্ত নম্বর' : 'Total Score'}</span>
            <span className="text-2xl font-black text-emerald-400 leading-none">
              {totalScore} <span className="text-xs font-normal text-slate-400">/ 100</span>
            </span>
          </div>
          <span className={`text-xs font-black px-3 py-1.5 rounded-xl shadow ${gradeInfo.color}`}>
            {gradeInfo.label}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Submitted Handwriting Image Preview */}
        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
              🖼️ {language === 'bn' ? 'জমা দেওয়া খাতার নমুনা' : 'Submitted Practice Specimen'}
            </span>
            <span className="text-[10px] text-slate-400">{assessment.submittedDate}</span>
          </div>

          <div className="bg-slate-950 p-2 rounded-2xl border border-slate-800 shadow-inner relative group">
            <img
              src={assessment.sampleImageUrl}
              alt="Handwriting Specimen"
              className="w-full h-64 object-contain rounded-xl bg-white"
            />
            <div className="absolute top-4 right-4 bg-slate-900/90 text-emerald-300 text-[10px] font-mono px-2 py-1 rounded border border-emerald-500/30">
              Guideline Grid Active
            </div>
          </div>

          {/* Evaluation Criteria Checklist Summary */}
          <div className="bg-slate-50 dark:bg-slate-800/50 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 text-xs space-y-1.5">
            <p className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-emerald-500" />
              {language === 'bn' ? 'মূল্যায়ন নির্দেশিকা (Evaluation Criteria)' : 'Evaluation Criteria Rules'}
            </p>
            <p className="text-slate-600 dark:text-slate-300 text-[11px] leading-relaxed">
              অক্ষরের গঠন (২০) + মাত্রা (২০) + স্পেসিং (১৫) + সাইজ (১৫) + স্পিড (১৫) + প্রেজেন্টেশন (১৫) = ১০০ মার্কস।
            </p>
          </div>
        </div>

        {/* Right: Interactive Criteria Sliders & Remarks */}
        <div className="lg:col-span-7">
          <form onSubmit={handleSaveEvaluation} className="space-y-5">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* 1. Letter Formation (Max 20) */}
              <div className="bg-slate-50 dark:bg-slate-800/60 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span>1. {language === 'bn' ? 'অক্ষরের গঠন (Letter Formation)' : 'Letter Formation'}</span>
                  <span className="text-emerald-600 dark:text-emerald-400">{scores.letterFormation} / 20</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="20"
                  value={scores.letterFormation}
                  onChange={e => setScores({ ...scores, letterFormation: Number(e.target.value) })}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>

              {/* 2. Alignment & Matra (Max 20) */}
              <div className="bg-slate-50 dark:bg-slate-800/60 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span>2. {language === 'bn' ? 'মাত্রার সমতা (Alignment)' : 'Alignment & Matra'}</span>
                  <span className="text-emerald-600 dark:text-emerald-400">{scores.alignment} / 20</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="20"
                  value={scores.alignment}
                  onChange={e => setScores({ ...scores, alignment: Number(e.target.value) })}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>

              {/* 3. Spacing (Max 15) */}
              <div className="bg-slate-50 dark:bg-slate-800/60 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span>3. {language === 'bn' ? 'অক্ষর ও পদের দূরত্ব (Spacing)' : 'Word Spacing'}</span>
                  <span className="text-emerald-600 dark:text-emerald-400">{scores.spacing} / 15</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="15"
                  value={scores.spacing}
                  onChange={e => setScores({ ...scores, spacing: Number(e.target.value) })}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>

              {/* 4. Size Consistency (Max 15) */}
              <div className="bg-slate-50 dark:bg-slate-800/60 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span>4. {language === 'bn' ? 'সাইজের সমতা (Size Consistency)' : 'Size Consistency'}</span>
                  <span className="text-emerald-600 dark:text-emerald-400">{scores.sizeConsistency} / 15</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="15"
                  value={scores.sizeConsistency}
                  onChange={e => setScores({ ...scores, sizeConsistency: Number(e.target.value) })}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>

              {/* 5. Speed (Max 15) */}
              <div className="bg-slate-50 dark:bg-slate-800/60 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span>5. {language === 'bn' ? 'লেখার গতি (Speed)' : 'Writing Speed'}</span>
                  <span className="text-emerald-600 dark:text-emerald-400">{scores.speed} / 15</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="15"
                  value={scores.speed}
                  onChange={e => setScores({ ...scores, speed: Number(e.target.value) })}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>

              {/* 6. Presentation (Max 15) */}
              <div className="bg-slate-50 dark:bg-slate-800/60 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span>6. {language === 'bn' ? 'সামগ্রিক সৌন্দর্য (Presentation)' : 'Overall Presentation'}</span>
                  <span className="text-emerald-600 dark:text-emerald-400">{scores.presentation} / 15</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="15"
                  value={scores.presentation}
                  onChange={e => setScores({ ...scores, presentation: Number(e.target.value) })}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>

            </div>

            {/* Teacher Remarks Box & Quick Templates */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center justify-between">
                <span>💬 {language === 'bn' ? 'শিক্ষকের মন্তব্য ও দিকনির্দেশনা' : 'Teacher Remarks & Feedback'}</span>
              </label>

              {/* Quick Template Chips */}
              <div className="flex flex-wrap gap-1.5 pb-1">
                {quickRemarkTemplates.map((tmpl, idx) => (
                  <button
                    type="button"
                    key={idx}
                    onClick={() => setTeacherRemarks(tmpl)}
                    className="text-[11px] bg-slate-100 hover:bg-emerald-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 px-2.5 py-1 rounded-lg transition-colors border border-slate-200 dark:border-slate-700"
                  >
                    + {tmpl.slice(0, 22)}...
                  </button>
                ))}
              </div>

              <textarea
                rows={3}
                required
                value={teacherRemarks}
                onChange={e => setTeacherRemarks(e.target.value)}
                className="w-full p-3 text-xs rounded-2xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500"
                placeholder="মতামত লিখুন..."
              />
            </div>

            {/* Save Button */}
            <button
              type="submit"
              className="w-full py-3.5 px-4 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs rounded-2xl shadow-lg flex items-center justify-center gap-2 transition-all"
            >
              <Save className="w-4 h-4" />
              <span>
                {language === 'bn'
                  ? `মূল্যায়ন ও ${totalScore} মার্কস সংরক্ষণ করুন`
                  : `Save Evaluation (${totalScore}/100)`}
              </span>
            </button>

          </form>
        </div>

      </div>

    </div>
  );
};
