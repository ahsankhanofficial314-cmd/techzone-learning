import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Clock, Calendar, User, DollarSign, ArrowLeft, 
  CheckCircle, Shield, Globe, Mail, Phone, BookOpen, X, CreditCard
} from 'lucide-react';
import api from '../services/api';

const CourseDetail = () => {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showPayment, setShowPayment] = useState(false);
  const [showSecurityModal, setShowSecurityModal] = useState(false);
  const [paymentStep, setPaymentStep] = useState('form'); // form, processing, success

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const res = await api.get(`/courses/${id}`);
        setCourse(res.data.data);
      } catch (err) {
        console.error('Error fetching course details:', err);
        setError('Failed to load course details. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    fetchCourse();
    window.scrollTo(0, 0);
  }, [id]);

  const handleEnroll = () => {
    setShowPayment(true);
    setPaymentStep('form');
  };

  const handlePayment = (e) => {
    e.preventDefault();
    setPaymentStep('processing');
    setTimeout(() => {
      setPaymentStep('success');
    }, 2000);
  };

  if (loading) {
    return (
      <div className="pt-32 pb-20 min-h-screen bg-bg-base flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className="pt-32 pb-20 min-h-screen bg-bg-base flex flex-col items-center justify-center px-4">
        <h2 className="text-2xl font-bold text-primary mb-4">{error || 'Course not found'}</h2>
        <Link to="/courses" className="text-secondary font-bold uppercase tracking-widest flex items-center">
          <ArrowLeft className="mr-2" size={20} /> Back to Qualifications
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-20 bg-bg-alt text-text-main min-h-screen">
      {/* Hero Header */}
      <section className="relative h-[450px] bg-primary overflow-hidden flex items-center">
        <div className="absolute inset-0 opacity-20">
          <img 
            src={course.image} 
            alt={course.title} 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-transparent"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="max-w-2xl"
          >
            <Link to="/courses" className="btn-outline text-blue-200 border-blue-200/30 hover:bg-white/10 hover:text-white text-xs uppercase tracking-widest mb-6 px-4 py-2">
              <ArrowLeft size={16} className="mr-2" /> All Qualifications
            </Link>
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 bg-accent text-white text-[10px] font-extrabold uppercase tracking-widest rounded-sm">
                Specification
              </span>
              {course.ramadanOffer && (
                <span className="px-3 py-1 bg-green-500 text-white text-[10px] font-extrabold uppercase tracking-widest rounded-sm">
                  Special Offer
                </span>
              )}
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white uppercase tracking-tight mb-6">
              {course.title}
            </h1>
            <div className="flex flex-wrap gap-6 text-blue-100 font-medium">
               <div className="flex items-center gap-2">
                 <User size={18} className="text-secondary" />
                 <span>Lead Specialist: {course.instructor}</span>
               </div>
               <div className="flex items-center gap-2">
                 <Clock size={18} className="text-secondary" />
                 <span>Duration: {course.duration}</span>
               </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Column: Details */}
          <div className="lg:col-span-2 space-y-12">
            <div>
              <h2 className="text-3xl font-bold text-primary uppercase tracking-widest mb-6 flex items-center gap-3">
                <BookOpen className="text-secondary" /> Qualification Overview
              </h2>
              <p className="text-text-muted text-lg leading-relaxed whitespace-pre-line font-medium">
                {course.description}
              </p>
            </div>

            <div className="bg-bg-base p-8 border-l-8 border-primary shadow-sm space-y-8">
              <h3 className="text-xl font-bold text-primary uppercase tracking-widest">Academic Schedule</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/5 p-3 rounded-sm">
                    <Calendar className="text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-primary uppercase tracking-wider mb-1">Session Days</h4>
                    <p className="text-text-muted text-sm">{course.schedule.days.join(', ')}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-primary/5 p-3 rounded-sm">
                    <Clock className="text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-primary uppercase tracking-wider mb-1">Timing</h4>
                    <p className="text-text-muted text-sm tracking-widest font-bold text-primary">{course.schedule.time}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Curriculum Highlights */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-primary uppercase tracking-widest">What's Included</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  'Full Specification Guide & Syllabi',
                  'Assessment Methodology Access',
                  'Secure Past Paper Library',
                  'Specialist Feedback Sessions',
                  'Global Certification Recognition',
                  'Teacher Support Portal Access'
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-4 bg-bg-base border border-gray-100">
                    <CheckCircle className="text-green-500 flex-shrink-0" size={18} />
                    <span className="text-sm font-bold text-primary tracking-wide uppercase">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Enrollment Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 card-base bg-bg-surface p-8 lg:p-10 space-y-8 shadow-2xl border-t-8 border-secondary">
              <div className="text-center pb-8 border-b border-gray-100">
                <h4 className="text-xs font-bold text-text-muted uppercase tracking-[0.3em] mb-2">Academic Fees</h4>
                <div className="flex items-center justify-center text-5xl font-extrabold text-primary">
                  <DollarSign size={32} className="text-secondary" />
                  <span>{course.fees}</span>
                </div>
                <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest mt-2">All inclusive specialized certification</p>
              </div>

              <div className="space-y-4">
                <button 
                  onClick={handleEnroll}
                  className="btn-primary w-full py-4 text-sm uppercase tracking-[0.2em] shadow-lg"
                >
                  Enroll Now
                </button>
                <motion.button 
                  whileHover={{ scale: 1.02, backgroundColor: 'rgba(59, 130, 246, 0.05)' }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowSecurityModal(true)}
                  className="flex items-center justify-center gap-2 w-full p-3 border border-primary/10 bg-gray-50 dark:bg-gray-900/50 text-[10px] font-bold text-primary uppercase tracking-widest cursor-pointer transition-colors"
                >
                  <Shield size={14} className="text-secondary" />
                  Secure Transaction System
                </motion.button>
              </div>

              <div className="space-y-6 pt-4">
                <h4 className="font-bold text-xs text-primary uppercase tracking-widest border-b border-primary/10 pb-2">Questions?</h4>
                <div className="space-y-4">
                   <a href="mailto:support@techzone-learning.org" className="flex items-center gap-3 text-sm text-text-muted hover:text-primary transition-colors font-medium">
                     <Mail size={18} className="text-secondary" /> support@techzone-learning.org
                   </a>
                   <a href="tel:+442081234567" className="flex items-center gap-3 text-sm text-text-muted hover:text-primary transition-colors font-medium">
                     <Phone size={18} className="text-secondary" /> +44 20 8123 4567
                   </a>
                </div>
              </div>

              <div className="pt-6">
                 <div className="p-4 bg-secondary/5 border-l-4 border-secondary flex items-start gap-3">
                   <Globe size={18} className="text-secondary flex-shrink-0 mt-1" />
                   <p className="text-[10px] font-bold text-primary leading-relaxed uppercase tracking-wide">
                     This qualification is recognized globally and serves as a gateway to international higher education.
                   </p>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      <AnimatePresence>
        {showPayment && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPayment(false)}
              className="absolute inset-0 bg-primary/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-bg-base max-w-lg w-full rounded-2xl shadow-2xl overflow-hidden border border-primary/10"
            >
              <div className="bg-primary p-6 text-white flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <CreditCard className="text-secondary" />
                  <h3 className="font-bold uppercase tracking-widest text-sm">Course Enrollment</h3>
                </div>
                <button onClick={() => setShowPayment(false)} className="hover:rotate-90 transition-transform">
                  <X />
                </button>
              </div>

              <div className="p-8">
                {paymentStep === 'form' && (
                  <form onSubmit={handlePayment} className="space-y-6">
                    <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900 rounded-xl mb-6">
                       <div>
                         <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Qualifying Course</p>
                         <p className="text-sm font-bold text-primary">{course.title}</p>
                       </div>
                       <div className="text-right">
                         <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Fee</p>
                         <p className="text-lg font-extrabold text-secondary">${course.fees}</p>
                       </div>
                    </div>

                    <div className="space-y-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-primary uppercase tracking-widest ml-1">Cardholder Name</label>
                        <input type="text" required className="input-base py-3 text-sm font-medium" placeholder="PROF. JOHN DOE" />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-primary uppercase tracking-widest ml-1">Card Number</label>
                        <input type="text" required className="input-base py-3 text-sm font-medium" placeholder="4242 •••• •••• ••••" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold text-primary uppercase tracking-widest ml-1">Expiry</label>
                          <input type="text" required className="input-base py-3 text-sm font-medium" placeholder="MM/YY" />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold text-primary uppercase tracking-widest ml-1">CVC</label>
                          <input type="text" required className="input-base py-3 text-sm font-medium" placeholder="•••" />
                        </div>
                      </div>
                    </div>

                    <button type="submit" className="btn-primary w-full py-4 text-sm font-bold uppercase tracking-[0.2em] shadow-xl">
                      Process Payment
                    </button>
                    <p className="text-[10px] text-center text-text-muted uppercase font-bold tracking-widest flex items-center justify-center gap-2">
                      <Shield size={12} className="text-green-500" /> Fully Encrypted & Secure
                    </p>
                  </form>
                )}

                {paymentStep === 'processing' && (
                  <div className="py-20 flex flex-col items-center justify-center space-y-6 text-center">
                    <div className="relative">
                      <div className="w-16 h-16 border-4 border-primary/20 border-t-secondary rounded-full animate-spin"></div>
                      <Shield size={24} className="absolute inset-0 m-auto text-primary animate-pulse" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-primary uppercase tracking-widest">Verifying Credentials</h4>
                      <p className="text-xs text-text-muted mt-2 font-medium">Securing your academic seat and processing transaction...</p>
                    </div>
                  </div>
                )}

                {paymentStep === 'success' && (
                  <div className="py-12 flex flex-col items-center justify-center space-y-6 text-center">
                    <motion.div 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center text-white shadow-lg shadow-green-500/20"
                    >
                      <CheckCircle size={40} />
                    </motion.div>
                    <div>
                      <h4 className="text-2xl font-extrabold text-primary uppercase tracking-tight">Enrollment Confirmed!</h4>
                      <p className="text-sm text-text-muted mt-3 font-medium max-w-xs mx-auto">
                        Welcome to Techzone-Learning. Your academic portal access has been granted for <strong>{course.title}</strong>.
                      </p>
                    </div>
                    <button 
                      onClick={() => setShowPayment(false)}
                      className="btn-outline px-10 py-3 text-xs font-bold uppercase tracking-widest"
                    >
                      Go to Dashboard
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Security Info Modal */}
      <AnimatePresence>
        {showSecurityModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSecurityModal(false)}
              className="absolute inset-0 bg-primary/60 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              className="relative bg-bg-base max-w-md w-full rounded-2xl shadow-[0_32px_64px_-16px_rgba(0,0,0,0.3)] overflow-hidden border border-white/10"
            >
              <div className="bg-gradient-to-br from-primary to-blue-900 p-8 text-white relative overflow-hidden">
                <Shield size={120} className="absolute -right-8 -bottom-8 opacity-10 rotate-12" />
                <button 
                  onClick={() => setShowSecurityModal(false)}
                  className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-full transition-colors"
                >
                  <X size={20} />
                </button>
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-secondary/20 rounded-xl flex items-center justify-center mb-4 backdrop-blur-sm border border-secondary/30">
                    <Shield className="text-secondary" />
                  </div>
                  <h3 className="text-2xl font-black uppercase tracking-tight leading-tight">Banking Grade Security</h3>
                  <p className="text-blue-100/70 text-[10px] font-bold uppercase tracking-[0.2em] mt-2">Certified & Verified System</p>
                </div>
              </div>

              <div className="p-8 space-y-6">
                <div className="space-y-4">
                  {[
                    { icon: <CreditCard size={18} />, title: 'PCI DSS Compliant', desc: 'Secure handling of cardholder data with industry standards.' },
                    { icon: <Shield size={18} />, title: '256-bit AES Encryption', desc: 'All data is encrypted with military-grade security protocols.' },
                    { icon: <Globe size={18} />, title: 'SSL/TLS 1.3 Secure', desc: 'Encrypted tunnel ensures your privacy and data integrity.' }
                  ].map((item, idx) => (
                    <div key={idx} className="flex gap-4 p-4 rounded-xl bg-bg-alt/50 border border-gray-100/50 dark:border-gray-800/50 hover:bg-bg-alt transition-colors">
                      <div className="text-secondary shrink-0">{item.icon}</div>
                      <div>
                        <h4 className="text-sm font-bold text-primary uppercase tracking-wide">{item.title}</h4>
                        <p className="text-[11px] text-text-muted mt-0.5 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-4 flex items-center justify-between border-t border-primary/5">
                   <div className="flex flex-col">
                     <span className="text-[9px] font-black text-primary uppercase tracking-widest">Security ID</span>
                     <span className="text-[10px] font-mono text-text-muted">TZL-992-SEC-810</span>
                   </div>
                   <button 
                     onClick={() => setShowSecurityModal(false)}
                     className="btn-primary px-8 py-3 text-[10px] font-black uppercase tracking-widest shadow-lg"
                   >
                     Understood
                   </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CourseDetail;
