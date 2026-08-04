export type Language = 'en' | 'bn';

export type UserRole = 'public' | 'student' | 'teacher' | 'admin';

export type CourseId = 'bangla-hw' | 'english-hw' | 'arabic-hw' | 'urdu-hw' | 'master-hw';

export interface Course {
  id: CourseId;
  titleEn: string;
  titleBn: string;
  category: 'Bangla' | 'English' | 'Arabic' | 'Urdu' | 'Master';
  fee: number;
  durationWeeks: number;
  totalClasses: number;
  teacherName: string;
  teacherTitle: string;
  rating: number;
  enrolledStudents: number;
  benefitsEn: string[];
  benefitsBn: string[];
  demoVideoUrl: string;
  image: string;
  badgeBn?: string;
  badgeEn?: string;
}

export interface StudentProfile {
  id: string;
  studentName: string;
  fatherName: string;
  motherName: string;
  mobile: string;
  email: string;
  address: string;
  district: string;
  schoolOrMadrasah: string;
  className: string;
  profilePhoto: string;
  enrolledCourses: CourseId[];
  activeBatchId: string;
  registrationDate: string;
  status: 'active' | 'completed' | 'pending';
}

export interface AssessmentCriteria {
  letterFormation: number; // Max 20
  alignment: number;       // Max 20
  spacing: number;         // Max 15
  sizeConsistency: number; // Max 15
  speed: number;           // Max 15
  presentation: number;    // Max 15
}

export interface HandwritingAssessment {
  id: string;
  studentId: string;
  studentName: string;
  courseId: CourseId;
  courseName: string;
  batchName: string;
  weekNumber: number;
  title: string;
  submittedDate: string;
  sampleImageUrl: string;
  beforeSampleUrl?: string; // For baseline comparison
  status: 'evaluated' | 'pending';
  criteriaScores?: AssessmentCriteria;
  totalScore?: number; // Max 100
  teacherRemarks?: string;
  teacherName?: string;
  evaluatedDate?: string;
}

export interface PaymentRecord {
  id: string;
  transactionId: string;
  studentId: string;
  studentName: string;
  mobile: string;
  courseId: CourseId;
  courseName: string;
  amount: number;
  method: 'bKash' | 'Nagad' | 'Rocket' | 'SSLCommerz';
  status: 'verified' | 'pending' | 'rejected';
  date: string;
  invoiceUrl?: string;
}

export interface CertificateData {
  id: string;
  certificateNumber: string;
  studentId: string;
  studentName: string;
  fatherName: string;
  courseId: CourseId;
  courseNameEn: string;
  courseNameBn: string;
  grade: 'A+' | 'A' | 'A-' | 'B';
  issueDate: string;
  instructorName: string;
  directorName: string;
  qrCodeValue: string;
}

export interface Batch {
  id: string;
  batchCode: string;
  batchNameEn: string;
  batchNameBn: string;
  courseId: CourseId;
  teacherName: string;
  startDate: string;
  endDate: string;
  schedule: string;
  totalStudents: number;
  status: 'running' | 'upcoming' | 'completed';
}

export interface AcademicCalendarEvent {
  id: string;
  titleEn: string;
  titleBn: string;
  date: string;
  time: string;
  type: 'class' | 'exam' | 'live_session' | 'holiday' | 'workshop';
  batchOrCourse?: string;
  locationOrLink?: string;
}

export interface ExamRecord {
  id: string;
  examTitleEn: string;
  examTitleBn: string;
  courseId: CourseId;
  batchId: string;
  examType: 'Assignment' | 'Practical Handwriting Test' | 'Final Assessment';
  date: string;
  totalMarks: number;
  results: {
    studentId: string;
    studentName: string;
    obtainedMarks: number;
    grade: string;
    position: number;
    remarks: string;
  }[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  district: string;
  textEn: string;
  textBn: string;
  avatar: string;
  rating: number;
  beforeImg?: string;
  afterImg?: string;
}

export interface BeforeAfterSample {
  id: string;
  titleEn: string;
  titleBn: string;
  studentName: string;
  className?: string;
  district?: string;
  courseName: string;
  beforeImg: string;
  afterImg: string;
  beforeScore?: number;
  afterScore?: number;
  improvementPercentage: number;
  weeksTaken: number;
  language?: 'bangla' | 'english' | 'arabic' | 'urdu';
}

export type EvaluationLevel = 'Green' | 'Blue' | 'Orange' | 'Red';

export interface AIHandwritingCriteria {
  letterFormation: number;   // 0-10 (অক্ষরের গঠন)
  letterSize: number;        // 0-10 (অক্ষরের মাত্রা ও আকার)
  spacing: number;           // 0-10 (শব্দ ও বর্ণের ব্যবধান)
  baselineAlignment: number; // 0-10 (সোজারেখা ও মাত্রা)
  slant: number;             // 0-10 (অক্ষরের হেলানো ভাব)
  lineConsistency: number;   // 0-10 (লাইনের ধারাবাহিকতা)
  wordSpacing: number;       // 0-10 (শব্দ ফাঁক)
  overallNeatness: number;   // 0-10 (সার্বিক পরিচ্ছন্নতা)
}

export interface AIHandwritingReport {
  overallScore: number;       // 0-100
  overallGrade: 'A+' | 'A' | 'B' | 'C' | 'D';
  level: EvaluationLevel;     // 'Green' | 'Blue' | 'Orange' | 'Red'
  levelTitleBn: string;       // e.g. '🟢 চমৎকার / উত্তম'
  levelTitleEn: string;
  criteria: AIHandwritingCriteria;
  strengthsBn: string[];
  strengthsEn: string[];
  weaknessesBn: string[];
  weaknessesEn: string[];
  suggestionsBn: string[];
  suggestionsEn: string[];
  motivationalCommentBn: string;
  motivationalCommentEn: string;
}

export interface ClassStudentStat {
  className: string;      // e.g. 'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5'
  completedStudents: number;
  enrolledStudents: number;
  avgScore: number;
  satisfactionRate: number;
}
