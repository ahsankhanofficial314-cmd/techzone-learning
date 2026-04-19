import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AuthContext } from '../context/AuthContext';
import { Lock, Mail, GraduationCap, Trash2, Eye, EyeOff, User as UserIcon } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const { login, accounts, switchAccount, removeAccount } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      showSuccess();
    } catch (err) {
      setError(err.response?.data?.message || 'Academic credential verification failed.');
    }
  };

  const handleSwitch = (index) => {
    switchAccount(index);
    showSuccess();
  };

  const showSuccess = () => {
    const successToast = document.createElement('div');
    successToast.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-sm shadow-2xl z-[9999] font-bold uppercase tracking-widest text-xs animate-bounce';
    successToast.innerText = 'Login Successful!';
    document.body.appendChild(successToast);

    setTimeout(() => {
      successToast.remove();
      navigate('/');
    }, 1500);
  };

  return (
    <div className="pt-28 pb-20 px-4 flex justify-center items-center min-h-screen bg-bg-alt text-text-main">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card-base max-w-md w-full p-10 border-t-8 border-primary shadow-2xl"
      >
        <div className="text-center mb-10">
          <Link to="/" className="inline-flex flex-col items-center group mb-8">
            <motion.div 
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              className="bg-white p-3 rounded-2xl shadow-xl mb-4 border border-gray-100 dark:border-gray-800"
            >
              <img src="/logo.png" alt="Techzone Logo" className="w-12 h-12 object-contain" />
            </motion.div>
            <h1 className="text-2xl font-black text-primary tracking-tighter uppercase group-hover:text-secondary transition-colors">Techzone</h1>
          </Link>
          <h2 className="text-xl font-bold uppercase tracking-widest text-text-main">Academic Login</h2>
          <p className="text-text-muted mt-2 text-[10px] font-bold uppercase tracking-[0.2em] opacity-70 border-t border-primary/10 pt-4 mx-10">Access your qualifications & resources</p>
        </div>

        {accounts.length > 0 && (
          <div className="mb-10 space-y-4">
            <h3 className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] mb-4 border-b border-primary/10 pb-2">Recently Active Accounts</h3>
            <div className="space-y-3">
              {accounts.map((acc, idx) => (
                <div key={acc.user.email} className="flex items-center justify-between p-3 bg-bg-base border border-primary/5 hover:border-secondary transition-all group">
                  <button 
                    onClick={() => handleSwitch(idx)}
                    className="flex items-center gap-3 flex-1 text-left"
                  >
                    <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
                      <UserIcon size={16} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-primary uppercase tracking-wide">{acc.user.name}</p>
                      <p className="text-[9px] text-text-muted">{acc.user.email}</p>
                    </div>
                  </button>
                  <button 
                    onClick={() => removeAccount(acc.user.email)}
                    className="p-2 text-text-muted hover:text-red-500 transition-colors"
                    title="Remove Account"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-4 py-2">
              <div className="h-px bg-primary/10 flex-1"></div>
              <span className="text-[9px] font-bold text-text-muted uppercase">OR</span>
              <div className="h-px bg-primary/10 flex-1"></div>
            </div>
          </div>
        )}

        {error && (
          <div className="bg-red-500/10 text-red-500 p-4 border-l-4 border-red-500 mb-8 text-xs font-bold uppercase tracking-widest">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-primary uppercase tracking-widest ml-1">Email Address</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Mail className="h-4 w-4 text-secondary" />
              </div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-base pl-11 py-4 text-sm font-medium"
                placeholder="university@domain.com"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold text-primary uppercase tracking-widest ml-1">Credential Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Lock className="h-4 w-4 text-secondary" />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-base pl-11 pr-11 py-4 text-sm font-medium"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-text-muted hover:text-primary transition-colors focus:outline-none"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="btn-primary w-full py-4 text-sm uppercase tracking-[0.2em] shadow-xl"
          >
            SIGN IN TO PORTAL
          </button>
        </form>

        <p className="mt-10 text-center text-[10px] font-bold uppercase tracking-widest text-text-muted">
          New Student?{' '}
          <Link to="/register" className="text-secondary hover:text-primary transition-colors border-b border-secondary">
            Apply for account
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
