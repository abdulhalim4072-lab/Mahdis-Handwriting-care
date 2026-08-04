import React from 'react';
import { useApp } from '../../context/AppContext';
import { HandwritingAssessment } from '../../types';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend
} from 'recharts';
import { TrendingUp, Award, Zap, CheckCircle2 } from 'lucide-react';

interface HandwritingTrackerChartsProps {
  assessments: HandwritingAssessment[];
  studentName?: string;
}

export const HandwritingTrackerCharts: React.FC<HandwritingTrackerChartsProps> = ({
  assessments,
  studentName = 'Student'
}) => {
  const { language } = useApp();

  const evaluatedList = assessments
    .filter(a => a.status === 'evaluated' && a.totalScore !== undefined)
    .sort((a, b) => a.weekNumber - b.weekNumber);

  if (evaluatedList.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 rounded-3xl text-center space-y-3">
        <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
          {language === 'bn'
            ? 'এখনো কোনো অ্যাসেসমেন্ট মূল্যায়ন করা হয়নি।'
            : 'No evaluated assessments available yet for tracking.'}
        </p>
        <p className="text-xs text-slate-500">
          {language === 'bn'
            ? 'হাতে লেখা হোমওয়ার্ক জমা দিলে শিক্ষক মূল্যায়নের পর এখানে প্রোগ্রেস গ্রাফ দেখা যাবে।'
            : 'Upload your practice pages to see your improvement graphs here.'}
        </p>
      </div>
    );
  }

  const initialScore = evaluatedList[0].totalScore || 0;
  const latestScore = evaluatedList[evaluatedList.length - 1].totalScore || 0;
  const improvementPercent =
    initialScore > 0 ? Math.round(((latestScore - initialScore) / initialScore) * 100) : 0;

  // Prepare line chart data
  const lineData = evaluatedList.map(a => ({
    week: `${language === 'bn' ? 'সপ্তাহ' : 'Week'} ${a.weekNumber}`,
    score: a.totalScore,
    target: 95
  }));

  // Prepare criteria breakdown data for latest assessment
  const latestCriteria = evaluatedList[evaluatedList.length - 1].criteriaScores || {
    letterFormation: 0,
    alignment: 0,
    spacing: 0,
    sizeConsistency: 0,
    speed: 0,
    presentation: 0
  };

  const criteriaData = [
    {
      name: language === 'bn' ? 'অক্ষরের গঠন' : 'Formation',
      score: latestCriteria.letterFormation,
      max: 20
    },
    {
      name: language === 'bn' ? 'মাত্রার সামঞ্জস্য' : 'Alignment',
      score: latestCriteria.alignment,
      max: 20
    },
    {
      name: language === 'bn' ? 'অক্ষরের দূরত্ব' : 'Spacing',
      score: latestCriteria.spacing,
      max: 15
    },
    {
      name: language === 'bn' ? 'সাইজের সমতা' : 'Size',
      score: latestCriteria.sizeConsistency,
      max: 15
    },
    {
      name: language === 'bn' ? 'লেখার গতি' : 'Speed',
      score: latestCriteria.speed,
      max: 15
    },
    {
      name: language === 'bn' ? 'সামগ্রিক সৌন্দর্য' : 'Presentation',
      score: latestCriteria.presentation,
      max: 15
    }
  ];

  // Radar chart comparing Initial vs Latest
  const initialCriteria = evaluatedList[0].criteriaScores || latestCriteria;
  const radarData = [
    {
      subject: language === 'bn' ? 'অক্ষরের গঠন' : 'Formation',
      Initial: (initialCriteria.letterFormation / 20) * 100,
      Current: (latestCriteria.letterFormation / 20) * 100
    },
    {
      subject: language === 'bn' ? 'মাত্রা ও লাইন' : 'Alignment',
      Initial: (initialCriteria.alignment / 20) * 100,
      Current: (latestCriteria.alignment / 20) * 100
    },
    {
      subject: language === 'bn' ? 'স্পেসিং' : 'Spacing',
      Initial: (initialCriteria.spacing / 15) * 100,
      Current: (latestCriteria.spacing / 15) * 100
    },
    {
      subject: language === 'bn' ? 'সাইজ' : 'Size',
      Initial: (initialCriteria.sizeConsistency / 15) * 100,
      Current: (latestCriteria.sizeConsistency / 15) * 100
    },
    {
      subject: language === 'bn' ? 'স্পিড' : 'Speed',
      Initial: (initialCriteria.speed / 15) * 100,
      Current: (latestCriteria.speed / 15) * 100
    },
    {
      subject: language === 'bn' ? 'প্রেজেন্টেশন' : 'Presentation',
      Initial: (initialCriteria.presentation / 15) * 100,
      Current: (latestCriteria.presentation / 15) * 100
    }
  ];

  return (
    <div className="space-y-6">
      
      {/* Top Stat Summary Pills */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        <div className="bg-emerald-950 text-white p-5 rounded-3xl border border-emerald-800 shadow-lg flex items-center justify-between">
          <div>
            <span className="text-[11px] text-emerald-300 font-bold block uppercase tracking-wider">
              {language === 'bn' ? 'প্রাথমিক স্কোর' : 'Initial Score'}
            </span>
            <span className="text-2xl font-black text-white mt-1 block">
              {initialScore} <span className="text-xs text-emerald-400 font-normal">/ 100</span>
            </span>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-emerald-800 flex items-center justify-center text-emerald-300">
            <Award className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-teal-950 text-white p-5 rounded-3xl border border-teal-800 shadow-lg flex items-center justify-between">
          <div>
            <span className="text-[11px] text-teal-300 font-bold block uppercase tracking-wider">
              {language === 'bn' ? 'বর্তমান অ্যাসেসমেন্ট স্কোর' : 'Current Score'}
            </span>
            <span className="text-2xl font-black text-teal-200 mt-1 block">
              {latestScore} <span className="text-xs text-teal-400 font-normal">/ 100</span>
            </span>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-teal-800 flex items-center justify-center text-teal-300">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-amber-950 text-white p-5 rounded-3xl border border-amber-800 shadow-lg flex items-center justify-between">
          <div>
            <span className="text-[11px] text-amber-300 font-bold block uppercase tracking-wider">
              {language === 'bn' ? 'উন্নতির হার (% Improv)' : 'Improvement %'}
            </span>
            <span className="text-2xl font-black text-amber-300 mt-1 block">
              +{improvementPercent}%
            </span>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-amber-800 flex items-center justify-center text-amber-300">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>

      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Line Chart: Weekly Progress */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl shadow-md space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">
                📈 {language === 'bn' ? 'সাপ্তাহিক স্কোর গ্রাফ' : 'Weekly Progress Trend'}
              </h4>
              <p className="text-xs text-slate-500">
                {language === 'bn' ? 'প্রতি সপ্তাহের মানোন্নয়ন রেখা' : 'Score progress over assignments'}
              </p>
            </div>
            <span className="text-[11px] font-bold bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full">
              Line Chart
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
                <XAxis dataKey="week" stroke="#9CA3AF" fontSize={11} />
                <YAxis domain={[0, 100]} stroke="#9CA3AF" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0F172A',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#FFF',
                    fontSize: '12px'
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="#10B981"
                  strokeWidth={3}
                  dot={{ r: 6, fill: '#10B981', strokeWidth: 2, stroke: '#FFF' }}
                  name={language === 'bn' ? 'প্রাপ্ত নম্বর' : 'Obtained Score'}
                />
                <Line
                  type="monotone"
                  dataKey="target"
                  stroke="#9CA3AF"
                  strokeDasharray="5 5"
                  strokeWidth={1.5}
                  name={language === 'bn' ? 'টার্গেট স্কোর' : 'Target (95)'}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bar Chart: Criteria Breakdown */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl shadow-md space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">
                📊 {language === 'bn' ? '৬টি ক্যাটাগরির বিস্তারিত স্কোর' : '6 Criteria Breakdown'}
              </h4>
              <p className="text-xs text-slate-500">
                {language === 'bn' ? 'অক্ষর, মাত্রা, স্পেস ও স্পিডের তুলনা' : 'Evaluation parameter scores'}
              </p>
            </div>
            <span className="text-[11px] font-bold bg-teal-100 text-teal-800 px-2.5 py-1 rounded-full">
              Bar Chart
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={criteriaData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
                <XAxis dataKey="name" stroke="#9CA3AF" fontSize={10} />
                <YAxis stroke="#9CA3AF" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0F172A',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#FFF',
                    fontSize: '12px'
                  }}
                />
                <Bar
                  dataKey="score"
                  fill="#14B8A6"
                  radius={[8, 8, 0, 0]}
                  name={language === 'bn' ? 'প্রাপ্ত মার্কস' : 'Marks'}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Radar Chart Section */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl shadow-md space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">
              🎯 {language === 'bn' ? 'দক্ষতা বৃদ্ধি রাডার চার্ট (Initial vs Current)' : 'Skill Proficiency Radar'}
            </h4>
            <p className="text-xs text-slate-500">
              {language === 'bn' ? 'শুরুর দিনের তুলনায় প্রতিটি বিষয়ের দক্ষতা উন্নয়ন' : 'Comparison of baseline vs current writing skills'}
            </p>
          </div>
          <span className="text-[11px] font-bold bg-amber-100 text-amber-800 px-2.5 py-1 rounded-full">
            Radar Skill Map
          </span>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
              <PolarGrid stroke="#374151" opacity={0.3} />
              <PolarAngleAxis dataKey="subject" stroke="#9CA3AF" fontSize={11} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#9CA3AF" fontSize={10} />
              <Radar
                name={language === 'bn' ? 'শুরুর দিনের লেভেল' : 'Baseline'}
                dataKey="Initial"
                stroke="#EF4444"
                fill="#EF4444"
                fillOpacity={0.25}
              />
              <Radar
                name={language === 'bn' ? 'বর্তমান লেভেল' : 'Current Proficiency'}
                dataKey="Current"
                stroke="#10B981"
                fill="#10B981"
                fillOpacity={0.5}
              />
              <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
};
