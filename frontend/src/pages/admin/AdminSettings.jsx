import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Building, 
  Globe, 
  Lock, 
  Bell, 
  Database,
  Save,
  CheckCircle2,
  User as UserIcon,
  Mail,
  Shield,
  Upload,
  Image as ImageIcon,
  Eye,
  EyeOff
} from 'lucide-react';
import { useRef } from 'react';

const AdminSettings = () => {
  const [saved, setSaved] = useState(false);
  const [activeTab, setActiveTab] = useState('account');
  const logoInputRef = useRef(null);
  const avatarInputRef = useRef(null);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [formData, setFormData] = useState(() => {
    try {
      const savedData = localStorage.getItem('adminProfile');
      if (savedData) {
        const parsed = JSON.parse(savedData);
        if (parsed && typeof parsed === 'object') return parsed;
      }
    } catch (e) {
      console.error('Failed to parse adminProfile from localStorage', e);
    }
    
    return {
      fullName: 'AHSAN',
      email: 'ahsan@techzone-learning.com',
      nationality: 'Pakistan',
      platformName: 'TECHZONE Learning',
      supportEmail: 'support@techzone.com',
      metaTitle: 'TECHZONE - Master Web Development & AI',
      metaDescription: 'Join TECHZONE to access premium courses in Full Stack Web Development, Artificial Intelligence, and UI/UX design. Start learning today!',
      currentPassword: '',
      newPassword: '',
      twoFactorAuth: true,
      emailNotifications: true,
      systemAnnouncements: true,
      userActivityAlerts: false,
      intGoogle: true,
      intStripe: true,
      intAws: false,
      intSlack: false,
      avatar: null,
      logo: null,
      adminRole: 'Super Admin'
    };
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const toggleSwitch = (name) => {
    setFormData(prev => ({ ...prev, [name]: !prev[name] }));
  };
  
  const handleSave = () => {
    // Persist to localStorage
    localStorage.setItem('adminProfile', JSON.stringify(formData));
    
    setSaved(true);
    
    // Custom success toast for better UX
    const toast = document.createElement('div');
    toast.className = 'fixed top-24 right-8 bg-emerald-500 text-white px-6 py-3 rounded-xl shadow-2xl z-[9999] font-bold text-sm flex items-center gap-3 animate-in slide-in-from-right duration-300';
    toast.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg> Settings updated and saved locally!`;
    document.body.appendChild(toast);

    setTimeout(() => {
      setSaved(false);
      toast.className = 'fixed top-24 right-8 bg-emerald-500 text-white px-6 py-3 rounded-xl shadow-2xl z-[9999] font-bold text-sm flex items-center gap-3 animate-out slide-out-to-right duration-300';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  };

  const handleFileChange = (e, type) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert('File size exceeds 2MB limit!');
        return;
      }
      // In a real app, you'd upload this to a server/S3
      const reader = new FileReader();
      reader.onloadend = () => {
        let newData;
        if (type === 'logo') {
          newData = { ...formData, logo: reader.result };
          showFileToast('Logo');
        } else {
          newData = { ...formData, avatar: reader.result };
          showFileToast('Avatar');
        }
        setFormData(newData);
        // Auto-save images to localStorage for persistence
        localStorage.setItem('adminProfile', JSON.stringify(newData));
      };
      reader.readAsDataURL(file);
    }
  };

  const showFileToast = (label) => {
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white px-8 py-4 rounded-2xl shadow-2xl z-[9999] font-bold text-sm flex items-center gap-3 border border-gray-700 animate-bounce';
    toast.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-emerald-400"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg> ${label} uploaded successfully!`;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
  };

  const tabs = [
    { id: 'account', icon: <Shield size={18} />, label: 'Super Admin' },
    { id: 'general', icon: <Building size={18} />, label: 'General' },
    { id: 'seo', icon: <Globe size={18} />, label: 'SEO & Metadata' },
    { id: 'security', icon: <Lock size={18} />, label: 'Security' },
    { id: 'notifications', icon: <Bell size={18} />, label: 'Notifications' },
    { id: 'integrations', icon: <Database size={18} />, label: 'Integrations' },
  ];

  return (
    <div className="space-y-6 pb-12 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Platform Settings</h1>
          <p className="text-text-muted text-sm mt-1">Configure your branding, notifications, and security settings.</p>
        </div>
        <button 
          onClick={handleSave}
          className="btn-primary shadow-lg active:scale-95 flex items-center justify-center gap-2 transition-all whitespace-nowrap"
        >
          {saved ? <CheckCircle2 size={20} /> : <Save size={20} />}
          {saved ? 'Saved Successfully' : 'Save Changes'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-8">
        {/* Navigation Sidebar for Settings */}
        <div className="space-y-2">
          {tabs.map((item) => (
            <button 
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                activeTab === item.id 
                  ? 'bg-primary text-white shadow-md' 
                  : 'text-text-muted hover:bg-bg-alt hover:text-primary'
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </div>

        {/* Settings Form Content */}
        <div className="md:col-span-3">
          {activeTab === 'account' && (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="card-base p-6 md:p-8 space-y-8"
            >
              <div className="flex items-center gap-6 pb-6 border-b border-gray-100 dark:border-gray-800">
                 <div className="relative group/avatar">
                   <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-3xl font-black shadow-xl ring-4 ring-primary/20 overflow-hidden">
                     {formData.avatar ? (
                       <img src={formData.avatar} alt="Avatar" className="w-full h-full object-cover animate-in fade-in duration-500" />
                     ) : (
                       formData.fullName?.charAt(0) || 'A'
                     )}
                   </div>
                   <button 
                     onClick={() => avatarInputRef.current?.click()}
                     className="absolute -bottom-2 -right-2 bg-white dark:bg-gray-800 p-2 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 text-primary hover:bg-primary hover:text-white transition-all scale-0 group-hover/avatar:scale-100"
                   >
                     <ImageIcon size={16} />
                   </button>
                   <input 
                     type="file" 
                     ref={avatarInputRef} 
                     onChange={(e) => handleFileChange(e, 'avatar')} 
                     className="hidden" 
                     accept="image/*"
                   />
                 </div>
                 <div>
                   <h2 className="text-2xl font-bold">{formData.fullName}</h2>
                   <p className="text-text-muted text-sm">Super Admin • TechZone Global</p>
                   <button 
                     onClick={() => avatarInputRef.current?.click()}
                     className="mt-3 text-xs font-bold text-primary hover:underline uppercase tracking-widest flex items-center gap-2"
                   >
                     <Upload size={12} />
                     Change Avatar
                   </button>
                 </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Full Name</label>
                  <div className="relative">
                    <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-primary" size={16} />
                    <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} className="input-base pl-10" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-primary" size={16} />
                    <input type="email" name="email" value={formData.email} onChange={handleChange} className="input-base pl-10" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Admin Role</label>
                  <div className="relative">
                    <Shield className="absolute left-3 top-1/2 -translate-y-1/2 text-primary transition-colors group-focus-within:text-secondary" size={16} />
                    <input 
                      type="text" 
                      name="adminRole"
                      value={formData.adminRole} 
                      onChange={handleChange}
                      className="input-base pl-10 !bg-white !text-black border-2 border-gray-200 focus:border-primary transition-all font-bold" 
                      placeholder="e.g. Super Admin"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Nationality</label>
                  <input type="text" name="nationality" value={formData.nationality} onChange={handleChange} className="input-base" />
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'general' && (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="card-base p-6 md:p-8 space-y-8"
            >
              <h2 className="text-xl font-bold border-b border-gray-100 dark:border-gray-800 pb-4">General Information</h2>
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row gap-6">
                  <div className="flex-1 space-y-2">
                    <label className="text-sm font-semibold text-text-muted">Platform Name</label>
                    <input type="text" name="platformName" value={formData.platformName} onChange={handleChange} className="input-base" />
                  </div>
                  <div className="flex-1 space-y-2">
                    <label className="text-sm font-semibold text-text-muted">Support Email</label>
                    <input type="email" name="supportEmail" value={formData.supportEmail} onChange={handleChange} className="input-base" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-text-muted">Brand Logo</label>
                  <div 
                    onClick={() => logoInputRef.current?.click()}
                    className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-2xl p-8 text-center hover:bg-bg-alt transition-colors cursor-pointer group relative"
                  >
                    <input 
                      type="file" 
                      ref={logoInputRef} 
                      onChange={(e) => handleFileChange(e, 'logo')} 
                      className="hidden" 
                      accept="image/*"
                    />
                    <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform overflow-hidden">
                      {formData.logo ? (
                        <img src={formData.logo} alt="Logo" className="w-full h-full object-contain p-2" />
                      ) : (
                        <ImageIcon size={24} />
                      )}
                    </div>
                    <p className="font-bold text-lg text-text-main">اپ لوڈ کرنے کے لیے کلک کریں یا یہاں فائل ڈریگ کر کے چھوڑیں</p>
                    <p className="text-xs text-text-muted mt-2 font-medium">SVG, PNG, JPG یا GIF (زیادہ سے زیادہ 2MB)</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'seo' && (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="card-base p-6 md:p-8 space-y-8"
            >
              <h2 className="text-xl font-bold border-b border-gray-100 dark:border-gray-800 pb-4">SEO Configuration</h2>
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-text-muted">Meta Title</label>
                  <input type="text" name="metaTitle" value={formData.metaTitle} onChange={handleChange} className="input-base" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-text-muted">Meta Description</label>
                  <textarea rows={4} name="metaDescription" value={formData.metaDescription} onChange={handleChange} className="input-base resize-none" />
                  <p className="text-xs text-text-muted text-right">{formData.metaDescription.length} / 160 characters</p>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'security' && (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="card-base p-6 md:p-8 space-y-8"
            >
              <h2 className="text-xl font-bold border-b border-gray-100 dark:border-gray-800 pb-4">Security Settings</h2>
              <div className="space-y-6">
                <div className="space-y-4">
                  <h3 className="font-bold text-sm uppercase tracking-widest text-primary">Password Management</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-text-muted">Current Password</label>
                        <div className="relative">
                          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-primary" size={16} />
                          <input 
                            type={showCurrentPassword ? "text" : "password"} 
                            name="currentPassword" 
                            value={formData.currentPassword} 
                            onChange={handleChange} 
                            placeholder="••••••••" 
                            className="input-base pl-10 pr-11" 
                          />
                          <button
                            type="button"
                            onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                            className="absolute inset-y-0 right-0 pr-4 flex items-center text-text-muted hover:text-primary transition-colors focus:outline-none"
                          >
                            {showCurrentPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                          </button>
                        </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-text-muted">New Password</label>
                        <div className="relative">
                          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-primary" size={16} />
                          <input 
                            type={showNewPassword ? "text" : "password"} 
                            name="newPassword" 
                            value={formData.newPassword} 
                            onChange={handleChange} 
                            placeholder="••••••••" 
                            className="input-base pl-10 pr-11" 
                          />
                          <button
                            type="button"
                            onClick={() => setShowNewPassword(!showNewPassword)}
                            className="absolute inset-y-0 right-0 pr-4 flex items-center text-text-muted hover:text-primary transition-colors focus:outline-none"
                          >
                            {showNewPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                          </button>
                        </div>
                    </div>
                  </div>
                </div>
                <div className="pt-6 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-sm">Two-Factor Authentication</h3>
                    <p className="text-xs text-text-muted mt-1">Add an extra layer of security to your account.</p>
                  </div>
                  <div 
                    onClick={() => toggleSwitch('twoFactorAuth')}
                    className={`w-12 h-6 rounded-full relative cursor-pointer transition-colors ${formData.twoFactorAuth ? 'bg-primary' : 'bg-gray-200 dark:bg-gray-700'}`}
                  >
                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${formData.twoFactorAuth ? 'left-7' : 'left-1'}`} />
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'notifications' && (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="card-base p-6 md:p-8 space-y-8"
            >
              <h2 className="text-xl font-bold border-b border-gray-100 dark:border-gray-800 pb-4">Notifications</h2>
              <div className="space-y-4">
                {[
                  { key: 'emailNotifications', label: 'Email Notifications', desc: 'Receive daily summaries and critical alerts via email.' },
                  { key: 'systemAnnouncements', label: 'System Announcements', desc: 'Get notified about maintenance and core updates.' },
                  { key: 'userActivityAlerts', label: 'User Activity Alerts', desc: 'Notify when new students register or complete courses.' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between py-2">
                    <div className="max-w-md">
                      <p className="font-bold text-sm">{item.label}</p>
                      <p className="text-xs text-text-muted">{item.desc}</p>
                    </div>
                    <div 
                      onClick={() => toggleSwitch(item.key)}
                      className={`w-12 h-6 rounded-full relative cursor-pointer transition-colors ${formData[item.key] ? 'bg-primary' : 'bg-gray-200 dark:bg-gray-700'}`}
                    >
                      <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${formData[item.key] ? 'left-7' : 'left-1'}`} />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'integrations' && (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="card-base p-6 md:p-8 space-y-8"
            >
              <h2 className="text-xl font-bold border-b border-gray-100 dark:border-gray-800 pb-4">Integrations</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { key: 'intGoogle', name: 'Google Workspace', icon: 'G' },
                  { key: 'intStripe', name: 'Stripe Payments', icon: 'S' },
                  { key: 'intAws', name: 'AWS Cloud Storage', icon: 'A' },
                  { key: 'intSlack', name: 'Slack Messaging', icon: 'S' },
                ].map((item, i) => {
                  const isConnected = formData[item.key];
                  return (
                    <div key={i} className="flex items-center justify-between p-4 border border-gray-100 dark:border-gray-800 rounded-2xl bg-bg-alt/30">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-white dark:bg-gray-800 rounded-xl flex items-center justify-center font-black text-primary shadow-sm">{item.icon}</div>
                        <div>
                          <p className="text-sm font-bold">{item.name}</p>
                          <p className={`text-[10px] uppercase font-black tracking-widest ${isConnected ? 'text-emerald-500' : 'text-text-muted'}`}>
                            {isConnected ? 'Connected' : 'Disconnected'}
                          </p>
                        </div>
                      </div>
                      <button 
                        onClick={() => toggleSwitch(item.key)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${isConnected ? 'bg-red-50 text-red-500 hover:bg-red-100 dark:bg-red-900/20 dark:hover:bg-red-900/40' : 'bg-bg-base text-primary shadow-sm hover:shadow-md border border-gray-200 dark:border-gray-700'}`}
                      >
                        {isConnected ? 'Disconnect' : 'Connect'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;
