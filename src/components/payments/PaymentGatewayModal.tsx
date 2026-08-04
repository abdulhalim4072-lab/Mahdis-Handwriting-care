import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Course, PaymentRecord } from '../../types';
import { X, CheckCircle, ShieldCheck, CreditCard, Lock, Download, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

interface PaymentGatewayModalProps {
  course: Course;
  onClose: () => void;
  onSuccess?: (payment: PaymentRecord) => void;
}

export const PaymentGatewayModal: React.FC<PaymentGatewayModalProps> = ({
  course,
  onClose,
  onSuccess
}) => {
  const { language, activeStudent, registerStudent, enrollCourse } = useApp();

  const [step, setStep] = useState<'details' | 'method' | 'processing' | 'success'>('details');
  const [selectedMethod, setSelectedMethod] = useState<'bKash' | 'Nagad' | 'Rocket' | 'SSLCommerz'>('bKash');
  const [mobileNumber, setMobileNumber] = useState(activeStudent ? activeStudent.mobile : '01712345678');
  const [studentName, setStudentName] = useState(activeStudent ? activeStudent.studentName : 'Tanvir Hossain');
  const [trxId, setTrxId] = useState('');
  const [pin, setPin] = useState('12345');
  const [lastPayment, setLastPayment] = useState<PaymentRecord | null>(null);

  const handleStartPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('processing');

    setTimeout(() => {
      // Execute enrollment
      let studentIdToUse = activeStudent?.id;

      if (!studentIdToUse) {
        // Register temporary student if none active
        const newStudent = registerStudent({
          studentName,
          fatherName: 'Anwar Hossain',
          motherName: 'Laila Begum',
          mobile: mobileNumber,
          email: `${studentName.toLowerCase().replace(/\s+/g, '.')}@gmail.com`,
          address: 'Dhaka, Bangladesh',
          district: 'Dhaka',
          schoolOrMadrasah: 'Model School',
          className: 'Class 8',
          profilePhoto: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=200&auto=format&fit=crop&q=80',
          enrolledCourses: [],
          activeBatchId: 'BATCH-BN-2026-A'
        });
        studentIdToUse = newStudent.id;
      }

      const { payment } = enrollCourse(studentIdToUse, course.id, selectedMethod, course.fee);
      setLastPayment(payment);
      setStep('success');

      // Trigger celebratory confetti
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });

      if (onSuccess) {
        onSuccess(payment);
      }
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden text-slate-800 dark:text-slate-100">
        
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500 text-slate-950 font-black flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-base leading-tight">
                {language === 'bn' ? 'অনলাইন পেমেন্ট গেটওয়ে' : 'BHAMS Payment Gateway'}
              </h3>
              <p className="text-xs text-emerald-300">
                {course.titleBn} (৳{course.fee})
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-300 hover:text-white p-1 rounded-lg hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6">

          {/* STEP 1 & 2: Details & Method Selection */}
          {(step === 'details' || step === 'method') && (
            <form onSubmit={handleStartPayment} className="space-y-5">
              
              {/* Summary Card */}
              <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 p-4 rounded-2xl flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider block">
                    {language === 'bn' ? 'কোর্সের নাম' : 'Course Name'}
                  </span>
                  <h4 className="font-extrabold text-sm text-slate-900 dark:text-white mt-0.5">
                    {language === 'bn' ? course.titleBn : course.titleEn}
                  </h4>
                </div>
                <div className="text-right">
                  <span className="text-xs text-slate-500 block">{language === 'bn' ? 'মোট ফি' : 'Total Fee'}</span>
                  <span className="text-xl font-black text-emerald-600 dark:text-emerald-400">
                    ৳{course.fee}
                  </span>
                </div>
              </div>

              {/* Student Name & Phone Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    {language === 'bn' ? 'শিক্ষার্থীর নাম' : 'Student Name'}
                  </label>
                  <input
                    type="text"
                    required
                    value={studentName}
                    onChange={e => setStudentName(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    {language === 'bn' ? 'মোবাইল নম্বর' : 'Mobile Number'}
                  </label>
                  <input
                    type="text"
                    required
                    value={mobileNumber}
                    onChange={e => setMobileNumber(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              {/* Select Payment Channel */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                  {language === 'bn' ? 'পেমেন্ট মেথড নির্বাচন করুন' : 'Select Payment Method'}
                </label>
                <div className="grid grid-cols-2 gap-3">
                  
                  <button
                    type="button"
                    onClick={() => setSelectedMethod('bKash')}
                    className={`p-3 rounded-2xl border flex items-center justify-between text-left transition-all ${
                      selectedMethod === 'bKash'
                        ? 'border-pink-500 bg-pink-50 dark:bg-pink-950/40 ring-2 ring-pink-500'
                        : 'border-slate-200 dark:border-slate-800 hover:border-pink-300'
                    }`}
                  >
                    <div>
                      <p className="font-extrabold text-xs text-pink-600 dark:text-pink-400">bKash (বিকাশ)</p>
                      <p className="text-[10px] text-slate-500">Auto Verification</p>
                    </div>
                    <span className="w-3 h-3 rounded-full bg-pink-500"></span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedMethod('Nagad')}
                    className={`p-3 rounded-2xl border flex items-center justify-between text-left transition-all ${
                      selectedMethod === 'Nagad'
                        ? 'border-orange-500 bg-orange-50 dark:bg-orange-950/40 ring-2 ring-orange-500'
                        : 'border-slate-200 dark:border-slate-800 hover:border-orange-300'
                    }`}
                  >
                    <div>
                      <p className="font-extrabold text-xs text-orange-600 dark:text-orange-400">Nagad (নগদ)</p>
                      <p className="text-[10px] text-slate-500">Instant Cashout</p>
                    </div>
                    <span className="w-3 h-3 rounded-full bg-orange-500"></span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedMethod('Rocket')}
                    className={`p-3 rounded-2xl border flex items-center justify-between text-left transition-all ${
                      selectedMethod === 'Rocket'
                        ? 'border-purple-500 bg-purple-50 dark:bg-purple-950/40 ring-2 ring-purple-500'
                        : 'border-slate-200 dark:border-slate-800 hover:border-purple-300'
                    }`}
                  >
                    <div>
                      <p className="font-extrabold text-xs text-purple-600 dark:text-purple-400">Rocket (রকেট)</p>
                      <p className="text-[10px] text-slate-500">DBBL Mobile Banking</p>
                    </div>
                    <span className="w-3 h-3 rounded-full bg-purple-500"></span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedMethod('SSLCommerz')}
                    className={`p-3 rounded-2xl border flex items-center justify-between text-left transition-all ${
                      selectedMethod === 'SSLCommerz'
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/40 ring-2 ring-blue-500'
                        : 'border-slate-200 dark:border-slate-800 hover:border-blue-300'
                    }`}
                  >
                    <div>
                      <p className="font-extrabold text-xs text-blue-600 dark:text-blue-400">Cards / Banking</p>
                      <p className="text-[10px] text-slate-500">SSLCommerz Gateway</p>
                    </div>
                    <CreditCard className="w-4 h-4 text-blue-500" />
                  </button>

                </div>
              </div>

              {/* PIN Simulation Input */}
              <div className="bg-slate-50 dark:bg-slate-800/60 p-3 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-emerald-500" />
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                    {language === 'bn' ? 'নিরাপদ পিন কোড:' : 'Secure PIN Code:'}
                  </span>
                </div>
                <input
                  type="password"
                  value={pin}
                  maxLength={5}
                  onChange={e => setPin(e.target.value)}
                  className="w-24 text-center px-2 py-1 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-xs font-bold tracking-widest text-slate-900 dark:text-white"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-3.5 px-4 bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-sm rounded-2xl shadow-lg shadow-emerald-600/30 flex items-center justify-center gap-2 transition-all"
              >
                <Sparkles className="w-4 h-4" />
                <span>
                  {language === 'bn'
                    ? `৳${course.fee} পেমেন্ট নিশ্চিত করুন`
                    : `Confirm Payment of ৳${course.fee}`}
                </span>
              </button>

            </form>
          )}

          {/* STEP 3: Processing Animation */}
          {step === 'processing' && (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
              <h4 className="font-bold text-base text-slate-900 dark:text-white">
                {language === 'bn' ? 'পেমেন্ট প্রসেসিং করা হচ্ছে...' : 'Processing Payment...'}
              </h4>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                {language === 'bn'
                  ? `${selectedMethod} সার্ভারের সাথে সরাসরি সংযোগ করা হচ্ছে। অনুগ্রহ করে অপেক্ষা করুন...`
                  : `Connecting with ${selectedMethod} gateway. Please do not refresh.`}
              </p>
            </div>
          )}

          {/* STEP 4: Success View & Receipt */}
          {step === 'success' && lastPayment && (
            <div className="text-center space-y-4 py-2 animate-in zoom-in-95">
              <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle className="w-10 h-10" />
              </div>
              <div>
                <h4 className="font-extrabold text-lg text-slate-900 dark:text-white">
                  {language === 'bn' ? 'পেমেন্ট ও ভর্তি সফল হয়েছে!' : 'Payment & Enrollment Successful!'}
                </h4>
                <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold mt-1">
                  {language === 'bn' ? 'অভিনন্দন! আপনার কোর্সটি অ্যাক্টিভেট করা হয়েছে।' : 'Congratulations! Your course access is unlocked.'}
                </p>
              </div>

              {/* Receipt Voucher */}
              <div className="bg-slate-50 dark:bg-slate-800/70 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 text-left text-xs space-y-2 font-mono">
                <div className="flex justify-between border-b border-slate-200 dark:border-slate-700 pb-2 font-sans font-bold text-slate-900 dark:text-white">
                  <span>{language === 'bn' ? 'পেমেন্ট ট্রানজ্যাকশন আইডি:' : 'Transaction ID:'}</span>
                  <span className="text-emerald-600 dark:text-emerald-400">{lastPayment.transactionId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Student:</span>
                  <span className="font-bold">{lastPayment.studentName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Course:</span>
                  <span className="font-bold">{course.titleEn}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Amount Paid:</span>
                  <span className="font-bold text-emerald-600">৳{lastPayment.amount} BDT</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Method:</span>
                  <span className="font-bold">{lastPayment.method}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Date:</span>
                  <span>{lastPayment.date}</span>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={onClose}
                  className="flex-1 py-3 px-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow transition-colors"
                >
                  {language === 'bn' ? 'পোর্টালে ফিরে যান' : 'Go to Student Portal'}
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
