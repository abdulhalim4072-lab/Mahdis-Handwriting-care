import {
  Course,
  StudentProfile,
  HandwritingAssessment,
  PaymentRecord,
  CertificateData,
  Batch,
  AcademicCalendarEvent,
  ExamRecord,
  Testimonial,
  BeforeAfterSample
} from '../types';

// Helper to create visual SVG data URLs for handwriting samples
const createHandwritingSvg = (text: string, style: 'messy' | 'beautiful' | 'arabic' | 'cursive') => {
  const isMessy = style === 'messy';
  const color = isMessy ? '#374151' : '#065F46';
  const fontFamily = style === 'arabic' ? 'serif' : style === 'cursive' ? 'cursive' : 'sans-serif';
  const letterSpacing = isMessy ? '1px' : '4px';
  const transform = isMessy ? 'rotate(-2deg)' : 'rotate(0deg)';

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="240" viewBox="0 0 600 240">
    <rect width="100%" height="100%" fill="#FAF8F5"/>
    <!-- Grid rules -->
    <line x1="0" y1="60" x2="600" y2="60" stroke="#E5E7EB" stroke-dasharray="4 4" stroke-width="1.5"/>
    <line x1="0" y1="120" x2="600" y2="120" stroke="#9CA3AF" stroke-width="1.5"/>
    <line x1="0" y1="180" x2="600" y2="180" stroke="#E5E7EB" stroke-dasharray="4 4" stroke-width="1.5"/>
    
    <!-- Handwriting text -->
    <g transform="${transform}">
      <text x="40" y="115" font-family="${fontFamily}" font-size="${isMessy ? '26' : '32'}" font-weight="${isMessy ? '400' : '600'}" fill="${color}" letter-spacing="${letterSpacing}">
        ${text}
      </text>
    </g>
    
    <!-- Matra baseline or guideline -->
    <path d="M 30,70 Q 300,68 570,70" stroke="${isMessy ? '#EF4444' : '#10B981'}" stroke-width="1" fill="none" opacity="0.4"/>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

export const INITIAL_COURSES: Course[] = [
  {
    id: 'bangla-hw',
    titleEn: 'Bangla Beautiful Handwriting Course',
    titleBn: 'বাংলা সুন্দর হস্তলিপি কোর্স',
    category: 'Bangla',
    fee: 1500,
    durationWeeks: 6,
    totalClasses: 18,
    teacherName: 'Md. Kamrul Hasan',
    teacherTitle: 'Chief Handwriting Specialist & Calligrapher',
    rating: 4.9,
    enrolledStudents: 4850,
    benefitsEn: [
      'Master correct Bangla Matra (মাত্রা) and letter shapes',
      'Fix letter spacing, slant, and line alignment',
      'Double exam writing speed with high legibility',
      'Free practice workbook PDF download'
    ],
    benefitsBn: [
      'সঠিক বাংলা মাত্রা ও অক্ষরের গঠন শিখুন',
      'অক্ষরের দূরত্ব ও লাইন সোজা রাখার কৌশল',
      'পরীক্ষায় দ্রুত ও সুন্দর লেখার বিশেষ টেকনিক',
      'ফ্রি প্র্যাকটিস ওয়ার্কবুক পিডিএফ'
    ],
    demoVideoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600&auto=format&fit=crop&q=80',
    badgeBn: 'জনপ্রিয় কোর্স',
    badgeEn: 'Most Popular'
  },
  {
    id: 'english-hw',
    titleEn: 'English Cursive & Print Handwriting',
    titleBn: 'ইংরেজি কার্সিভ ও প্রিন্ট হস্তলিপি',
    category: 'English',
    fee: 1500,
    durationWeeks: 6,
    totalClasses: 18,
    teacherName: 'Fatima Anjum',
    teacherTitle: 'English Penmanship Expert',
    rating: 4.8,
    enrolledStudents: 3920,
    benefitsEn: [
      'Learn standard American/British cursive penmanship',
      'Develop uniform slant angle and letter connections',
      'Perfect line rhythm for school & competitive exams',
      'Personalized video correction by teachers'
    ],
    benefitsBn: [
      'আন্তর্জাতিক মানের কার্সিভ ও প্রিন্ট হ্যান্ডরাইটিং',
      'অক্ষরের কোণ ও সংযোগের নিখুঁত নিয়ম',
      'স্কুল ও ক্যাডেট কলেজের পরীক্ষার জন্য উপযোগী',
      'শিক্ষক কর্তৃক পার্সোনাল ভিডিও ফিডব্যাক'
    ],
    demoVideoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?w=600&auto=format&fit=crop&q=80',
    badgeBn: 'পরীক্ষার্থীদের পছন্দ',
    badgeEn: 'Best Choice'
  },
  {
    id: 'arabic-hw',
    titleEn: 'Arabic Naskh & Handwriting Mastery',
    titleBn: 'আরবি সুন্দর হস্তলিপি ও নাসখ ক্যালিগ্রাফি',
    category: 'Arabic',
    fee: 1800,
    durationWeeks: 8,
    totalClasses: 24,
    teacherName: 'Mawlana Hafiz Al-Amin',
    teacherTitle: 'Arabic Calligraphy Master',
    rating: 4.95,
    enrolledStudents: 2150,
    benefitsEn: [
      'Learn standard Quranic Naskh script and dot placement',
      'Proper Harakat (Harakat/Jazm) presentation',
      'Madrasah curriculum handwriting optimization',
      'Certificate issued upon Quranic verse handwriting completion'
    ],
    benefitsBn: [
      'কুরআনের সুন্দর নাসখ স্ক্রিপ্ট ও জের-জবর দেয়া শিখুন',
      'মাদরাসা পরীক্ষার বিশেষ হ্যান্ডরাইটিং টেকনিক',
      'সুন্দর পয়েন্ট ও অক্ষর মেলানোর পদ্ধতি',
      'কোর্স শেষে সনদপত্র ও গিফট প্যাক'
    ],
    demoVideoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    image: 'https://images.unsplash.com/photo-1584281722510-a23d5d7100b1?w=600&auto=format&fit=crop&q=80',
    badgeBn: 'মাদরাসা ও সাধারণ শিক্ষার্থী',
    badgeEn: 'Special Script'
  },
  {
    id: 'urdu-hw',
    titleEn: 'Urdu Nastaliq Handwriting Course',
    titleBn: 'উর্দু নাস্তালিক হস্তলিপি কোর্স',
    category: 'Urdu',
    fee: 1600,
    durationWeeks: 6,
    totalClasses: 18,
    teacherName: 'Mawlana Saifuddin',
    teacherTitle: 'Senior Urdu Calligrapher',
    rating: 4.75,
    enrolledStudents: 1100,
    benefitsEn: [
      'Master elegant Nastaliq baseline and character curves',
      'Clear dot placement (Nukta) & stroke weight control',
      'Quick exam answer sheet formatting'
    ],
    benefitsBn: [
      'মনোমুগ্ধকর নাস্তালিক স্ক্রিপ্ট ও লাইন সেটিং',
      'নুকতা ও স্ট্রোকের সঠিক ভারসাম্য',
      'মাদরাসা ও উচ্চতর উর্দু পরীক্ষার লেখা সুবিন্যস্তকরণ'
    ],
    demoVideoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'master-hw',
    titleEn: 'Premium Master Handwriting & Speed Course (All-In-One)',
    titleBn: 'প্রিমিয়াম মাস্টার হ্যান্ডরাইটিং ও স্পিড আপ কোর্স',
    category: 'Master',
    fee: 3000,
    durationWeeks: 12,
    totalClasses: 36,
    teacherName: 'Md. Kamrul Hasan & Expert Panel',
    teacherTitle: 'Founder & Academy Board',
    rating: 5.0,
    enrolledStudents: 5400,
    benefitsEn: [
      'Includes Bangla + English + Arabic Complete Modules',
      'Advanced Speed-up techniques (Write 30+ WPM clearly)',
      '1-on-1 Weekly Live Assessment & Direct Correction',
      'Premium Hardcopy Printed Practice Books delivered to Home (Free Shipping in BD)',
      'Lifetime Access to VIP Student Community'
    ],
    benefitsBn: [
      'বাংলা + ইংরেজি + আরবি সম্পূর্ণ অল-ইন-ওয়ান কোর্স',
      'রাইটিং স্পিড দ্বিগুণ করার বৈজ্ঞানিক পদ্ধতি',
      'সরাসরি ১-অন-১ লাইভ অ্যাসেসমেন্ট ও শিক্ষক ফিডব্যাক',
      'প্রিন্ট করা প্রিমিয়াম প্র্যাকটিস খাতা হোম ডেলিভারি (ফ্রি শিপিং)',
      'লাইফটাইম সাপোর্ট ও ভিআইপি স্টুডেন্ট গ্রুপ'
    ],
    demoVideoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&auto=format&fit=crop&q=80',
    badgeBn: 'সর্বোত্তম প্যাক',
    badgeEn: 'Best Value'
  }
];

export const INITIAL_STUDENTS: StudentProfile[] = [
  {
    id: 'STD-1001',
    studentName: 'Tanvir Hossain',
    fatherName: 'Anwar Hossain',
    motherName: 'Laila Begum',
    mobile: '01712345678',
    email: 'tanvir.hossain@gmail.com',
    address: 'House 14, Road 5, Mirpur-10, Dhaka',
    district: 'Dhaka',
    schoolOrMadrasah: 'Dhaka Residential Model College',
    className: 'Class 9',
    profilePhoto: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=200&auto=format&fit=crop&q=80',
    enrolledCourses: ['bangla-hw', 'master-hw'],
    activeBatchId: 'BATCH-BN-2026-A',
    registrationDate: '2026-01-15',
    status: 'active'
  },
  {
    id: 'STD-1002',
    studentName: 'Sadia Afrin Nusrat',
    fatherName: 'Mahbubur Rahman',
    motherName: 'Rokeya Sultana',
    mobile: '01898765432',
    email: 'sadia.afrin@yahoo.com',
    address: 'Agrabad C/A, Chattogram',
    district: 'Chattogram',
    schoolOrMadrasah: 'Chattogram Government Girls High School',
    className: 'Class 8',
    profilePhoto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
    enrolledCourses: ['english-hw'],
    activeBatchId: 'BATCH-EN-2026-B',
    registrationDate: '2026-02-01',
    status: 'active'
  },
  {
    id: 'STD-1003',
    studentName: 'Hafiz Abdullah Al Mamun',
    fatherName: 'Maulana Abdul Aziz',
    motherName: 'Mariam Khatun',
    mobile: '01911223344',
    email: 'mamun.hafiz@gmail.com',
    address: 'Zindabazar, Sylhet',
    district: 'Sylhet',
    schoolOrMadrasah: 'Jamia Islamia Darul Uloom Sylhet',
    className: 'Alim 1st Year',
    profilePhoto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80',
    enrolledCourses: ['arabic-hw'],
    activeBatchId: 'BATCH-AR-2026-A',
    registrationDate: '2026-01-20',
    status: 'completed'
  },
  {
    id: 'STD-1004',
    studentName: 'Naimur Rahman Ridoy',
    fatherName: 'Abul Kalam Azad',
    motherName: 'Shahnaz Begum',
    mobile: '01555667788',
    email: 'naimur.ridoy@gmail.com',
    address: 'Chawkbazar, Rajshahi',
    district: 'Rajshahi',
    schoolOrMadrasah: 'Rajshahi Collegiate School',
    className: 'Class 10 (SSC candidate)',
    profilePhoto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80',
    enrolledCourses: ['master-hw'],
    activeBatchId: 'BATCH-MS-2026-A',
    registrationDate: '2026-02-10',
    status: 'active'
  }
];

export const INITIAL_ASSESSMENTS: HandwritingAssessment[] = [
  {
    id: 'ASM-101',
    studentId: 'STD-1001',
    studentName: 'Tanvir Hossain',
    courseId: 'bangla-hw',
    courseName: 'Bangla Beautiful Handwriting Course',
    batchName: 'Bangla Batch B-24',
    weekNumber: 1,
    title: 'Week 1: Bangla Vowels & Matra Baseline (স্বরবর্ণ ও মাত্রা)',
    submittedDate: '2026-01-22',
    beforeSampleUrl: createHandwritingSvg('আমার সোনার বাংলা আমি তোমায় ভালোবাসি', 'messy'),
    sampleImageUrl: createHandwritingSvg('আমার সোনার বাংলা আমি তোমায় ভালোবাসি', 'messy'),
    status: 'evaluated',
    criteriaScores: {
      letterFormation: 11,
      alignment: 10,
      spacing: 8,
      sizeConsistency: 8,
      speed: 7,
      presentation: 8
    },
    totalScore: 52,
    teacherRemarks: 'মাত্রাগুলো আঁকাবাঁকা হচ্ছে। অ, আ বর্ণদ্বয়ের নিচের বাঁক সোজা রাখতে হবে। নিয়মিত মাত্রা গ্রিডে প্র্যাকটিস করুন।',
    teacherName: 'Md. Kamrul Hasan',
    evaluatedDate: '2026-01-23'
  },
  {
    id: 'ASM-102',
    studentId: 'STD-1001',
    studentName: 'Tanvir Hossain',
    courseId: 'bangla-hw',
    courseName: 'Bangla Beautiful Handwriting Course',
    batchName: 'Bangla Batch B-24',
    weekNumber: 4,
    title: 'Week 4: Bangla Sentence & Exam Sheet Speed Test',
    submittedDate: '2026-02-14',
    beforeSampleUrl: createHandwritingSvg('আমার সোনার বাংলা আমি তোমায় ভালোবাসি', 'messy'),
    sampleImageUrl: createHandwritingSvg('আমাদের বাংলাদেশ রূপসী বাংলা, নদীমাতৃক দেশ।', 'beautiful'),
    status: 'evaluated',
    criteriaScores: {
      letterFormation: 19,
      alignment: 18,
      spacing: 14,
      sizeConsistency: 14,
      speed: 13,
      presentation: 14
    },
    totalScore: 92,
    teacherRemarks: 'অসাধারণ উন্নতি! মাত্রা একদম সোজা ও সমান্তরাল। অক্ষরের সাইজ ও দূরত্ব চমৎকার। পরীক্ষায় এই গতি বজায় রাখলে দুর্দান্ত নম্বর আসবে!',
    teacherName: 'Md. Kamrul Hasan',
    evaluatedDate: '2026-02-15'
  },
  {
    id: 'ASM-103',
    studentId: 'STD-1002',
    studentName: 'Sadia Afrin Nusrat',
    courseId: 'english-hw',
    courseName: 'English Cursive & Print Handwriting',
    batchName: 'English Batch C-12',
    weekNumber: 3,
    title: 'Week 3: Cursive Connections & Upper-case Slant',
    submittedDate: '2026-02-18',
    beforeSampleUrl: createHandwritingSvg('Quick brown fox jumps over the lazy dog', 'messy'),
    sampleImageUrl: createHandwritingSvg('Knowledge is Power and Practice Makes Perfect', 'cursive'),
    status: 'evaluated',
    criteriaScores: {
      letterFormation: 18,
      alignment: 17,
      spacing: 13,
      sizeConsistency: 13,
      speed: 12,
      presentation: 14
    },
    totalScore: 87,
    teacherRemarks: 'Great slant consistency! Focus slightly more on the loops of letter "g" and "y". Very neat presentation.',
    teacherName: 'Fatima Anjum',
    evaluatedDate: '2026-02-19'
  },
  {
    id: 'ASM-104',
    studentId: 'STD-1004',
    studentName: 'Naimur Rahman Ridoy',
    courseId: 'master-hw',
    courseName: 'Premium Master Handwriting Course',
    batchName: 'Master Batch M-01',
    weekNumber: 2,
    title: 'Week 2: Speed-up Practice & Dual Script Alignment',
    submittedDate: '2026-02-28',
    sampleImageUrl: createHandwritingSvg('শিক্ষা মনুষ্যত্বের বিকাশ ঘটায়। Education is key.', 'messy'),
    status: 'pending'
  }
];

export const INITIAL_PAYMENTS: PaymentRecord[] = [
  {
    id: 'PAY-8801',
    transactionId: 'BKASH-9X82A7',
    studentId: 'STD-1001',
    studentName: 'Tanvir Hossain',
    mobile: '01712345678',
    courseId: 'bangla-hw',
    courseName: 'Bangla Beautiful Handwriting Course',
    amount: 1500,
    method: 'bKash',
    status: 'verified',
    date: '2026-01-15 11:20 AM',
    invoiceUrl: '#'
  },
  {
    id: 'PAY-8802',
    transactionId: 'NAGAD-77B10C',
    studentId: 'STD-1002',
    studentName: 'Sadia Afrin Nusrat',
    mobile: '01898765432',
    courseId: 'english-hw',
    courseName: 'English Cursive & Print Handwriting',
    amount: 1500,
    method: 'Nagad',
    status: 'verified',
    date: '2026-02-01 04:15 PM',
    invoiceUrl: '#'
  },
  {
    id: 'PAY-8803',
    transactionId: 'ROCKET-44M902',
    studentId: 'STD-1003',
    studentName: 'Hafiz Abdullah Al Mamun',
    mobile: '01911223344',
    courseId: 'arabic-hw',
    courseName: 'Arabic Naskh & Handwriting Mastery',
    amount: 1800,
    method: 'Rocket',
    status: 'verified',
    date: '2026-01-20 02:40 PM',
    invoiceUrl: '#'
  },
  {
    id: 'PAY-8804',
    transactionId: 'SSL-20260210-99',
    studentId: 'STD-1004',
    studentName: 'Naimur Rahman Ridoy',
    mobile: '01555667788',
    courseId: 'master-hw',
    courseName: 'Premium Master Handwriting Course',
    amount: 3000,
    method: 'SSLCommerz',
    status: 'pending',
    date: '2026-02-10 08:05 PM'
  }
];

export const INITIAL_CERTIFICATES: CertificateData[] = [
  {
    id: 'CERT-2026-101',
    certificateNumber: 'MHA-2026-8801',
    studentId: 'STD-1001',
    studentName: 'Tanvir Hossain',
    fatherName: 'Anwar Hossain',
    courseId: 'bangla-hw',
    courseNameEn: 'Bangla Beautiful Handwriting Mastery Course',
    courseNameBn: 'বাংলা সুন্দর হস্তলিপি দক্ষতা কোর্স',
    grade: 'A+',
    issueDate: '2026-02-25',
    instructorName: 'Md. Kamrul Hasan',
    directorName: 'Mahdi Hasan (Founder)',
    qrCodeValue: 'https://mahdihandwriting.edu.bd/verify/MHA-2026-8801'
  },
  {
    id: 'CERT-2026-102',
    certificateNumber: 'MHA-2026-8802',
    studentId: 'STD-1003',
    studentName: 'Hafiz Abdullah Al Mamun',
    fatherName: 'Maulana Abdul Aziz',
    courseId: 'arabic-hw',
    courseNameEn: 'Arabic Naskh Calligraphy & Handwriting Mastery',
    courseNameBn: 'আরবি নাসখ ক্যালিগ্রাফি ও হস্তলিপি কোর্স',
    grade: 'A+',
    issueDate: '2026-02-20',
    instructorName: 'Mawlana Hafiz Al-Amin',
    directorName: 'Mahdi Hasan (Founder)',
    qrCodeValue: 'https://mahdihandwriting.edu.bd/verify/MHA-2026-8802'
  }
];

export const INITIAL_BATCHES: Batch[] = [
  {
    id: 'BATCH-BN-2026-A',
    batchCode: 'BN-B24',
    batchNameEn: 'Bangla Batch B-24',
    batchNameBn: 'বাংলা ব্যাচ বি-২৪',
    courseId: 'bangla-hw',
    teacherName: 'Md. Kamrul Hasan',
    startDate: '2026-02-01',
    endDate: '2026-03-15',
    schedule: 'Sun, Tue, Thu (07:00 PM - 08:00 PM)',
    totalStudents: 45,
    status: 'running'
  },
  {
    id: 'BATCH-EN-2026-B',
    batchCode: 'EN-C12',
    batchNameEn: 'English Cursive Batch C-12',
    batchNameBn: 'ইংরেজি কার্সিভ ব্যাচ সি-১২',
    courseId: 'english-hw',
    teacherName: 'Fatima Anjum',
    startDate: '2026-02-05',
    endDate: '2026-03-20',
    schedule: 'Mon, Wed, Sat (06:00 PM - 07:00 PM)',
    totalStudents: 38,
    status: 'running'
  },
  {
    id: 'BATCH-AR-2026-A',
    batchCode: 'AR-A08',
    batchNameEn: 'Arabic Naskh Batch A-08',
    batchNameBn: 'আরবি নাসখ ব্যাচ এ-০৮',
    courseId: 'arabic-hw',
    teacherName: 'Mawlana Hafiz Al-Amin',
    startDate: '2026-01-25',
    endDate: '2026-03-10',
    schedule: 'Everyday (08:30 PM - 09:30 PM)',
    totalStudents: 30,
    status: 'running'
  },
  {
    id: 'BATCH-MS-2026-A',
    batchCode: 'MS-M01',
    batchNameEn: 'Master VIP Batch M-01',
    batchNameBn: 'মাস্টার ভিআইপি ব্যাচ এম-০১',
    courseId: 'master-hw',
    teacherName: 'Md. Kamrul Hasan',
    startDate: '2026-02-15',
    endDate: '2026-05-15',
    schedule: 'Fri, Sat (08:00 PM - 09:30 PM)',
    totalStudents: 60,
    status: 'running'
  }
];

export const INITIAL_CALENDAR_EVENTS: AcademicCalendarEvent[] = [
  {
    id: 'EVT-1',
    titleEn: 'Bangla Matra & Vowel Live Class',
    titleBn: 'বাংলা মাত্রা ও স্বরবর্ণ লাইভ ক্লাস',
    date: '2026-08-02',
    time: '07:00 PM',
    type: 'class',
    batchOrCourse: 'Bangla Batch B-24',
    locationOrLink: 'Zoom Live Class Room 1'
  },
  {
    id: 'EVT-2',
    titleEn: 'English Cursive Connection Workshop',
    titleBn: 'ইংরেজি কার্সিভ কানেকশন ওয়ার্কশপ',
    date: '2026-08-03',
    time: '06:00 PM',
    type: 'workshop',
    batchOrCourse: 'English Batch C-12',
    locationOrLink: 'Google Meet Studio'
  },
  {
    id: 'EVT-3',
    titleEn: 'Mid-term Practical Handwriting Test',
    titleBn: 'মিড-টার্ম ব্যবহারিক হস্তলিপি পরীক্ষা',
    date: '2026-08-08',
    time: '08:00 PM',
    type: 'exam',
    batchOrCourse: 'All Active Batches'
  },
  {
    id: 'EVT-4',
    titleEn: 'National Day Holiday (No Class)',
    titleBn: 'জাতীয় দিবস সংক্রান্ত ছুটি',
    date: '2026-08-15',
    time: 'All Day',
    type: 'holiday'
  },
  {
    id: 'EVT-5',
    titleEn: 'Special Handwriting Speed Booster Webinar',
    titleBn: 'বিশেষ হ্যান্ডরাইটিং স্পিড বুস্টার ওয়েবিনার',
    date: '2026-08-20',
    time: '08:30 PM',
    type: 'live_session',
    locationOrLink: 'BHAMS Live Portal'
  }
];

export const INITIAL_EXAMS: ExamRecord[] = [
  {
    id: 'EXM-2026-01',
    examTitleEn: 'Bangla Mid-Term Assessment Test',
    examTitleBn: 'বাংলা মিড-টার্ম অ্যাসেসমেন্ট টেস্ট',
    courseId: 'bangla-hw',
    batchId: 'BATCH-BN-2026-A',
    examType: 'Practical Handwriting Test',
    date: '2026-02-10',
    totalMarks: 100,
    results: [
      { studentId: 'STD-1001', studentName: 'Tanvir Hossain', obtainedMarks: 92, grade: 'A+', position: 1, remarks: 'Excellent line straightness & speed!' },
      { studentId: 'STD-1004', studentName: 'Naimur Rahman Ridoy', obtainedMarks: 85, grade: 'A', position: 2, remarks: 'Good letter shapes, improve spacing.' }
    ]
  }
];

export const CLASS_STUDENT_STATS: ClassStudentStat[] = [
  { className: 'Class 1', completedStudents: 320, enrolledStudents: 350, avgScore: 92, satisfactionRate: 98 },
  { className: 'Class 2', completedStudents: 285, enrolledStudents: 310, avgScore: 94, satisfactionRate: 99 },
  { className: 'Class 3', completedStudents: 240, enrolledStudents: 265, avgScore: 91, satisfactionRate: 97 },
  { className: 'Class 4', completedStudents: 195, enrolledStudents: 215, avgScore: 89, satisfactionRate: 96 },
  { className: 'Class 5', completedStudents: 170, enrolledStudents: 190, avgScore: 93, satisfactionRate: 98 },
  { className: 'Class 6 - 8', completedStudents: 410, enrolledStudents: 445, avgScore: 90, satisfactionRate: 97 },
  { className: 'Class 9 - 10 / SSC', completedStudents: 520, enrolledStudents: 560, avgScore: 95, satisfactionRate: 99 },
  { className: 'Madrasah & Hifz', completedStudents: 380, enrolledStudents: 410, avgScore: 93, satisfactionRate: 98 }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'TEST-1',
    name: 'Sultana Parveen (Mother)',
    role: 'Parent of Class 8 Student',
    district: 'Dhaka',
    textEn: 'My son’s handwriting was so messy that teachers complained in answer sheets. After just 4 weeks at Mahdi Handwriting Academy, his writing became so neat that he got highest marks in school exams!',
    textBn: 'আমার ছেলের হাতের লেখা এত বাজে ছিল যে স্কুলে খাতায় নম্বর কেটে দিত। মাহদী হ্যান্ডরাইটিং একাডেমিতে ভর্তি করানোর ৪ সপ্তাহের মধ্যে তার লেখা সম্পূর্ণ বদলে গেছে। শিক্ষক এখন প্রশংসা করেন!',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    rating: 5,
    beforeImg: createHandwritingSvg('আমার সোনার বাংলা', 'messy'),
    afterImg: createHandwritingSvg('আমার সোনার বাংলা আমি তোমায় ভালোবাসি', 'beautiful')
  },
  {
    id: 'TEST-2',
    name: 'Mahfuzur Rahman',
    role: 'HSC Candidate & Cadet College Student',
    district: 'Chattogram',
    textEn: 'Writing speed and cursive neatness were critical for my HSC exam. The teachers corrected every single letter. The progress graph motivated me weekly!',
    textBn: 'এইচএসসি পরীক্ষার জন্য স্পিড এবং সুন্দর লেখা খুব জরুরি ছিল। মাহদী একাডেমির শিক্ষকরা প্রতি সপ্তাহে যে গাইড দিয়েছেন তাতে আমার লেখার স্পিড প্রায় দ্বিগুণ হয়েছে!',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80',
    rating: 5,
    beforeImg: createHandwritingSvg('Practice makes a man perfect', 'messy'),
    afterImg: createHandwritingSvg('Practice makes a man perfect', 'cursive')
  },
  {
    id: 'TEST-3',
    name: 'Mawlana Mahmudul Hasan',
    role: 'Madrasah Teacher',
    district: 'Sylhet',
    textEn: 'The Arabic Naskh module is top notch. They teach exact dot positioning and Quranic script presentation beautifully.',
    textBn: 'আরবি সুন্দর হস্তলিপি কোর্সের নাসখ স্টাইল শিক্ষা অসাধারণ। মাদরাসার ছাত্রদের জন্য মাহদী হ্যান্ডরাইটিং একাডেমি একটি বিশেষ নিয়ামত।',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    rating: 5
  }
];

