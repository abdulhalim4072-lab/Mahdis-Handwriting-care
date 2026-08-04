import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Language,
  UserRole,
  StudentProfile,
  Course,
  HandwritingAssessment,
  PaymentRecord,
  CertificateData,
  Batch,
  AcademicCalendarEvent,
  ExamRecord,
  CourseId,
  AssessmentCriteria
} from '../types';
import {
  INITIAL_COURSES,
  INITIAL_STUDENTS,
  INITIAL_ASSESSMENTS,
  INITIAL_PAYMENTS,
  INITIAL_CERTIFICATES,
  INITIAL_BATCHES,
  INITIAL_CALENDAR_EVENTS,
  INITIAL_EXAMS
} from '../data/mockData';

export interface ToastNotification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning';
  time: string;
}

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
  toggleTheme: () => void;

  role: UserRole;
  setRole: (role: UserRole) => void;

  activeStudentId: string;
  setActiveStudentId: (id: string) => void;
  activeStudent: StudentProfile | undefined;

  courses: Course[];
  students: StudentProfile[];
  assessments: HandwritingAssessment[];
  payments: PaymentRecord[];
  certificates: CertificateData[];
  batches: Batch[];
  events: AcademicCalendarEvent[];
  exams: ExamRecord[];
  notifications: ToastNotification[];

  // Action methods
  registerStudent: (studentData: Omit<StudentProfile, 'id' | 'registrationDate' | 'status'>) => StudentProfile;
  enrollCourse: (studentId: string, courseId: CourseId, paymentMethod: PaymentRecord['method'], amount: number) => { payment: PaymentRecord; assessment?: HandwritingAssessment };
  submitAssessment: (assessmentData: Omit<HandwritingAssessment, 'id' | 'submittedDate' | 'status'>) => void;
  evaluateAssessment: (assessmentId: string, scores: AssessmentCriteria, teacherRemarks: string, teacherName: string) => void;
  verifyPayment: (paymentId: string, isApproved: boolean) => void;
  generateCertificate: (studentId: string, courseId: CourseId, grade: CertificateData['grade']) => CertificateData;
  addNotification: (title: string, message: string, type?: ToastNotification['type']) => void;
  sendNotificationAlert: (channel: 'SMS' | 'Email' | 'WhatsApp', recipientMobile: string, eventName: string, messageText: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('bn');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [role, setRole] = useState<UserRole>('public');
  const [activeStudentId, setActiveStudentId] = useState<string>('STD-1001');

  const [courses, setCourses] = useState<Course[]>(INITIAL_COURSES);
  const [students, setStudents] = useState<StudentProfile[]>(INITIAL_STUDENTS);
  const [assessments, setAssessments] = useState<HandwritingAssessment[]>(INITIAL_ASSESSMENTS);
  const [payments, setPayments] = useState<PaymentRecord[]>(INITIAL_PAYMENTS);
  const [certificates, setCertificates] = useState<CertificateData[]>(INITIAL_CERTIFICATES);
  const [batches, setBatches] = useState<Batch[]>(INITIAL_BATCHES);
  const [events, setEvents] = useState<AcademicCalendarEvent[]>(INITIAL_CALENDAR_EVENTS);
  const [exams, setExams] = useState<ExamRecord[]>(INITIAL_EXAMS);

  const [notifications, setNotifications] = useState<ToastNotification[]>([
    {
      id: '1',
      title: 'স্বাগতম মাহদী হ্যান্ডরাইটিং একাডেমিতে',
      message: 'মাহদী হ্যান্ডরাইটিং একাডেমির ডিজিটাল ইআরপি পোর্টালে আপনাকে স্বাগতম।',
      type: 'info',
      time: 'Just now'
    }
  ]);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleLanguage = () => {
    setLanguage(prev => (prev === 'bn' ? 'en' : 'bn'));
  };

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const activeStudent = students.find(s => s.id === activeStudentId);

  const addNotification = (title: string, message: string, type: ToastNotification['type'] = 'info') => {
    const newNotif: ToastNotification = {
      id: Date.now().toString(),
      title,
      message,
      type,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const registerStudent = (studentData: Omit<StudentProfile, 'id' | 'registrationDate' | 'status'>): StudentProfile => {
    const newId = `STD-${1000 + students.length + 1}`;
    const newStudent: StudentProfile = {
      ...studentData,
      id: newId,
      registrationDate: new Date().toISOString().split('T')[0],
      status: 'active'
    };
    setStudents(prev => [newStudent, ...prev]);
    setActiveStudentId(newId);
    setRole('student');
    addNotification('নিবন্ধন সফল হয়েছে', `শিক্ষার্থী ${newStudent.studentName} সফলভাবে নিবন্ধিত হয়েছেন।`, 'success');
    return newStudent;
  };

  const enrollCourse = (
    studentId: string,
    courseId: CourseId,
    paymentMethod: PaymentRecord['method'],
    amount: number
  ) => {
    const courseObj = courses.find(c => c.id === courseId);
    const studentObj = students.find(s => s.id === studentId);
    const courseName = courseObj ? courseObj.titleBn : 'Course';
    const txId = `${paymentMethod.toUpperCase()}-${Math.floor(100000 + Math.random() * 900000)}`;

    const newPayment: PaymentRecord = {
      id: `PAY-${Date.now().toString().slice(-4)}`,
      transactionId: txId,
      studentId,
      studentName: studentObj ? studentObj.studentName : 'Student',
      mobile: studentObj ? studentObj.mobile : '01700000000',
      courseId,
      courseName,
      amount,
      method: paymentMethod,
      status: 'verified',
      date: new Date().toLocaleString()
    };

    setPayments(prev => [newPayment, ...prev]);

    // Update student's enrolled courses list
    setStudents(prev =>
      prev.map(s => {
        if (s.id === studentId && !s.enrolledCourses.includes(courseId)) {
          return { ...s, enrolledCourses: [...s.enrolledCourses, courseId] };
        }
        return s;
      })
    );

    addNotification('পেমেন্ট ও এনরোলমেন্ট সফল', `৳${amount} পেমেন্ট গ্রহণ করা হয়েছে (${paymentMethod})। কোর্স এক্সেস অ্যাক্টিভ করা হয়েছে।`, 'success');

    return { payment: newPayment };
  };

  const submitAssessment = (assessmentData: Omit<HandwritingAssessment, 'id' | 'submittedDate' | 'status'>) => {
    const newId = `ASM-${Date.now().toString().slice(-4)}`;
    const newAssessment: HandwritingAssessment = {
      ...assessmentData,
      id: newId,
      submittedDate: new Date().toISOString().split('T')[0],
      status: 'pending'
    };
    setAssessments(prev => [newAssessment, ...prev]);
    addNotification('অ্যাসেসমেন্ট আপলোড সফল', `হস্তলিপি নমুনা জমা দেওয়া হয়েছে। শিক্ষক অতি দ্রুত পর্যালোচনা করে মার্কস প্রদান করবেন।`, 'success');
  };

  const evaluateAssessment = (
    assessmentId: string,
    scores: AssessmentCriteria,
    teacherRemarks: string,
    teacherName: string
  ) => {
    const total =
      scores.letterFormation +
      scores.alignment +
      scores.spacing +
      scores.sizeConsistency +
      scores.speed +
      scores.presentation;

    setAssessments(prev =>
      prev.map(a => {
        if (a.id === assessmentId) {
          return {
            ...a,
            status: 'evaluated',
            criteriaScores: scores,
            totalScore: total,
            teacherRemarks,
            teacherName,
            evaluatedDate: new Date().toISOString().split('T')[0]
          };
        }
        return a;
      })
    );
    addNotification('মূল্যায়ন সম্পন্ন', `নমুনা আইডি ${assessmentId} মূল্যায়ন করা হয়েছে (স্কোর: ${total}/১০০)।`, 'success');
  };

  const verifyPayment = (paymentId: string, isApproved: boolean) => {
    setPayments(prev =>
      prev.map(p => {
        if (p.id === paymentId) {
          return { ...p, status: isApproved ? 'verified' : 'rejected' };
        }
        return p;
      })
    );
    addNotification(
      isApproved ? 'পেমেন্ট অনুমোদিত' : 'পেমেন্ট প্রত্যাখ্যাত',
      `পেমেন্ট আইডি ${paymentId} স্থিতি আপডেট করা হয়েছে।`,
      isApproved ? 'success' : 'warning'
    );
  };

  const generateCertificate = (studentId: string, courseId: CourseId, grade: CertificateData['grade']) => {
    const student = students.find(s => s.id === studentId);
    const course = courses.find(c => c.id === courseId);
    const certNum = `MHA-2026-${Math.floor(8000 + Math.random() * 1000)}`;

    const newCert: CertificateData = {
      id: `CERT-${Date.now().toString().slice(-4)}`,
      certificateNumber: certNum,
      studentId,
      studentName: student ? student.studentName : 'Student Name',
      fatherName: student ? student.fatherName : 'Father Name',
      courseId,
      courseNameEn: course ? course.titleEn : 'Handwriting Course',
      courseNameBn: course ? course.titleBn : 'হ্যান্ডরাইটিং কোর্স',
      grade,
      issueDate: new Date().toISOString().split('T')[0],
      instructorName: course ? course.teacherName : 'Md. Kamrul Hasan',
      directorName: 'Prof. S. M. Jalal Uddin',
      qrCodeValue: `https://bhams.ac.bd/verify/${certNum}`
    };

    setCertificates(prev => [newCert, ...prev]);
    addNotification('সনদপত্র ইস্যু সম্পন্ন', `ডিজিটাল সনদপত্র #${certNum} জেনারেট করা হয়েছে।`, 'success');
    return newCert;
  };

  const sendNotificationAlert = (
    channel: 'SMS' | 'Email' | 'WhatsApp',
    recipientMobile: string,
    eventName: string,
    messageText: string
  ) => {
    addNotification(
      `${channel} নোটিফিকেশন প্রেরিত`,
      `গন্তব্য: ${recipientMobile} | ইভেন্ট: ${eventName} | বার্তা: "${messageText}"`,
      'info'
    );
  };

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        theme,
        setTheme,
        toggleTheme,
        role,
        setRole,
        activeStudentId,
        setActiveStudentId,
        activeStudent,
        courses,
        students,
        assessments,
        payments,
        certificates,
        batches,
        events,
        exams,
        notifications,
        registerStudent,
        enrollCourse,
        submitAssessment,
        evaluateAssessment,
        verifyPayment,
        generateCertificate,
        addNotification,
        sendNotificationAlert
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
