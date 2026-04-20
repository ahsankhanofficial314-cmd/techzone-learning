import { useContext, useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { RegionContext } from '../context/RegionContext';
import { Menu, X, ShieldCheck, LogOut, User, Trash2, Plus, Moon, Sun } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const { user, accounts, switchAccount, removeAccount, logout } = useContext(AuthContext);
  const { t } = useContext(RegionContext);
  const [isOpen, setIsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const navigate = useNavigate();

  // Dark Mode Logic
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

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    setIsProfileOpen(false);
    window.location.href = '/';
  };

  const handleSwitch = (index) => {
    switchAccount(index);
    setIsProfileOpen(false);
    setIsOpen(false);
  };

  const handleRemoveAccount = (e, email) => {
    e.stopPropagation();
    removeAccount(email);
  };

  const navLinks = [
    { to: '/courses', label: t('courses') },
    { to: '/students', label: t('students') },
    { to: '/about', label: t('about') },
    { to: '/contact', label: t('contact') },
  ];

  const otherAccounts = (accounts || []).filter(acc => acc?.user?.email && acc.user.email !== user?.email);

  return (
    <nav className="fixed w-full z-50 transition-all duration-300 glass backdrop-blur-lg border-b border-primary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">

          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 sm:space-x-3 group">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-1.5 sm:space-x-2"
            >
              <img src="/logo.png" alt="Techzone-Learning Logo" className="h-8 sm:h-12 w-auto object-contain drop-shadow-md" />
              <div className="flex flex-col">
                <span className="text-base sm:text-xl font-bold tracking-tight uppercase leading-none text-text-main group-hover:text-primary transition-colors">Techzone</span>
                <span className="text-[8px] sm:text-[10px] font-bold text-secondary uppercase tracking-widest truncate max-w-[100px] sm:max-w-none">Global Excellence</span>
              </div>
            </motion.div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className="text-text-main hover:text-primary transition-colors font-medium"
              >
                {link.label}
              </Link>
            ))}

            {/* Theme Toggle */}
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-bg-alt/80 transition-all text-text-muted hover:text-primary"
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {user ? (
              <div className="flex items-center space-x-3 border-l border-primary/10 pl-6">
                {/* User Profile Dropdown */}
                <div className="relative">
                  <button 
                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                    className="flex items-center gap-3 hover:bg-bg-alt/80 p-1.5 pr-4 rounded-full transition-all border border-transparent hover:border-gray-200 dark:hover:border-gray-800"
                  >
                    <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-white font-bold text-sm shadow-md ring-2 ring-primary/30">
                      {user?.name?.charAt(0).toUpperCase() || 'U'}
                    </div>
                    <div className="hidden lg:flex flex-col text-left">
                      <span className="text-[10px] font-bold text-secondary uppercase tracking-[0.1em]">Logged in as</span>
                      <span className="text-sm font-bold text-text-main leading-tight">{user.name}</span>
                    </div>
                  </button>

                  <AnimatePresence>
                    {isProfileOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        className="absolute right-0 mt-3 w-72 rounded-2xl bg-bg-base border border-gray-100 dark:border-gray-800 shadow-2xl overflow-hidden z-50 py-2"
                      >
                        <div className="px-5 py-3 border-b border-gray-100 dark:border-gray-800">
                          <p className="text-xs font-bold text-primary uppercase tracking-widest mb-1">Active Account</p>
                          <p className="text-sm font-bold text-text-main">{user.name}</p>
                          <p className="text-[10px] text-text-muted">{user.email}</p>
                        </div>

                        {otherAccounts.length > 0 && (
                          <div className="px-2 py-2 space-y-1">
                            <p className="px-3 text-[9px] font-bold text-text-muted uppercase tracking-[0.2em] mb-1 mt-1">Switch Account</p>
                            {otherAccounts.map((acc) => (
                              <div key={acc.user.email} className="group flex items-center justify-between px-3 py-2 rounded-xl hover:bg-bg-alt transition-colors cursor-pointer"
                                onClick={() => handleSwitch(accounts.indexOf(acc))}
                              >
                                <div className="flex items-center gap-3">
                                  <div className="w-7 h-7 rounded-full bg-secondary text-white flex items-center justify-center text-[10px] font-bold">
                                    {acc?.user?.name?.charAt(0).toUpperCase() || 'U'}
                                  </div>
                                  <div className="flex flex-col">
                                    <span className="text-xs font-bold text-text-main">{acc.user.name}</span>
                                    <span className="text-[9px] text-text-muted">{acc.user.email}</span>
                                  </div>
                                </div>
                                <button 
                                  onClick={(e) => handleRemoveAccount(e, acc.user.email)}
                                  className="p-1.5 text-text-muted hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                                >
                                  <Trash2 size={12} />
                                </button>
                              </div>
                            ))}
                          </div>
                        )}

                        <div className="p-2 space-y-1">
                          <Link
                            to="/admin"
                            onClick={() => setIsProfileOpen(false)}
                            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-text-main hover:bg-bg-alt transition-colors"
                          >
                            <ShieldCheck size={18} className="text-primary" />
                            Admin Panel
                          </Link>
                          <Link
                            to="/login"
                            onClick={() => setIsProfileOpen(false)}
                            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-text-main hover:bg-bg-alt transition-colors"
                          >
                            <Plus size={18} className="text-secondary" />
                            Add Another Account
                          </Link>
                        </div>
                        <div className="mx-2 mt-2 pt-2 border-t border-gray-100 dark:border-gray-800">
                           <button
                             onClick={handleLogout}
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
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link
                  to="/login"
                  className="text-text-main font-bold text-sm hover:text-primary transition-colors uppercase tracking-widest"
                >
                  {t('login')}
                </Link>
                <Link
                  to="/register"
                  className="btn-primary text-sm uppercase tracking-widest shadow-md"
                >
                  {t('register')}
                </Link>
              </div>
            )}
          </div>

          {/* Mobile toggle */}
          <div className="md:hidden flex items-center space-x-3">
            {/* Theme Toggle Mobile */}
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-bg-alt/80 transition-all text-text-muted hover:text-primary"
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            {user && (
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold text-sm shadow-sm ring-2 ring-primary/20">
                {user.name?.charAt(0).toUpperCase() || 'U'}
              </div>
            )}
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={24} className="text-text-main" /> : <Menu size={24} className="text-text-main" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden px-4 pt-2 pb-6 space-y-2 bg-bg-base text-text-main shadow-xl border-t border-primary/10"
          >
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2.5 rounded-xl hover:bg-primary/10 hover:text-primary font-medium transition-colors"
              >
                {link.label}
              </Link>
            ))}

            <div className="pt-2 border-t border-primary/10 space-y-2">
              {user ? (
                <>
                  <div className="px-3 py-3">
                    <p className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] mb-2">My Accounts</p>
                    <div className="space-y-2">
                       {accounts.map((acc, idx) => (
                         <div 
                          key={acc.user.email} 
                          className={`flex items-center justify-between p-3 rounded-xl border ${acc.user.email === user.email ? 'bg-primary/5 border-primary/20' : 'bg-bg-alt border-transparent'}`}
                          onClick={() => handleSwitch(idx)}
                         >
                           <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-xs ${acc.user.email === user.email ? 'bg-primary' : 'bg-secondary'}`}>
                              {acc.user.name.charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <p className="text-xs font-bold text-text-main">{acc.user.name}</p>
                              <p className="text-[9px] text-text-muted">{acc.user.email}</p>
                            </div>
                           </div>
                           {acc.user.email !== user.email && (
                             <button onClick={(e) => handleRemoveAccount(e, acc.user.email)} className="text-text-muted p-1">
                               <Trash2 size={14} />
                             </button>
                           )}
                         </div>
                       ))}
                       <Link to="/login" onClick={() => setIsOpen(false)} className="flex items-center gap-3 p-3 rounded-xl border border-dashed border-primary/30 text-primary">
                          <Plus size={16} />
                          <span className="text-xs font-bold uppercase tracking-widest">Login to another account</span>
                       </Link>
                    </div>
                  </div>
                  
                  <Link
                    to="/admin"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-3 p-3 rounded-xl bg-bg-alt text-sm font-bold text-text-main"
                  >
                    <ShieldCheck size={18} className="text-primary" />
                    Admin Panel
                  </Link>
                  
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 w-full px-3 py-3 text-red-500 hover:bg-red-50 rounded-xl font-bold text-sm"
                  >
                    <LogOut size={18} />
                    Logout All Access
                  </button>
                </>
              ) : (
                <div className="grid grid-cols-1 gap-2 p-2">
                  <Link to="/login" onClick={() => setIsOpen(false)} className="btn-outline w-full text-center">{t('login')}</Link>
                  <Link to="/register" onClick={() => setIsOpen(false)} className="btn-primary w-full text-center">{t('register')}</Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