export const BEFORE_AFTER_SAMPLES: BeforeAfterSample[] = [
  {
    id: 'BA-1',
    titleEn: 'Bangla Matra & Letter Alignment Transformation',
    titleBn: 'বাংলা মাত্রা ও অক্ষরের চমৎকার রূপান্তর (Class 1)',
    studentName: 'Ayman Sadik',
    className: 'Class 1',
    district: 'Dhaka',
    courseName: 'Bangla Beautiful Handwriting Course',
    beforeImg: createHandwritingSvg('আমাদের বাংলাদেশ রূপসী বাংলা, নদীমাতৃক দেশ।', 'messy'),
    afterImg: createHandwritingSvg('আমাদের বাংলাদেশ রূপসী বাংলা, নদীমাতৃক দেশ।', 'beautiful'),
    beforeScore: 32,
    afterScore: 94,
    improvementPercentage: 115,
    weeksTaken: 4,
    language: 'bangla'
  },
  {
    id: 'BA-2',
    titleEn: 'Bangla Cursive & Speed Booster (Class 2)',
    titleBn: 'বাংলা লেখা দ্রুত ও সোজা করার লাইভ সাফল্য (Class 2)',
    studentName: 'Nusrat Jahan',
    className: 'Class 2',
    district: 'Rajshahi',
    courseName: 'Bangla Beautiful Handwriting Course',
    beforeImg: createHandwritingSvg('পড়াশোনা ও নৈতিক শিক্ষা মানুষের জীবন গড়ার মূল ভিত্তি।', 'messy'),
    afterImg: createHandwritingSvg('পড়াশোনা ও নৈতিক শিক্ষা মানুষের জীবন গড়ার মূল ভিত্তি।', 'beautiful'),
    beforeScore: 38,
    afterScore: 92,
    improvementPercentage: 105,
    weeksTaken: 3,
    language: 'bangla'
  },
  {
    id: 'BA-3',
    titleEn: 'English Cursive Slant & Speed Optimization',
    titleBn: 'ইংরেজি কার্সিভ ও লেখার গতি বৃদ্ধির অসাধারণ রূপান্তর (Class 3)',
    studentName: 'Sadia Afrin Nusrat',
    className: 'Class 3',
    district: 'Chattogram',
    courseName: 'English Cursive Handwriting Course',
    beforeImg: createHandwritingSvg('The quick brown fox jumps over the lazy dog', 'messy'),
    afterImg: createHandwritingSvg('The quick brown fox jumps over the lazy dog', 'cursive'),
    beforeScore: 40,
    afterScore: 95,
    improvementPercentage: 98,
    weeksTaken: 5,
    language: 'english'
  },
  {
    id: 'BA-4',
    titleEn: 'English Print Penmanship Perfection (Class 4)',
    titleBn: 'ইংরেজি প্রিন্ট স্টাইল অক্ষরের সোজা এলাইনমেন্ট (Class 4)',
    studentName: 'Rohan Ahmed',
    className: 'Class 4',
    district: 'Sylhet',
    courseName: 'English Cursive & Print Course',
    beforeImg: createHandwritingSvg('Hard work is the key to success in every exam', 'messy'),
    afterImg: createHandwritingSvg('Hard work is the key to success in every exam', 'cursive'),
    beforeScore: 35,
    afterScore: 91,
    improvementPercentage: 110,
    weeksTaken: 4,
    language: 'english'
  },
  {
    id: 'BA-5',
    titleEn: 'Arabic Naskh Quranic Script Mastery (Class 5)',
    titleBn: 'আরবি নাসখ স্ক্রিপ্ট ও জের-জবর নিখুঁত উপস্থাপন (Class 5)',
    studentName: 'Hafiz Abdullah',
    className: 'Class 5',
    district: 'Mymensingh',
    courseName: 'Arabic Naskh & Handwriting Mastery',
    beforeImg: createHandwritingSvg('اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ', 'messy'),
    afterImg: createHandwritingSvg('اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ', 'arabic'),
    beforeScore: 42,
    afterScore: 96,
    improvementPercentage: 128,
    weeksTaken: 6,
    language: 'arabic'
  }
];

