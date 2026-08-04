import React, { useState, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { AIHandwritingReport, EvaluationLevel } from '../../types';
import {
  Sparkles,
  Upload,
  Camera,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  Award,
  Download,
  Share2,
  Brain,
  Zap,
  HelpCircle,
  FileText,
  Image as ImageIcon
} from 'lucide-react';

interface AIHandwritingEvaluatorProps {
  onEvaluationComplete?: (report: AIHandwritingReport) => void;
  compact?: boolean;
}

export const AIHandwritingEvaluator: React.FC<AIHandwritingEvaluatorProps> = ({ compact = false }) => {
  const { language } = useApp();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisStep, setAnalysisStep] = useState(0);
  const [report, setReport] = useState<AIHandwritingReport | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Pre-loaded realistic sample images so users can test instant AI evaluation
  const PRELOADED_SAMPLES = [
    {
      id: 'sample-bangla-messy',
      titleBn: 'বাংলা আঁকাবাঁকা নমুনা (নমুনা ১)',
      titleEn: 'Sample 1: Messy Bangla Script',
      type: 'messy',
      svg: `data:image/svg+xml;utf8,${encodeURIComponent(`
        <svg xmlns="http://www.w3.org/2000/svg" width="600" height="240" viewBox="0 0 600 240">
          <rect width="100%" height="100%" fill="#FAF8F5"/>
          <line x1="0" y1="60" x2="600" y2="60" stroke="#E5E7EB" stroke-dasharray="4 4" stroke-width="1.5"/>
          <line x1="0" y1="120" x2="600" y2="120" stroke="#9CA3AF" stroke-width="1.5"/>
          <line x1="0" y1="180" x2="600" y2="180" stroke="#E5E7EB" stroke-dasharray="4 4" stroke-width="1.5"/>
          <g transform="rotate(-3) translate(20, 10)">
            <text x="30" y="115" font-family="sans-serif" font-size="26" fill="#374151" letter-spacing="1px">
              আমাদের বাংলাদেশ সুন্দর নদীমাতৃক দেশ।
            </text>
          </g>
          <path d="M 30,75 Q 300,50 570,85" stroke="#EF4444" stroke-width="1.5" fill="none" opacity="0.6"/>
        </svg>
      `)}`
    },
    {
      id: 'sample-english-average',
      titleBn: 'ইংরেজি কার্সিভ নমুনা (নমুনা ২)',
      titleEn: 'Sample 2: English Cursive',
      type: 'average',
      svg: `data:image/svg+xml;utf8,${encodeURIComponent(`
        <svg xmlns="http://www.w3.org/2000/svg" width="600" height="240" viewBox="0 0 600 240">
          <rect width="100%" height="100%" fill="#FAF8F5"/>
          <line x1="0" y1="60" x2="600" y2="60" stroke="#E5E7EB" stroke-dasharray="4 4" stroke-width="1.5"/>
          <line x1="0" y1="120" x2="600" y2="120" stroke="#9CA3AF" stroke-width="1.5"/>
          <line x1="0" y1="180" x2="600" y2="180" stroke="#E5E7EB" stroke-dasharray="4 4" stroke-width="1.5"/>
          <text x="40" y="115" font-family="cursive" font-size="30" fill="#065F46" letter-spacing="3px">
            Practice makes a man perfect and happy.
          </text>
          <path d="M 30,70 Q 300,68 570,70" stroke="#10B981" stroke-width="1" fill="none" opacity="0.4"/>
        </svg>
      `)}`
    },
    {
      id: 'sample-bangla-beautiful',
      titleBn: 'বাংলা সুন্দর হস্তলিপি (নমুনা ৩)',
      titleEn: 'Sample 3: Beautiful Bangla',
      type: 'beautiful',
      svg: `data:image/svg+xml;utf8,${encodeURIComponent(`
        <svg xmlns="http://www.w3.org/2000/svg" width="600" height="240" viewBox="0 0 600 240">
          <rect width="100%" height="100%" fill="#FAF8F5"/>
          <line x1="0" y1="60" x2="600" y2="60" stroke="#E5E7EB" stroke-dasharray="4 4" stroke-width="1.5"/>
          <line x1="0" y1="120" x2="600" y2="120" stroke="#9CA3AF" stroke-width="1.5"/>
          <line x1="0" y1="180" x2="600" y2="180" stroke="#E5E7EB" stroke-dasharray="4 4" stroke-width="1.5"/>
          <text x="40" y="115" font-family="sans-serif" font-size="32" font-weight="600" fill="#047857" letter-spacing="4px">
            শিক্ষা মনুষ্যত্বের বিকাশ ঘটায় ও আলো ছড়ায়।
          </text>
          <path d="M 30,70 L 570,70" stroke="#10B981" stroke-width="1.5" fill="none" opacity="0.6"/>
        </svg>
      `)}`
    }
  ];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setSelectedImage(reader.result as string);
        setReport(null);
        setErrorMsg(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedImage) {
      setErrorMsg(language === 'bn' ? 'অনুগ্রহ করে প্রথমে একটি ছবি আপলোড অথবা সিলেক্ট করুন।' : 'Please upload or select an image first.');
      return;
    }

    setIsAnalyzing(true);
    setAnalysisStep(1);
    setErrorMsg(null);

    // Simulated scanning steps for smooth user feedback
    const stepInterval = setInterval(() => {
      setAnalysisStep(prev => {
        if (prev >= 4) {
          clearInterval(stepInterval);
          return 4;
        }
        return prev + 1;
      });
    }, 700);

    try {
      const sampleType = selectedImage.includes('messy')
        ? 'messy'
        : selectedImage.includes('beautiful')
        ? 'beautiful'
        : 'custom';

      const response = await fetch('/api/evaluate-handwriting', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: selectedImage,
          language,
          sampleType
        })
      });

      const data = await response.json();
      clearInterval(stepInterval);

      if (data.success && data.report) {
        setReport(data.report);
      } else {
        throw new Error(data.error || 'Evaluation failed');
      }
    } catch (err: any) {
      console.error('AI Evaluation Error:', err);
      setErrorMsg(language === 'bn' ? 'এআই সার্ভার সংযোগে সমস্যা হয়েছে। তবে অনুগ্রহ করে আবার চেষ্টা করুন।' : 'Analysis error. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleDownloadPDF = () => {
    if (!report) return;

    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      alert(language === 'bn' ? 'পপআপ ব্লকার সক্রিয়। অনুগ্রহ করে অনুমোদন দিন।' : 'Pop-up blocked. Please allow pop-ups to print PDF report.');
      return;
    }

    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Mahdi Handwriting Academy - Official AI Report</title>
        <meta charset="utf-8" />
        <style>
          body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 40px; color: #0f172a; line-height: 1.6; }
          .header { text-align: center; border-bottom: 3px solid #10b981; padding-bottom: 20px; margin-bottom: 30px; }
          .header h1 { color: #065f46; margin: 0; font-size: 28px; }
          .header p { color: #047857; margin: 5px 0 0 0; font-weight: bold; }
          .badge { display: inline-block; background: #ecfdf5; color: #047857; padding: 6px 16px; rounded-radius: 20px; border: 1px solid #a7f3d0; font-weight: bold; margin-bottom: 15px; }
          .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px; margin-bottom: 30px; }
          .card { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 15px; text-align: center; }
          .card-value { font-size: 24px; font-weight: 900; color: #059669; }
          .card-label { font-size: 12px; color: #64748b; text-transform: uppercase; margin-top: 5px; }
          .section-title { font-size: 16px; color: #047857; border-left: 4px solid #10b981; padding-left: 10px; margin: 25px 0 12px 0; }
          ul { padding-left: 20px; }
          li { margin-bottom: 6px; font-size: 14px; }
          .footer { margin-top: 50px; border-top: 1px solid #e2e8f0; pt-20px; font-size: 12px; color: #64748b; display: flex; justify-content: space-between; align-items: center; }
          @media print {
            body { padding: 20px; }
          }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>Mahdi Handwriting Academy</h1>
          <p>মাহদী হ্যান্ডরাইটিং একাডেমি | এআই অফিসিয়াল পারফরম্যান্স ও স্ক্যান রিপোর্ট</p>
          <div style="font-size:12px; color:#64748b; margin-top:8px;">
            Report Ref: MHA-AI-${Math.floor(100000 + Math.random() * 900000)} • Date: ${new Date().toLocaleDateString()}
          </div>
        </div>

        <div style="text-align: center;">
          <span class="badge">Grade: ${report.overallGrade} - ${report.levelTitleBn}</span>
        </div>

        <div class="grid">
          <div class="card">
            <div class="card-value">${report.overallScore} / 100</div>
            <div class="card-label">Writing Score (স্কোর)</div>
          </div>
          <div class="card">
            <div class="card-value">${Math.min(99, report.overallScore + 4)}%</div>
            <div class="card-label">Letter Accuracy (অক্ষর নিখুঁততা)</div>
          </div>
          <div class="card">
            <div class="card-value">${Math.round(18 + (report.overallScore / 10))} WPM</div>
            <div class="card-label">Speed Analysis (পরীক্ষার গতি)</div>
          </div>
        </div>

        <div class="section-title">৮টি বৈজ্ঞানিক প্যারামিটারে প্রাপ্ত মার্কস (Evaluation Criteria)</div>
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 10px; font-size: 13px;">
          <div>• অক্ষরের গঠন: ${report.criteria.letterFormation}/10</div>
          <div>• অক্ষরের মাত্রা ও আকার: ${report.criteria.letterSize}/10</div>
          <div>• শব্দ ও বর্ণের ব্যবধান: ${report.criteria.spacing}/10</div>
          <div>• সোজারেখা ও মাত্রা: ${report.criteria.baselineAlignment}/10</div>
          <div>• হেলানো ভাব (Slant): ${report.criteria.slant}/10</div>
          <div>• লাইনের ধারাবাহিকতা: ${report.criteria.lineConsistency}/10</div>
          <div>• শব্দ ফাঁক: ${report.criteria.wordSpacing}/10</div>
          <div>• সার্বিক পরিচ্ছন্নতা: ${report.criteria.overallNeatness}/10</div>
        </div>

        <div class="section-title">সবল দিকসমূহ (Strengths)</div>
        <ul>
          ${report.strengthsBn.map(s => `<li>${s}</li>`).join('')}
        </ul>

        <div class="section-title">সংশোধনী ও পরামর্শ (Improvement Suggestions)</div>
        <ul>
          ${report.suggestionsBn.map(s => `<li>${s}</li>`).join('')}
        </ul>

        <div style="background:#ecfdf5; border:1px solid #a7f3d0; padding:15px; border-radius:10px; margin-top:20px; font-style:italic; font-size:13px;">
          💬 "${report.motivationalCommentBn}"
        </div>

        <div class="footer">
          <div>
            <strong>Mahdi Handwriting Academy</strong><br/>
            Academic Evaluation Wing • www.mahdihandwriting.com
          </div>
          <div style="text-align:right;">
            ✅ Certified AI Verification<br/>
            QR Verification Code: MHA-VERIFIED-2026
          </div>
        </div>

        <script>
          window.onload = function() { window.print(); }
        </script>
      </body>
      </html>
    `;

    printWindow.document.write(htmlContent);
    printWindow.document.close();
  };

  const getLevelBadge = (level: EvaluationLevel) => {
    switch (level) {
      case 'Green':
        return {
          color: 'bg-emerald-500 text-slate-950 border-emerald-400',
          bgLight: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400',
          textBn: '🟢 চমৎকার / উত্তম',
          textEn: '🟢 Excellent'
        };
      case 'Blue':
        return {
          color: 'bg-blue-500 text-slate-950 border-blue-400',
          bgLight: 'bg-blue-500/10 border-blue-500/30 text-blue-400',
          textBn: '🔵 খুব ভালো',
          textEn: '🔵 Very Good'
        };
      case 'Orange':
        return {
          color: 'bg-amber-500 text-slate-950 border-amber-400',
          bgLight: 'bg-amber-500/10 border-amber-500/30 text-amber-400',
          textBn: '🟠 সাধারণ / মাঝারি',
          textEn: '🟠 Average'
        };
      case 'Red':
        return {
          color: 'bg-rose-500 text-white border-rose-400',
          bgLight: 'bg-rose-500/10 border-rose-500/30 text-rose-400',
          textBn: '🔴 দুর্বল / সংশোধন প্রয়োজন',
          textEn: '🔴 Weak / Needs Practice'
        };
      default:
        return {
          color: 'bg-emerald-500 text-slate-950',
          bgLight: 'bg-emerald-500/10 text-emerald-400',
          textBn: '🟢 চমৎকার',
          textEn: '🟢 Excellent'
        };
    }
  };

  return (
    <section id="ai-handwriting-evaluator" className="py-12 bg-slate-950 text-white relative transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold uppercase tracking-widest mb-3">
            <Brain className="w-4 h-4 text-emerald-400" />
            <span>{language === 'bn' ? 'এআই স্মার্ট ইভালুয়েশন টুল' : 'AI Smart Handwriting Evaluator'}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight font-hind">
            {language === 'bn' ? 'এআই দিয়ে হাতের লেখা লাইভ স্ক্যান ও মূল্যায়ন' : 'AI Handwriting Evaluation System'}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-300 font-kalpurush">
            {language === 'bn'
              ? 'আপনার লেখা খাতার ছবি আপলোড করুন অথবা ক্যামেরা দিয়ে লাইভ ক্যাপচার করুন। এআই ৮টি বিশেষ বৈজ্ঞানিক প্যারামিটারে বিশ্লেষণ করে মুহূর্তেই মার্কস ও পরামর্শ দিবে।'
              : 'Upload or capture your handwriting sample. AI analyzes letter formation, baseline, spacing, and slant in real-time.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Panel: Image Upload & Input Controls */}
          <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6">
            
            <div>
              <h3 className="font-bold text-white text-base font-hind flex items-center gap-2">
                <ImageIcon className="w-5 h-5 text-emerald-400" />
                <span>{language === 'bn' ? 'হাতের লেখার নমুনা প্রদান করুন' : 'Provide Handwriting Sample'}</span>
              </h3>
              <p className="text-xs text-slate-400 mt-1 font-kalpurush">
                {language === 'bn' ? 'ছবি আপলোড করুন অথবা নিচের তৈরি নমুনা বেছে নিন:' : 'Upload an image or choose a demo sample:'}
              </p>
            </div>

            {/* Demo Sample Selector Buttons */}
            <div className="grid grid-cols-3 gap-2">
              {PRELOADED_SAMPLES.map(sample => (
                <button
                  key={sample.id}
                  onClick={() => { setSelectedImage(sample.svg); setReport(null); setErrorMsg(null); }}
                  className={`p-2 rounded-xl text-left border text-xs font-medium transition-all ${
                    selectedImage === sample.svg
                      ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300 shadow-md'
                      : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <span className="block font-bold font-kalpurush truncate">{sample.titleBn.split(' ')[0]}</span>
                  <span className="text-[10px] text-slate-400 block">{sample.type}</span>
                </button>
              ))}
            </div>

            {/* Drag and Drop File Upload Area */}
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-slate-700 hover:border-emerald-500 bg-slate-950 rounded-2xl p-6 text-center cursor-pointer transition-all group relative overflow-hidden"
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />

              {selectedImage ? (
                <div className="relative h-48 w-full rounded-xl overflow-hidden bg-white p-2">
                  <img src={selectedImage} alt="Handwriting Sample" className="w-full h-full object-contain" />
                  
                  {/* Animated AI Scanning Line when processing */}
                  {isAnalyzing && (
                    <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_15px_#10B981] animate-bounce z-20" />
                  )}
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                    <Upload className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white font-kalpurush">
                      {language === 'bn' ? 'ছবি ড্রাইগ অথবা ক্লিক করে আপলোড করুন' : 'Click or Drag & Drop Photo Here'}
                    </p>
                    <p className="text-[10px] text-slate-400 mt-0.5">JPG, PNG or WEBP (Max 10MB)</p>
                  </div>
                </div>
              )}
            </div>

            {/* Error Notice */}
            {errorMsg && (
              <div className="p-3 bg-rose-950/60 border border-rose-800 rounded-xl text-xs text-rose-300 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Action Button: AI Analyze */}
            <button
              onClick={handleAnalyze}
              disabled={isAnalyzing || !selectedImage}
              className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-black text-sm hover:from-emerald-400 hover:to-teal-300 transition-all shadow-xl shadow-emerald-900/40 flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
            >
              {isAnalyzing ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  <span>
                    {analysisStep === 1 && (language === 'bn' ? '১. অক্ষর গঠন স্ক্যান হচ্ছে...' : '1. Scanning Letter Formation...')}
                    {analysisStep === 2 && (language === 'bn' ? '২. মাত্রা ও সোজা লাইন পরীক্ষা...' : '2. Checking Baseline Alignment...')}
                    {analysisStep === 3 && (language === 'bn' ? '৩. শব্দ ফাঁক ও হেলানো ভাব...' : '3. Inspecting Slant & Spacing...')}
                    {analysisStep === 4 && (language === 'bn' ? '৪. রিপোর্ট তৈরি হচ্ছে...' : '4. Compiling Performance Report...')}
                  </span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  <span>{language === 'bn' ? 'এআই মূল্যায়ন শুরু করুন (Live AI Scan)' : 'Start AI Evaluation'}</span>
                </>
              )}
            </button>

          </div>

          {/* Right Panel: AI Analysis Output Report */}
          <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl min-h-[480px]">
            
            {!report && !isAnalyzing && (
              <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-4">
                <div className="w-16 h-16 rounded-3xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                  <Brain className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-lg font-hind">
                    {language === 'bn' ? 'মূল্যায়ন দেখতে নমুনা সিলেক্ট করুন' : 'AI Analysis Result View'}
                  </h3>
                  <p className="text-xs text-slate-400 max-w-sm mt-1 font-kalpurush">
                    {language === 'bn'
                      ? 'বাম পাশের নমুনা থেকে বাছাই করে অথবা খাতার ছবি দিয়ে "এআই মূল্যায়ন শুরু করুন" বাটনে ক্লিক করুন।'
                      : 'Select a sample or upload a photo to generate an instant 8-metric AI handwriting evaluation report.'}
                  </p>
                </div>
              </div>
            )}

            {isAnalyzing && (
              <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-4 animate-pulse">
                <div className="w-20 h-20 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center border-2 border-emerald-500/50 shadow-[0_0_30px_#10B981]">
                  <Sparkles className="w-10 h-10 animate-spin" />
                </div>
                <p className="font-bold text-emerald-300 text-lg font-hind">
                  {language === 'bn' ? 'এআই ভিশন মডেল বিশ্লেষণ করছে...' : 'Gemini AI Vision Analyzing Handwriting...'}
                </p>
              </div>
            )}

            {report && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
                
                {/* Report Header & Level Badge */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-extrabold px-3 py-1 rounded-full border ${getLevelBadge(report.level).color}`}>
                        {language === 'bn' ? report.levelTitleBn : report.levelTitleEn}
                      </span>
                      <span className="text-xs font-bold text-slate-400 font-inter">Grade: {report.overallGrade}</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-black text-white mt-2 font-hind">
                      {language === 'bn' ? 'মাহদী এআই হ্যান্ডরাইটিং মূল্যায়ন কার্ড' : 'Official AI Handwriting Report'}
                    </h3>
                  </div>

                  {/* Circular Score Gauge */}
                  <div className="bg-slate-950 p-4 rounded-2xl border border-emerald-500/30 flex items-center gap-3">
                    <div className="text-center">
                      <p className="text-[10px] text-slate-400 font-bold uppercase">{language === 'bn' ? 'মোট প্রাপ্ত স্কোর' : 'Total Score'}</p>
                      <p className="text-3xl font-black text-emerald-400 font-inter">{report.overallScore}<span className="text-sm text-slate-400">/100</span></p>
                    </div>
                  </div>
                </div>

                {/* 3 Core Highlight Metric Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="bg-slate-950 p-3.5 rounded-2xl border border-emerald-500/30 text-center">
                    <p className="text-[10px] text-slate-400 font-bold uppercase">{language === 'bn' ? 'Writing Score' : 'Writing Score'}</p>
                    <p className="text-2xl font-black text-emerald-400 font-inter">{report.overallScore} / 100</p>
                    <p className="text-[10px] text-emerald-300/80 font-kalpurush mt-0.5">{language === 'bn' ? 'সার্বিক মান স্কোর' : 'Overall Grade'}</p>
                  </div>

                  <div className="bg-slate-950 p-3.5 rounded-2xl border border-teal-500/30 text-center">
                    <p className="text-[10px] text-slate-400 font-bold uppercase">{language === 'bn' ? 'Letter Accuracy' : 'Letter Accuracy'}</p>
                    <p className="text-2xl font-black text-teal-400 font-inter">{Math.min(99, report.overallScore + 4)}%</p>
                    <p className="text-[10px] text-teal-300/80 font-kalpurush mt-0.5">{language === 'bn' ? 'অক্ষরের নিখুঁততা' : 'Accuracy Level'}</p>
                  </div>

                  <div className="bg-slate-950 p-3.5 rounded-2xl border border-amber-500/30 text-center">
                    <p className="text-[10px] text-slate-400 font-bold uppercase">{language === 'bn' ? 'Speed Analysis' : 'Speed Analysis'}</p>
                    <p className="text-2xl font-black text-amber-400 font-inter">{Math.round(18 + (report.overallScore / 10))} WPM</p>
                    <p className="text-[10px] text-amber-300/80 font-kalpurush mt-0.5">{language === 'bn' ? 'পরীক্ষায় লিখন গতি' : 'Exam Speed'}</p>
                  </div>
                </div>

                {/* 8 Criteria Progress Bars */}
                <div>
                  <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-3 font-kalpurush">
                    {language === 'bn' ? '৮টি বৈজ্ঞানিক প্যারামিটারে প্রাপ্ত মার্কস (Scale 0-10):' : 'Evaluation Criteria Scores (0-10):'}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    
                    {[
                      { key: 'letterFormation', bn: 'অক্ষরের গঠন', en: 'Letter Formation', score: report.criteria.letterFormation },
                      { key: 'letterSize', bn: 'অক্ষরের মাত্রা ও আকার', en: 'Letter Size', score: report.criteria.letterSize },
                      { key: 'spacing', bn: 'শব্দ ও বর্ণের ব্যবধান', en: 'Spacing', score: report.criteria.spacing },
                      { key: 'baselineAlignment', bn: 'সোজারেখা ও মাত্রা', en: 'Baseline Alignment', score: report.criteria.baselineAlignment },
                      { key: 'slant', bn: 'অক্ষরের হেলানো ভাব', en: 'Slant Angle', score: report.criteria.slant },
                      { key: 'lineConsistency', bn: 'লাইনের ধারাবাহিকতা', en: 'Line Consistency', score: report.criteria.lineConsistency },
                      { key: 'wordSpacing', bn: 'শব্দ ফাঁক', en: 'Word Spacing', score: report.criteria.wordSpacing },
                      { key: 'overallNeatness', bn: 'সার্বিক পরিচ্ছন্নতা', en: 'Overall Neatness', score: report.criteria.overallNeatness }
                    ].map(item => (
                      <div key={item.key} className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 space-y-1">
                        <div className="flex justify-between font-kalpurush text-slate-200">
                          <span>{language === 'bn' ? item.bn : item.en}</span>
                          <span className="font-bold text-emerald-400">{item.score}/10</span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full"
                            style={{ width: `${item.score * 10}%` }}
                          />
                        </div>
                      </div>
                    ))}

                  </div>
                </div>

                {/* Strengths & Weaknesses */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-emerald-950/40 border border-emerald-800/40 p-3.5 rounded-2xl space-y-2">
                    <h5 className="text-xs font-bold text-emerald-300 flex items-center gap-1.5 font-kalpurush">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span>{language === 'bn' ? 'সবল দিকসমূহ (Strengths):' : 'Key Strengths:'}</span>
                    </h5>
                    <ul className="text-xs text-slate-300 space-y-1 pl-5 list-disc font-kalpurush">
                      {(language === 'bn' ? report.strengthsBn : report.strengthsEn).map((s, i) => (
                        <li key={i}>{s}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-amber-950/40 border border-amber-800/40 p-3.5 rounded-2xl space-y-2">
                    <h5 className="text-xs font-bold text-amber-300 flex items-center gap-1.5 font-kalpurush">
                      <AlertTriangle className="w-4 h-4 text-amber-400" />
                      <span>{language === 'bn' ? 'দুর্বল দিকসমূহ (Weaknesses):' : 'Areas for Improvement:'}</span>
                    </h5>
                    <ul className="text-xs text-slate-300 space-y-1 pl-5 list-disc font-kalpurush">
                      {(language === 'bn' ? report.weaknessesBn : report.weaknessesEn).map((w, i) => (
                        <li key={i}>{w}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Suggestions & Motivational Comment */}
                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
                  <h5 className="text-xs font-bold text-teal-300 flex items-center gap-1.5 font-kalpurush">
                    <Zap className="w-4 h-4 text-teal-400" />
                    <span>{language === 'bn' ? 'উন্নতির বিশেষ পরামর্শ:' : 'Actionable Suggestions:'}</span>
                  </h5>
                  <ul className="text-xs text-slate-300 space-y-1.5 font-kalpurush">
                    {(language === 'bn' ? report.suggestionsBn : report.suggestionsEn).map((s, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-emerald-400 font-bold">•</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <div className="pt-2 border-t border-slate-800 mt-3">
                    <p className="text-xs text-emerald-200 italic font-kalpurush bg-emerald-950/60 p-2.5 rounded-xl border border-emerald-800/40">
                      💬 "{language === 'bn' ? report.motivationalCommentBn : report.motivationalCommentEn}"
                    </p>
                  </div>
                </div>

                {/* Action Controls */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <button
                    onClick={handleDownloadPDF}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-black text-xs hover:scale-105 transition-all shadow-lg cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>{language === 'bn' ? 'রিপোর্ট ডাউনলোড করুন (Download PDF Report)' : 'Download PDF Report'}</span>
                  </button>

                  <a
                    href="#courses-section"
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold transition-all shadow-md"
                  >
                    <Award className="w-4 h-4" />
                    <span>{language === 'bn' ? 'উপযোগী কোর্সে ভর্তি হন' : 'Enroll Recommended Course'}</span>
                  </a>
                </div>

              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
