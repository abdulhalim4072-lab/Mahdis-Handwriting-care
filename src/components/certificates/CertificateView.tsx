import React, { useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { CertificateData } from '../../types';
import { Award, Download, Printer, CheckCircle, QrCode, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

interface CertificateViewProps {
  certificate: CertificateData;
}

export const CertificateView: React.FC<CertificateViewProps> = ({ certificate }) => {
  const { language } = useApp();
  const certRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    confetti({ particleCount: 50, spread: 60 });
    window.print();
  };

  return (
    <div className="space-y-4">
      
      {/* Top Controls Bar */}
      <div className="flex items-center justify-between bg-slate-900 text-white p-4 rounded-2xl border border-slate-800">
        <div className="flex items-center gap-2">
          <Award className="w-5 h-5 text-amber-400" />
          <span className="font-bold text-xs sm:text-sm">
            {language === 'bn' ? 'অফিসিয়াল ডিজিটাল সনদপত্র' : 'Verified Digital Certificate'}
          </span>
          <span className="text-[10px] bg-emerald-500/20 text-emerald-300 font-mono px-2 py-0.5 rounded border border-emerald-500/30">
            #{certificate.certificateNumber}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>{language === 'bn' ? 'প্রিন্ট / ডাউনলোড PDF' : 'Print / Download PDF'}</span>
          </button>
        </div>
      </div>

      {/* Printable Certificate Frame */}
      <div
        ref={certRef}
        className="bg-[#FFFDF7] text-slate-900 p-8 sm:p-12 rounded-3xl border-8 border-emerald-900 shadow-2xl relative overflow-hidden font-serif max-w-4xl mx-auto border-double print:border-none print:shadow-none print:p-0"
      >
        {/* Background Watermark Seal */}
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.04] pointer-events-none">
          <div className="w-96 h-96 rounded-full border-[16px] border-emerald-950 flex items-center justify-center">
            <Award className="w-64 h-64 text-emerald-950" />
          </div>
        </div>

        {/* Ornate Corner Accents */}
        <div className="absolute top-4 left-4 w-12 h-12 border-t-4 border-l-4 border-emerald-800"></div>
        <div className="absolute top-4 right-4 w-12 h-12 border-t-4 border-r-4 border-emerald-800"></div>
        <div className="absolute bottom-4 left-4 w-12 h-12 border-b-4 border-l-4 border-emerald-800"></div>
        <div className="absolute bottom-4 right-4 w-12 h-12 border-b-4 border-r-4 border-emerald-800"></div>

        {/* Certificate Content Stack */}
        <div className="text-center space-y-6 relative z-10 py-4">
          
          {/* Header & Logo */}
          <div className="space-y-1">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-emerald-900 text-amber-300 font-sans font-bold text-xl shadow-md mb-2">
              BHAMS
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-emerald-950 uppercase tracking-wider">
              BANGLADESH HANDWRITING ACADEMY
            </h1>
            <p className="text-xs sm:text-sm font-sans font-bold text-emerald-800 tracking-widest uppercase">
              GOBT. REG. NO: BHAMS/REG/2026 • DHAKA, BANGLADESH
            </p>
          </div>

          <div className="w-32 h-0.5 bg-amber-500 mx-auto"></div>

          {/* Certificate Title */}
          <div className="space-y-1">
            <h2 className="text-xl sm:text-3xl font-black text-amber-800 italic uppercase">
              Certificate of Completion
            </h2>
            <p className="text-xs text-slate-600 italic">
              This is to officially certify that
            </p>
          </div>

          {/* Student Name */}
          <div className="py-2 border-b-2 border-slate-300 max-w-lg mx-auto">
            <h3 className="text-2xl sm:text-4xl font-black text-slate-900 font-sans tracking-wide">
              {certificate.studentName}
            </h3>
            <p className="text-xs text-slate-500 font-sans mt-1">
              Son/Daughter of: <span className="font-bold text-slate-800">{certificate.fatherName}</span>
            </p>
          </div>

          {/* Course Details */}
          <div className="max-w-2xl mx-auto space-y-2 text-xs sm:text-sm text-slate-800 font-sans leading-relaxed">
            <p>
              has successfully completed the specialized <span className="font-bold text-emerald-900">{certificate.courseNameEn}</span> ({certificate.courseNameBn}) with an outstanding academic grade of{' '}
              <span className="font-black text-emerald-800 bg-amber-100 px-2.5 py-0.5 rounded border border-amber-300">
                Grade {certificate.grade}
              </span>.
            </p>
            <p className="text-xs text-slate-600">
              Demonstrating mastery in line alignment, matra formation, cursive flow, and exam speed writing.
            </p>
          </div>

          {/* Signatures & QR Code Section */}
          <div className="pt-8 grid grid-cols-3 items-end gap-4 font-sans text-xs">
            
            {/* Instructor Signature */}
            <div className="text-center space-y-1">
              <div className="h-10 flex items-end justify-center">
                <span className="font-serif italic text-emerald-900 text-lg border-b border-slate-400 px-4">
                  {certificate.instructorName}
                </span>
              </div>
              <p className="font-bold text-slate-900">{certificate.instructorName}</p>
              <p className="text-[10px] text-slate-500">Chief Handwriting Specialist</p>
            </div>

            {/* QR Code Seal Center */}
            <div className="text-center space-y-1 flex flex-col items-center">
              <div className="w-20 h-20 bg-white p-1.5 border-2 border-emerald-800 rounded-xl shadow-md flex items-center justify-center">
                <QrCode className="w-16 h-16 text-emerald-950" />
              </div>
              <span className="text-[9px] text-slate-500 font-mono">
                Scan to Verify <br /> {certificate.certificateNumber}
              </span>
            </div>

            {/* Director Signature */}
            <div className="text-center space-y-1">
              <div className="h-10 flex items-end justify-center">
                <span className="font-serif italic text-emerald-900 text-lg border-b border-slate-400 px-4">
                  {certificate.directorName}
                </span>
              </div>
              <p className="font-bold text-slate-900">{certificate.directorName}</p>
              <p className="text-[10px] text-slate-500">Academic Director & Chairman</p>
            </div>

          </div>

          <div className="pt-4 text-[10px] text-slate-500 font-sans flex items-center justify-between border-t border-slate-200">
            <span>Issued Date: {certificate.issueDate}</span>
            <span className="text-emerald-700 font-semibold">Bangladesh Handwriting Academy Verification System</span>
          </div>

        </div>
      </div>

    </div>
  );
};