export const DISTRICT_DISTRIBUTION_DATA = [
  { name: 'Dhaka', students: 4850 },
  { name: 'Chattogram', students: 2310 },
  { name: 'Sylhet', students: 1420 },
  { name: 'Rajshahi', students: 1180 },
  { name: 'Khulna', students: 950 },
  { name: 'Barishal', students: 720 },
  { name: 'Mymensingh', students: 640 },
  { name: 'Rangpur', students: 580 }
];

export const WEEKLY_IMPROVEMENT_TREND = [
  { week: 'Week 1', score: 48, speedWpm: 12 },
  { week: 'Week 2', score: 62, speedWpm: 16 },
  { week: 'Week 3', score: 75, speedWpm: 21 },
  { week: 'Week 4', score: 86, speedWpm: 25 },
  { week: 'Week 5', score: 91, speedWpm: 28 },
  { week: 'Week 6', score: 95, speedWpm: 32 }
];

export const FAQS = [
  {
    qEn: 'Is this handwriting course held online or offline?',
    qBn: 'কোর্সটি কি অনলাইনে নাকি অফলাইনে অনুষ্ঠিত হয়?',
    aEn: 'All courses are conducted online via live video classes and recorded module tutorials. Practice worksheets are uploaded and hardcopies can also be delivered to your address anywhere in Bangladesh.',
    aBn: 'সম্পূর্ণ কোর্সটি অনলাইনে লাইভ ক্লাস এবং রিকোর্ডেড টিউটোরিয়ালের মাধ্যমে পরিচালিত হয়। প্র্যাকটিস শিট ডাউনলোড করা যায় এবং হার্ডকপি বই সারা বাংলাদেশে হোম ডেলিভারি দেয়া হয়।'
  },
  {
    qEn: 'How are handwriting assignments evaluated?',
    qBn: 'হাতের লেখার হোমওয়ার্ক বা অ্যাসাইনমেন্ট কীভাবে মূল্যায়ন করা হয়?',
    aEn: 'Students take a photo or PDF of their practice page and upload it to the Student Portal. Certified teachers grade it on 6 scientific parameters (Formation, Alignment, Spacing, Size, Speed, Presentation) and provide personalized feedback.',
    aBn: 'শিক্ষার্থীরা তাদের লেখা খাতার ছবি তুলে বা পিডিএফ করে স্টুডেন্ট পোর্টালে আপলোড করেন। অভিজ্ঞ প্রশিক্ষকগণ ৬টি বৈজ্ঞানিক প্যারামিটারে (অক্ষরের গঠন, মাত্রা, দূরত্ব, সাইজ, স্পিড ও সৌন্দর্য) খাতা মূল্যায়ন করে বিস্তারিত ফিডব্যাক দেন।'
  },
  {
    qEn: 'Can I pay via bKash or Nagad?',
    qBn: 'আমি কি বিকাশ বা নগদের মাধ্যমে পেমেন্ট করতে পারব?',
    aEn: 'Yes! We support bKash, Nagad, Rocket, and SSLCommerz debit/credit cards. Auto-verification unlocks course access immediately after payment.',
    aBn: 'হ্যাঁ! বিকাশ, নগদ, রকেট এবং কার্ডের মাধ্যমে পেমেন্ট করতে পারবেন। পেমেন্ট সম্পন্ন হওয়ার সাথে সাথেই কোর্সটি চালু হয়ে যায়।'
  },
  {
    qEn: 'Will I receive an official verified Certificate?',
    qBn: 'কোর্স শেষে কি অফিসিয়াল ভেরিফাইড সার্টিফিকেট পাব?',
    aEn: 'Yes, after achieving passing scores in all weekly assessments and final test, a QR-code verified official certificate is issued automatically for download & printing.',
    aBn: 'হ্যাঁ, কোর্স সমাপ্তির পর সফলভাবে পরীক্ষায় উত্তীর্ণ হলে কিউআর কোডসহ ভেরিফাইড ডিজিটাল ও প্রিন্টযোগ্য অফিসিয়াল সার্টিফিকেট প্রদান করা হয়।'
  }
];
