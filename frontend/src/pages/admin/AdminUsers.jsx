import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  MoreVertical, 
  UserPlus, 
  Shield, 
  UserX, 
  Mail, 
  BadgeCheck,
  Filter,
  ArrowUpRight,
  X,
  Loader2,
  CheckCircle2,
  Check,
  AlertTriangle,
  XCircle
} from 'lucide-react';
import api from '../../services/api';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ totalPages: 1, total: 0 });

  // Modal states
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [isAccessModalOpen, setIsAccessModalOpen] = useState(false);
  
  const [selectedUser, setSelectedUser] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Invite Form State
  const [inviteData, setInviteData] = useState({ name: '', email: '', role: 'Student' });

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleInviteSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      // Fake API call for the UI
      setTimeout(() => {
        setUsers(prev => [...prev, { _id: Date.now().toString(), ...inviteData, status: 'Active' }]);
        setIsSubmitting(false);
        setIsInviteModalOpen(false);
        setInviteData({ name: '', email: '', role: 'Student' });
        showToast('User invited successfully!');
      }, 800);
    } catch (error) {
      console.error(error);
      setIsSubmitting(false);
    }
  };

  const openDetails = (user) => {
    setSelectedUser(user);
    setIsDetailsModalOpen(true);
  };

  const openAccess = (user) => {
    setSelectedUser(user);
    setIsAccessModalOpen(true);
  };

  const handleAccessSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Fake API call
    setTimeout(() => {
      // Simulate updating user
      setUsers(prev => prev.map(u => u._id === selectedUser._id ? selectedUser : u));
      setIsSubmitting(false);
      setIsAccessModalOpen(false);
      showToast('Access updated successfully!');
    }, 800);
  };

  const fetchUsers = async (searchOverride = searchTerm) => {
    setLoading(true);
    try {
      const res = await api.get('/students', { 
        params: { 
          page, 
          limit: 5,
          search: searchOverride 
        } 
      }); 
      const fetchedUsers = res.data.data || [];
      
      // Ensure AHSAN (Super Admin) is always visible on first page for professional view
      const adminUser = {
        _id: 'admin_ahsan',
        name: 'AHSAN',
        email: 'ahsan@techzone-learning.com',
        role: 'Super Admin',
        status: 'Active'
      };
      
      let finalUsers = fetchedUsers;
      if (page === 1 && (!searchOverride || 'AHSAN'.toLowerCase().includes(searchOverride.toLowerCase()))) {
        finalUsers = [adminUser, ...fetchedUsers.filter(u => u.name !== 'AHSAN')];
      }

      setUsers(finalUsers);
      setPagination(res.data.pagination || { totalPages: 1, total: res.data.total || 0 });
      setLoading(false);
    } catch (error) {
      console.error('Error fetching users', error);
      setLoading(false);
    }
  };

  // Trigger fetch on page change
  useEffect(() => {
    fetchUsers();
  }, [page]);

  // Handle Search Input Change with Page Reset
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setPage(1); // Reset to first page on new search
  };

  // Debounced Search effect
  useEffect(() => {
    const timer = setTimeout(() => {
      if (page === 1) {
        fetchUsers();
      } else {
        setPage(1); // This will trigger the page useEffect which calls fetchUsers
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  const handlePrev = () => setPage(prev => Math.max(prev - 1, 1));
  const handleNext = () => setPage(prev => Math.min(prev + 1, pagination.totalPages));

  return (
    <div className="space-y-6 relative min-h-[calc(100vh-100px)]">
      {/* Toast */}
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

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">User Management</h1>
          <p className="text-text-muted text-sm mt-1">Monitor user activity and manage access permissions.</p>
        </div>
        <button 
          onClick={() => setIsInviteModalOpen(true)}
          className="btn-primary shadow-lg active:scale-95 flex items-center justify-center gap-2 whitespace-nowrap"
        >
          <UserPlus size={20} />
          Invite New User
        </button>
      </div>

      <div className="flex flex-col md:flex-row md:items-center gap-4 card-base p-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={20} />
          <input
            type="text"
            placeholder="Search by name or email..."
            className="input-base pl-10 py-2"
            value={searchTerm}
            onChange={handleSearchChange}
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-bg-alt text-text-muted rounded-xl text-sm font-medium hover:text-primary transition-colors">
          <Filter size={18} />
          Filters
        </button>
      </div>

      <div className="card-base overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-bg-alt/50 border-b border-gray-100 dark:border-gray-800">
                <th className="px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-wider">User</th>
                <th className="px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-wider">Role</th>
                <th className="px-6 py-4 text-xs font-bold text-text-muted uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
              {loading ? (
                [1, 2, 3, 4].map(i => (
                  <tr key={i} className="animate-pulse">
                    <td className="px-6 py-4"><div className="h-10 w-40 bg-gray-100 dark:bg-gray-800 rounded-lg"></div></td>
                    <td className="px-6 py-4"><div className="h-6 w-16 bg-gray-100 dark:bg-gray-800 rounded-full"></div></td>
                    <td className="px-6 py-4"><div className="h-6 w-20 bg-gray-100 dark:bg-gray-800 rounded-full"></div></td>
                    <td className="px-6 py-4"><div className="h-8 w-8 bg-gray-100 dark:bg-gray-800 rounded-lg"></div></td>
                  </tr>
                ))
              ) : users.map((user, index) => (
                <motion.tr 
                  key={user._id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.03 }}
                  className="hover:bg-bg-alt/30 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                        {user.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="text-sm font-bold">{user.name}</p>
                        <p className="text-xs text-text-muted flex items-center gap-1">
                          <Mail size={12} />
                          {user.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {(() => {
                      const status = user.status || 'Active';
                      const badgeClass = status === 'Active' ? 'badge-status-active' : status === 'Pending' ? 'badge-status-pending' : 'badge-status-inactive';
                      return (
                        <span className={`badge-base ${badgeClass}`}>
                          {status === 'Active' ? <Check size={12} strokeWidth={3} /> : status === 'Pending' ? <AlertTriangle size={12} strokeWidth={3} /> : <XCircle size={12} strokeWidth={3} />}
                          {status}
                        </span>
                      );
                    })()}
                  </td>
                  <td className="px-6 py-4">
                    {(() => {
                      const role = user.role || 'Student';
                      const roleClass = role.includes('Admin') ? 'badge-role-admin' : role.includes('Instructor') ? 'badge-role-instructor' : 'badge-role-student';
                      return (
                        <span className={`badge-base ${roleClass}`}>
                          <Shield size={12} strokeWidth={3} />
                          {role}
                        </span>
                      );
                    })()}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button onClick={() => openDetails(user)} className="p-2 text-text-muted hover:text-primary hover:bg-bg-alt rounded-lg transition-all" title="View details">
                        <ArrowUpRight size={18} />
                      </button>
                      <button onClick={() => openAccess(user)} className="p-2 text-text-muted hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all" title="Manage access">
                        <UserX size={18} />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
          
          {!loading && users.length === 0 && (
            <div className="py-12 text-center text-text-muted">
              No users found matching your search.
            </div>
          )}
        </div>
        
        <div className="px-6 py-4 border-t border-gray-100 dark:border-gray-800 bg-bg-alt/30 flex items-center justify-between">
          <p className="text-xs text-text-muted font-medium">
            Page <span className="text-text-main font-bold">{page}</span> of <span className="text-text-main font-bold">{pagination.totalPages}</span> — showing {users.length} of {pagination.total} users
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
      </div>

      {/* Invite Modal */}
      <AnimatePresence>
        {isInviteModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => !isSubmitting && setIsInviteModalOpen(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative w-full max-w-lg bg-bg-base rounded-3xl shadow-2xl overflow-hidden">
              <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
                <h2 className="text-xl font-bold">Invite New User</h2>
                <button onClick={() => setIsInviteModalOpen(false)} className="text-text-muted hover:bg-bg-alt p-2 rounded-full"><X size={20} /></button>
              </div>
              <div className="p-6">
                <form id="inviteForm" onSubmit={handleInviteSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold mb-2">Full Name</label>
                    <input required value={inviteData.name} onChange={e => setInviteData({...inviteData, name: e.target.value})} className="input-base" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2">Email Address</label>
                    <input required type="email" value={inviteData.email} onChange={e => setInviteData({...inviteData, email: e.target.value})} className="input-base" placeholder="john@example.com" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2">Role</label>
                    <select value={inviteData.role} onChange={e => setInviteData({...inviteData, role: e.target.value})} className="input-base appearance-none cursor-pointer">
                      <option value="Student">Student</option>
                      <option value="Instructor">Instructor</option>
                      <option value="Admin">Admin</option>
                    </select>
                  </div>
                </form>
              </div>
              <div className="p-6 border-t border-gray-100 dark:border-gray-800 bg-bg-alt/30 flex justify-end gap-3">
                <button type="button" onClick={() => setIsInviteModalOpen(false)} className="btn-outline text-sm">Cancel</button>
                <button type="submit" form="inviteForm" disabled={isSubmitting} className="btn-primary text-sm flex items-center gap-2">
                  {isSubmitting ? <><Loader2 size={16} className="animate-spin"/> Sending...</> : 'Send Invite'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Details Modal */}
      <AnimatePresence>
        {isDetailsModalOpen && selectedUser && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsDetailsModalOpen(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative w-full max-w-lg bg-bg-base rounded-3xl shadow-2xl overflow-hidden p-6">
              <div className="flex justify-between items-start mb-6">
                <div className="flex gap-4 items-center">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xl">
                    {selectedUser.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">{selectedUser.name}</h2>
                    <p className="text-text-muted text-sm">{selectedUser.email}</p>
                    {(() => {
                      const role = selectedUser.role || 'Student';
                      const roleClass = role.includes('Admin') ? 'badge-role-admin' : role.includes('Instructor') ? 'badge-role-instructor' : 'badge-role-student';
                      return (
                        <span className={`badge-base ${roleClass} mt-2`}>
                          <Shield size={12} strokeWidth={3} />
                          {role}
                        </span>
                      );
                    })()}
                  </div>
                </div>
                <button onClick={() => setIsDetailsModalOpen(false)} className="text-text-muted hover:bg-bg-alt p-2 rounded-full"><X size={20} /></button>
              </div>
              <div className="bg-bg-alt p-4 rounded-xl space-y-3 text-sm">
                <div className="flex justify-between border-b border-gray-200 dark:border-gray-800 pb-2">
                  <span className="text-text-muted">Status</span>
                  {(() => {
                    const status = selectedUser.status || 'Active';
                    const badgeClass = status === 'Active' ? 'badge-status-active' : status === 'Pending' ? 'badge-status-pending' : 'badge-status-inactive';
                    return (
                      <span className={`badge-base ${badgeClass}`}>
                        {status === 'Active' ? <Check size={12} strokeWidth={3} /> : status === 'Pending' ? <AlertTriangle size={12} strokeWidth={3} /> : <XCircle size={12} strokeWidth={3} />}
                        {status}
                      </span>
                    );
                  })()}
                </div>
                <div className="flex justify-between border-b border-gray-200 dark:border-gray-800 pb-2">
                  <span className="text-text-muted">Registered On</span>
                  <span className="font-bold">May 15, 2026</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-muted">Courses Enrolled</span>
                  <span className="font-bold">4</span>
                </div>
              </div>
              <button onClick={() => setIsDetailsModalOpen(false)} className="mt-6 w-full btn-outline text-sm">Close</button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Access Modal */}
      <AnimatePresence>
        {isAccessModalOpen && selectedUser && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => !isSubmitting && setIsAccessModalOpen(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative w-full max-w-sm bg-bg-base rounded-3xl shadow-2xl overflow-hidden p-6">
              <h2 className="text-xl font-bold mb-2">Manage Access</h2>
              <p className="text-sm text-text-muted mb-6">Updating role for <span className="font-bold text-text-main">{selectedUser.name}</span></p>
              
              <form onSubmit={handleAccessSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-bold mb-2">Assign Role</label>
                  <select 
                    value={selectedUser.role || 'Student'} 
                    onChange={e => setSelectedUser({...selectedUser, role: e.target.value})} 
                    className="input-base appearance-none cursor-pointer"
                  >
                    <option value="Student">Student</option>
                    <option value="Instructor">Instructor</option>
                    <option value="Admin">Admin</option>
                  </select>
                </div>
                <div className="pt-4 flex gap-3">
                  <button type="button" onClick={() => setIsAccessModalOpen(false)} className="flex-1 btn-outline text-sm">Cancel</button>
                  <button type="submit" disabled={isSubmitting} className="flex-1 btn-primary text-sm flex justify-center items-center gap-2">
                    {isSubmitting ? <><Loader2 size={16} className="animate-spin"/> Saving</> : 'Save Role'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default AdminUsers;
