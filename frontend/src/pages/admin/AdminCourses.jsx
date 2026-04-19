import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  Plus, 
  MoreVertical, 
  Edit2, 
  Trash2, 
  Eye,
  Filter,
  Monitor,
  Calendar,
  Layers,
  X,
  Loader2,
  CheckCircle2
} from 'lucide-react';
import api from '../../services/api';

const AdminCourses = () => {
  const [courses, setCourses] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [editingId, setEditingId] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    category: 'Full Stack Development',
    duration: '',
    fees: '',
    instructor: '',
    description: '',
    image: ''
  });

  const categories = [
    'International GCSE', 
    'International AS & A-level', 
    'Full Stack Development', 
    'Data Science & AI', 
    'Cyber Security', 
    'Digital Marketing',
    'UI/UX Design'
  ];

  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ totalPages: 1, total: 0 });

  const fetchCourses = async (searchOverride = searchTerm, categoryOverride = filterCategory) => {
    setLoading(true);
    try {
      const res = await api.get('/courses', { 
        params: { 
          page, 
          limit: 6,
          search: searchOverride,
          category: categoryOverride
        } 
      });
      setCourses(res.data.data || []);
      setPagination(res.data.pagination || { totalPages: 1, total: 0 });
      setLoading(false);
    } catch (error) {
      console.error('Error fetching courses', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, [page]);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setPage(1);
  };

  const handleCategoryChange = (e) => {
    setFilterCategory(e.target.value);
    setPage(1);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      if (page === 1) {
        fetchCourses();
      } else {
        setPage(1);
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [searchTerm, filterCategory]);

  const handlePrev = () => setPage(prev => Math.max(prev - 1, 1));
  const handleNext = () => setPage(prev => Math.min(prev + 1, pagination.totalPages));

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmitCourse = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const payload = {
        ...formData,
        schedule: {
          time: 'Flexible / Self-Paced',
          days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
        }
      };
      
      if (!payload.image || payload.image.trim() === '') {
        delete payload.image;
      }
      
      if (editingId) {
        // PUT edit course
        const res = await api.put(`/courses/${editingId}`, payload);
        if (res.data.success) {
          setCourses(prev => prev.map(c => c._id === editingId ? res.data.data : c));
          setIsModalOpen(false);
          setEditingId(null);
          showToast('Course successfully updated!');
        }
      } else {
        // POST new course
        const res = await api.post('/courses', payload);
        if (res.data.success) {
          setCourses(prev => [...prev, res.data.data]);
          setIsModalOpen(false);
          showToast('Course successfully created!');
        }
      }
    } catch (error) {
      console.error('Error saving course', error.response?.data || error.message);
      const errMessage = error.response?.data?.message || error.response?.data?.error || 'Check admin privileges.';
      alert(`Error saving course: ${errMessage}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const openEditModal = (course) => {
    setEditingId(course._id);
    setFormData({
      title: course.title || '',
      category: course.category || 'Full Stack Development',
      duration: course.duration || '',
      fees: course.fees || '',
      instructor: course.instructor || '',
      description: course.description || '',
      image: course.image || ''
    });
    setIsModalOpen(true);
  };
  
  const openCreateModal = () => {
    setEditingId(null);
    setFormData({ title: '', category: 'Full Stack Development', duration: '', fees: '', instructor: '', description: '', image: '' });
    setIsModalOpen(true);
  };

  const handleDeleteCourse = async (id) => {
    if (!window.confirm('Are you sure you want to delete this course?')) return;
    try {
      await api.delete(`/courses/${id}`);
      setCourses(prev => prev.filter(c => c._id !== id));
      showToast('Course deleted permanently.');
    } catch (error) {
      console.error('Error deleting course', error);
      alert('Error deleting course! Check admin privileges.');
    }
  };

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <div className="space-y-6 relative min-h-[calc(100vh-100px)]">
      {/* Premium Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-gray-900 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 border border-gray-700"
          >
            <CheckCircle2 size={18} className="text-emerald-400" />
            <span className="font-medium text-sm">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Course Portfolio</h1>
          <p className="text-text-muted text-sm mt-1">Manage and monitor all courses seamlessly.</p>
        </div>
        <button 
          onClick={openCreateModal}
          className="btn-primary shadow-md active:scale-95 flex items-center justify-center gap-2 whitespace-nowrap"
        >
          <Plus size={20} />
          Create New Course
        </button>
      </div>

      {/* Advanced Filters & Search */}
      <div className="flex flex-col md:flex-row md:items-center gap-4 bg-bg-base/80 backdrop-blur-xl p-4 rounded-3xl shadow-sm border border-gray-200/50 dark:border-gray-800/50">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={20} />
          <input
            type="text"
            placeholder="Search courses..."
            className="input-base pl-12 py-3 rounded-2xl"
            value={searchTerm}
            onChange={handleSearchChange}
          />
        </div>
        <div className="flex w-full md:w-auto items-center gap-3">
          <div className="relative w-full md:w-48">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={16} />
            <select 
              value={filterCategory}
              onChange={handleCategoryChange}
              className="input-base pl-10 py-3 rounded-2xl appearance-none cursor-pointer"
            >
              <option value="">All Categories</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Course Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {loading ? (
          [1, 2, 3].map((i) => (
            <div key={i} className="h-72 bg-bg-base animate-pulse rounded-[2rem] border border-gray-100 dark:border-gray-800" />
          ))
        ) : courses.length > 0 ? (
          courses.map((course, index) => (
            <motion.div
              key={course._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="card-base group rounded-[2rem] overflow-hidden flex flex-col hover:shadow-2xl hover:border-primary/30 transition-all duration-500"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={course.image || 'https://images.unsplash.com/photo-1542382257-200b3e5db70e?w=800&auto=format&fit=crop&q=80'} 
                  alt={course.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="absolute top-4 right-4 flex gap-2">
                  <button 
                    onClick={() => handleDeleteCourse(course._id)}
                    className="p-2.5 bg-red-500/90 hover:bg-red-600 backdrop-blur-md rounded-xl text-white shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0"
                  >
                    <Trash2 size={16} />
                  </button>
                  <button 
                    onClick={() => openEditModal(course)}
                    className="p-2.5 bg-white/90 hover:bg-white text-primary dark:bg-gray-800/90 dark:text-white backdrop-blur-md rounded-xl shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 delay-50"
                  >
                    <Edit2 size={16} />
                  </button>
                </div>
                <div className="absolute bottom-4 left-4">
                  <span className="px-3.5 py-1.5 bg-white/20 backdrop-blur-md text-white text-xs font-bold rounded-full border border-white/30 shadow-sm">
                    {course.category || 'General'}
                  </span>
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex justify-between items-start gap-4">
                  <h3 className="text-xl font-bold line-clamp-2 leading-tight flex-1">{course.title}</h3>
                  <span className="font-black text-emerald-500 bg-emerald-500/10 px-3 py-1 rounded-lg text-sm">${course.fees || 0}</span>
                </div>
                
                <div className="mt-4 flex flex-wrap gap-3 text-xs text-text-muted font-medium pt-4 border-t border-gray-100 dark:border-gray-800/50">
                  <div className="flex items-center gap-1.5">
                    <Monitor size={14} className="text-secondary" />
                    <span>{course.duration || 'Flexible'}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Layers size={14} className="text-primary" />
                    <span>Premium Content</span>
                  </div>
                </div>
                
                <div className="mt-auto pt-6 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white font-bold text-xs ring-2 ring-white dark:ring-gray-900 shadow-md">
                      {course.instructor ? course.instructor.charAt(0) : 'T'}
                    </div>
                    <div>
                      <p className="text-xs text-text-muted leading-none">Instructor</p>
                      <span className="text-sm font-bold">{course.instructor || 'Techzone Team'}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="col-span-full py-24 text-center bg-bg-alt/30 rounded-[2rem] border border-gray-200/50 dark:border-gray-800/50">
            <div className="w-24 h-24 bg-white dark:bg-gray-800 rounded-[2rem] shadow-xl flex items-center justify-center mx-auto mb-6 text-primary rotate-3">
              <Search size={40} />
            </div>
            <h3 className="text-2xl font-bold">No Courses Found</h3>
            <p className="text-text-muted mt-2 max-w-sm mx-auto">We couldn't find any courses matching your search or filters. Try adjusting them or add a new course.</p>
          </div>
        )}
      </div>

      {/* Pagination Footer */}
      {!loading && pagination.totalPages > 1 && (
        <div className="mt-8 px-6 py-4 card-base bg-bg-alt/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-text-muted font-medium">
            Page <span className="text-text-main font-bold">{page}</span> of <span className="text-text-main font-bold">{pagination.totalPages}</span> — showing {courses.length} of {pagination.total} courses
          </p>
          <div className="flex gap-2">
            <button 
              onClick={handlePrev}
              disabled={page === 1}
              className="px-5 py-2 bg-[#1e1b4b] text-white border border-[#1e1b4b] rounded-xl text-xs font-bold shadow-xl hover:bg-black transition-all transform active:scale-95 disabled:opacity-50 disabled:grayscale disabled:transform-none"
            >
              Previous
            </button>
            <button 
              onClick={handleNext}
              disabled={page >= pagination.totalPages}
              className="px-5 py-2 bg-[#1e1b4b] text-white border border-[#1e1b4b] rounded-xl text-xs font-bold shadow-xl hover:bg-black transition-all transform active:scale-95 disabled:opacity-50 disabled:grayscale disabled:transform-none"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* Premium Course Creation Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => !isSubmitting && setIsModalOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-bg-base rounded-[2rem] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-gray-800">
                <div>
                  <h2 className="text-2xl font-bold">{editingId ? 'Edit Course' : 'Create New Course'}</h2>
                  <p className="text-sm text-text-muted">{editingId ? 'Update the details for this course.' : 'Fill out the information below to add a course.'}</p>
                </div>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  disabled={isSubmitting}
                  className="p-2 hover:bg-bg-alt rounded-full transition-colors disabled:opacity-50"
                >
                  <X size={24} className="text-text-muted" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 overflow-y-auto custom-scrollbar">
                <form id="courseForm" onSubmit={handleSubmitCourse} className="space-y-5">
                  <div>
                    <label className="block text-sm font-bold mb-2">Course Title <span className="text-red-500">*</span></label>
                    <input 
                      required
                      name="title"
                      value={formData.title}
                      onChange={handleInputChange}
                      className="input-base"
                      placeholder="e.g. Advanced React Masterclass"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-bold mb-2">Category <span className="text-red-500">*</span></label>
                      <select 
                        required
                        name="category"
                        value={formData.category}
                        onChange={handleInputChange}
                        className="input-base appearance-none cursor-pointer"
                      >
                        {categories.map(cat => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-bold mb-2">Instructor <span className="text-red-500">*</span></label>
                      <input 
                        required
                        name="instructor"
                        value={formData.instructor}
                        onChange={handleInputChange}
                        className="input-base"
                        placeholder="John Doe"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-bold mb-2">Duration <span className="text-red-500">*</span></label>
                      <input 
                        required
                        name="duration"
                        value={formData.duration}
                        onChange={handleInputChange}
                        className="input-base"
                        placeholder="e.g. 12 Weeks"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold mb-2">Fees ($)</label>
                      <input 
                        name="fees"
                        type="number"
                        min="0"
                        value={formData.fees}
                        onChange={handleInputChange}
                        className="input-base"
                        placeholder="299"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold mb-2">Description</label>
                    <textarea 
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      rows={3}
                      className="input-base resize-none"
                      placeholder="Course overview..."
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-bold mb-2">Cover Image URL</label>
                    <input 
                      name="image"
                      type="url"
                      value={formData.image}
                      onChange={handleInputChange}
                      className="input-base"
                      placeholder="https://example.com/image.jpg"
                    />
                  </div>
                </form>
              </div>

              {/* Modal Footer */}
              <div className="p-6 border-t border-gray-100 dark:border-gray-800 bg-bg-base/50 flex justify-end gap-3 sticky bottom-0">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  disabled={isSubmitting}
                  className="btn-outline disabled:opacity-50"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  form="courseForm"
                  disabled={isSubmitting}
                  className="btn-primary shadow-md active:scale-95 disabled:opacity-70 flex items-center gap-2"
                >
                  {isSubmitting ? (
                    <><Loader2 size={18} className="animate-spin" /> Saving...</>
                  ) : (
                    editingId ? 'Update Course' : 'Publish Course'
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default AdminCourses;
