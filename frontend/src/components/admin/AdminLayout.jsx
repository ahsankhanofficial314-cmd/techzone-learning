import { useState, useContext } from 'react';
import { Outlet, useNavigate, useLocation, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { AuthContext } from '../../context/AuthContext';
import { LayoutDashboard, Users, BookOpen, Settings, LogOut, Menu, X, User, Home, Sun, Moon } from 'lucide-react';
import { useEffect } from 'react';

const AdminLayout = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // Dark Mode Logic (Sync with Navbar)
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem('theme') === 'dark' ||
      (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      document.body.classList.add('dark-mode');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      document.body.classList.remove('dark-mode');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  // TEMPORARY BYPASS: Allowing view without login for demo purposes
  const navLinks = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'Courses', path: '/admin/courses', icon: <BookOpen size={20} /> },
    { name: 'Users', path: '/admin/users', icon: <Users size={20} /> },
    { name: 'Settings', path: '/admin/settings', icon: <Settings size={20} /> },
  ];

  const currentPage = location.pathname.split('/').pop() || 'Dashboard';

  // Updated demo user to AHSAN
  const displayUser = user || { name: 'AHSAN', role: 'Super Admin' };

  return (
    <div className="flex h-screen bg-bg-alt overflow-hidden">

      {/* Mobile sidebar backdrop */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
          />
        )}
      </AnimatePresence>

      {/* ─── Sidebar ─── */}
      <aside
        className={`fixed md:static inset-y-0 left-0 z-50 w-64 bg-bg-base border-r border-gray-200 dark:border-gray-800 
          flex flex-col transition-transform duration-300 
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}
      >
        {/* Sidebar Header */}
        <div className="h-20 flex items-center justify-between px-6 border-b border-gray-200 dark:border-gray-800">
          <Link to="/" className="flex items-center gap-3 group">
            <motion.div
              whileHover={{ rotate: -5, scale: 1.05 }}
              className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shadow-sm"
            >
              <img src="/logo.png" alt="TZ" className="w-7 h-7 object-contain" />
            </motion.div>
            <div className="flex flex-col">
              <h1 className="text-xl font-black text-primary tracking-tighter uppercase leading-none group-hover:text-secondary transition-colors">TECHZONE</h1>
              <span className="text-[8px] font-bold text-text-muted uppercase tracking-[0.2em]">Global Admin</span>
            </div>
          </Link>
          <button className="md:hidden p-1 bg-bg-alt rounded-lg" onClick={() => setSidebarOpen(false)}>
            <X size={20} className="text-text-muted" />
          </button>
        </div>

        {/* Nav Links */}
        <div className="p-4 flex-1 overflow-y-auto space-y-1">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path ||
              (link.path === '/admin/dashboard' && location.pathname === '/admin');
            return (
              <button
                key={link.path}
                onClick={() => { navigate(link.path); setSidebarOpen(false); }}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl font-semibold transition-all duration-200 text-sm ${isActive
                  ? 'bg-primary text-white shadow-md shadow-primary/30'
                  : 'text-text-muted hover:bg-primary/10 hover:text-primary'
                  }`}
              >
                {link.icon}
                <span>{link.name}</span>
              </button>
            );
          })}
        </div>

        {/* Sidebar Footer - User Info + Logout */}
        <div className="p-4 border-t border-gray-200 dark:border-gray-800 space-y-3">
          <div className="flex items-center gap-3 px-2">
            <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-white font-bold text-sm shadow ring-2 ring-primary/20">
              {displayUser.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="text-sm font-bold text-text-main leading-none">{displayUser.name}</p>
              <p className="text-[10px] text-secondary uppercase tracking-widest font-bold mt-0.5">{displayUser.role}</p>
            </div>
          </div>
          <button
            onClick={() => { logout(); window.location.href = '/'; }}
            className="w-full flex items-center space-x-3 px-4 py-2.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl font-semibold transition-colors text-sm"
          >
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* ─── Main Content ─── */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">

        {/* Top Header */}
        <header className="h-16 flex items-center justify-between pl-8 pr-4 sm:pl-12 sm:pr-6 bg-bg-base border-b border-gray-200 dark:border-gray-800 shrink-0">
          <div className="flex items-center gap-4">
            {/* Mobile menu toggle */}
            <button
              className="md:hidden p-1.5 rounded-lg hover:bg-bg-alt transition-colors"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={22} className="text-text-muted" />
            </button>
            <div>
              <h2 
                className="text-lg font-bold"
                style={{ color: isDark ? 'white' : 'black' }}
              >
                {currentPage === 'dashboard' || currentPage === 'admin' ? 'Dashboard Overview' : currentPage.charAt(0).toUpperCase() + currentPage.slice(1)}
              </h2>
              <p 
                className="text-xs hidden sm:block"
                style={{ color: isDark ? '#94a3b8' : 'black' }}
              >
                TECHZONE Admin Panel
              </p>
            </div>
          </div>

          {/* Right: Theme Toggle + Profile Dropdown */}
          <div className="flex items-center gap-2 sm:gap-4 relative">

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 sm:p-2.5 rounded-full hover:bg-bg-alt/80 transition-all text-text-muted hover:text-primary border border-transparent hover:border-gray-200 dark:hover:border-gray-800"
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <button
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex items-center gap-3 hover:bg-bg-alt p-1.5 sm:pl-3 rounded-full transition-all border border-transparent hover:border-gray-200 dark:hover:border-gray-800 text-left focus:outline-none"
            >
              <div className="hidden sm:flex flex-col items-end">
                <p className="text-sm font-bold text-text-main leading-none">{displayUser.name}</p>
                <p className="text-[10px] text-secondary uppercase tracking-widest font-bold mt-0.5">{displayUser.role}</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-sm shadow-md ring-2 ring-primary/30 shrink-0">
                {displayUser.name.charAt(0).toUpperCase()}
              </div>
            </button>

            <AnimatePresence>
              {isProfileOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 top-[110%] w-64 rounded-2xl bg-bg-base border border-gray-100 dark:border-gray-800 shadow-2xl overflow-hidden z-50 text-left"
                >
                  <div className="px-5 py-4 bg-bg-alt/50 border-b border-gray-100 dark:border-gray-800">
                    <p className="text-sm font-bold text-text-main">{displayUser.name}</p>
                    <p className="text-xs text-text-muted mt-0.5">{displayUser.email || 'superadmin@techzone.edu'}</p>
                  </div>
                  <div className="p-2 space-y-1">
                    <button
                      onClick={() => {
                        setIsProfileOpen(false);
                        navigate('/');
                      }}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-text-main hover:bg-bg-alt transition-colors"
                    >
                      <Home size={18} className="text-primary" />
                      Back to Website
                    </button>
                    <button
                      onClick={() => {
                        setIsProfileOpen(false);
                        navigate('/login');
                      }}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-text-main hover:bg-bg-alt transition-colors"
                    >
                      <User size={18} className="text-secondary" />
                      Switch Account
                    </button>
                  </div>
                  <div className="p-2 border-t border-gray-100 dark:border-gray-800">
                    <button
                      onClick={() => { logout(); window.location.href = '/'; }}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-bold text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
                    >
                      <LogOut size={18} />
                      Log Out
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-bg-alt p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
