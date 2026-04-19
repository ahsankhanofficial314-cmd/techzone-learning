import { useState, useEffect, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, GraduationCap, Award, MapPin, X, Send, CheckCircle, Trash2 } from 'lucide-react';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';

const Students = () => {
  const { user: currentUser } = useContext(AuthContext);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    completedCourse: '',
    position: '',
    testimonial: ''
  });

  const fetchStudents = async () => {
    try {
      const res = await api.get('/students');
      setStudents(res.data.data);
    } catch (error) {
      console.error('Error fetching students', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post('/students', formData);
      setSubmitted(true);
      fetchStudents(); // Refresh the list
    } catch (error) {
      console.error('Submission failed', error);
      alert('Failed to submit case study. Please make sure you are logged in.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to remove this case study?')) return;
    
    try {
      await api.delete(`/students/${id}`);
      // Success feedback toast simulation
      const toast = document.createElement('div');
      toast.className = 'fixed bottom-4 right-4 bg-red-500 text-white px-6 py-3 rounded-sm shadow-2xl z-[9999] font-bold uppercase tracking-widest text-[10px] animate-bounce';
      toast.innerText = 'Case study removed successfully';
      document.body.appendChild(toast);
      setTimeout(() => toast.remove(), 3000);
      
      fetchStudents();
    } catch (error) {
      console.error('Delete failed', error);
      alert('Failed to delete. You can only delete your own case studies.');
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setSubmitted(false);
    setFormData({ name: '', completedCourse: '', position: '', testimonial: '' });
  };

  return (
    <div className="pt-28 pb-20 bg-bg-base text-text-main min-h-screen">
      {/* Page Header */}
      <section className="bg-primary py-16 text-white text-center mb-16">
        <div className="max-w-7xl mx-auto px-4">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold uppercase tracking-widest mb-4"
          >
            Student Case Studies
          </motion.h1>
          <div className="h-1 w-20 bg-accent mx-auto mb-6"></div>
          <p className="text-blue-100 max-w-2xl mx-auto font-medium">
            Discover how Techzone-Learning International Qualifications have empowered students globally to reach their core academic and professional goals.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="animate-pulse bg-bg-alt h-64 rounded-sm"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {students.map((student, idx) => (
              <motion.div
                key={student._id || idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-bg-alt border-l-[6px] border-secondary p-8 flex flex-col md:flex-row gap-8 items-start relative group"
              >
                {/* Delete Option for Owners / Admins */}
                {(currentUser && (currentUser._id === student.user || currentUser.role === 'admin')) && (
                  <button 
                    onClick={() => handleDelete(student._id)}
                    className="absolute top-4 right-4 p-2 text-text-muted hover:text-red-500 hover:bg-red-50 rounded-sm transition-all z-20"
                    title="Delete Case Study"
                  >
                    <Trash2 size={16} />
                  </button>
                )}

                <div className="absolute top-6 right-8 opacity-10 group-hover:rotate-12 transition-transform pointer-events-none">
                  <Quote size={80} className="text-primary" />
                </div>

                <div className="w-32 h-32 flex-shrink-0 relative">
                   <img 
                    src={student.image} 
                    alt={student.name} 
                    className="w-full h-full object-cover rounded-sm grayscale group-hover:grayscale-0 transition-all border-4 border-white shadow-sm"
                  />
                  <div className="absolute -bottom-2 -right-2 bg-accent p-1 shadow-md">
                     <Award className="text-white w-4 h-4" />
                  </div>
                </div>

                <div className="flex-1 relative z-10">
                  <h3 className="text-2xl font-bold text-primary mb-1 uppercase tracking-tight">{student.name}</h3>
                  <div className="flex items-center text-xs font-bold text-secondary uppercase tracking-widest mb-4">
                     <GraduationCap className="w-4 h-4 mr-1" /> {student.completedCourse}
                  </div>
                  
                  <p className="text-text-muted italic leading-relaxed mb-6 font-medium">
                    "{student.testimonial}"
                  </p>

                  <div className="bg-bg-base/60 p-3 border border-primary/5 inline-flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-primary" />
                    <span className="text-xs font-bold text-primary tracking-wider uppercase">{student.position}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Global Success Banner */}
        <section className="mt-24 bg-gray-bg border border-primary/10 p-12 text-center max-w-4xl mx-auto">
           <h2 className="text-2xl font-bold text-primary uppercase tracking-widest mb-4">Are you a Techzone-Learning Alumni?</h2>
           <p className="text-text-muted mb-8 mx-auto font-medium">
             Share your story with our international community and inspire the next generation of academic leaders.
           </p>
           <button 
            onClick={() => setShowModal(true)}
            className="px-10 py-3 bg-primary text-white font-bold tracking-[0.2em] hover:bg-secondary transition-all"
           >
             SUBMIT CASE STUDY
           </button>
        </section>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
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
                  <Award className="text-secondary" />
                  <h3 className="font-bold uppercase tracking-widest text-sm">Submit Your Story</h3>
                </div>
                <button onClick={closeModal} className="hover:rotate-90 transition-transform">
                  <X />
                </button>
              </div>

              <div className="p-8">
                {submitted ? (
                  <div className="py-12 flex flex-col items-center justify-center space-y-6 text-center">
                    <motion.div 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center text-white shadow-lg shadow-green-500/20"
                    >
                      <CheckCircle size={40} />
                    </motion.div>
                    <div>
                      <h4 className="text-2xl font-extrabold text-primary uppercase tracking-tight">Success!</h4>
                      <p className="text-sm text-text-muted mt-3 font-medium max-w-xs mx-auto">
                        Your story has been submitted for review. Thank you for inspiring our global community.
                      </p>
                    </div>
                    <button 
                      onClick={closeModal}
                      className="btn-outline px-10 py-3 text-xs font-bold uppercase tracking-widest"
                    >
                      Close Window
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold text-primary uppercase tracking-widest ml-1">Full Name</label>
                          <input 
                            type="text" 
                            required 
                            className="input-base py-3 text-sm font-medium" 
                            placeholder="E.g. Rahul Sharma" 
                            value={formData.name}
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold text-primary uppercase tracking-widest ml-1">Completed Course</label>
                          <input 
                            type="text" 
                            required 
                            className="input-base py-3 text-sm font-medium" 
                            placeholder="E.g. Full Stack Dev" 
                            value={formData.completedCourse}
                            onChange={(e) => setFormData({...formData, completedCourse: e.target.value})}
                          />
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-primary uppercase tracking-widest ml-1">Current Position/Region</label>
                        <input 
                          type="text" 
                          required 
                          className="input-base py-3 text-sm font-medium" 
                          placeholder="E.g. Senior Architect / India" 
                          value={formData.position}
                          onChange={(e) => setFormData({...formData, position: e.target.value})}
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-primary uppercase tracking-widest ml-1">Your Testimonial</label>
                        <textarea 
                          required 
                          rows="4" 
                          className="input-base py-3 text-sm font-medium resize-none text-left" 
                          placeholder="Tell us how Techzone changed your career path..."
                          value={formData.testimonial}
                          onChange={(e) => setFormData({...formData, testimonial: e.target.value})}
                        ></textarea>
                      </div>
                    </div>

                    <button 
                      type="submit" 
                      disabled={submitting}
                      className="btn-primary w-full py-4 text-sm font-bold uppercase tracking-[0.2em] shadow-xl flex items-center justify-center gap-3"
                    >
                      {submitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                          Processing...
                        </>
                      ) : (
                        <>
                          <Send size={16} />
                          Submit Case Study
                        </>
                      )}
                    </button>
                    <p className="text-[10px] text-center text-text-muted uppercase font-bold tracking-widest">
                       Submissions are reviewed by our academic board.
                    </p>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Students;
