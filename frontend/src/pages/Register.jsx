import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AuthContext } from '../context/AuthContext';
import { User, Mail, Lock, GraduationCap, Eye, EyeOff } from 'lucide-react';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(name, email, password);
      // Success feedback
      const successToast = document.createElement('div');
      successToast.className = 'fixed top-4 right-4 bg-primary text-white px-6 py-3 rounded-sm shadow-2xl z-[9999] font-bold uppercase tracking-widest text-xs animate-bounce';
      successToast.innerText = 'Account Registered Successfully!';
      document.body.appendChild(successToast);
      
      setTimeout(() => {
        successToast.remove();
        navigate('/');
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please verify your details.');
    }
  };

  return (
    <div className="pt-28 pb-20 px-4 flex justify-center items-center min-h-screen bg-bg-alt text-text-main">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card-base max-w-md w-full p-10 border-t-8 border-secondary shadow-2xl"
      >
        <div className="text-center mb-10">
          <Link to="/" className="inline-flex flex-col items-center group mb-8">
            <motion.div 
              whileHover={{ scale: 1.1, rotate: -5 }}
              whileTap={{ scale: 0.9 }}
              className="bg-white p-3 rounded-2xl shadow-xl mb-4 border border-gray-100 dark:border-gray-800"
            >
              <img src="/logo.png" alt="Techzone Logo" className="w-12 h-12 object-contain" />
            </motion.div>
            <h1 className="text-2xl font-black text-primary tracking-tighter uppercase group-hover:text-secondary transition-colors">Techzone</h1>
          </Link>
          <h2 className="text-xl font-bold uppercase tracking-widest text-text-main">Student Registration</h2>
          <p className="text-text-muted mt-2 text-[10px] font-bold uppercase tracking-[0.2em] opacity-70 border-t border-secondary/10 pt-4 mx-10">Join the Techzone-Learning academic network</p>
        </div>

        {error && (
          <div className="bg-red-500/10 text-red-500 p-4 border-l-4 border-red-500 mb-8 text-xs font-bold uppercase tracking-widest">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-primary uppercase tracking-widest ml-1">Full Academic Name</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <User className="h-4 w-4 text-secondary" />
              </div>
              <input 
                type="text" 
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input-base pl-11 py-3.5 text-sm font-medium"
                placeholder="John Doe"
              />
            </div>
          </div>

          <div className="space-y-1">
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
                className="input-base pl-11 py-3.5 text-sm font-medium"
                placeholder="university@domain.com"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-primary uppercase tracking-widest ml-1">Security Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Lock className="h-4 w-4 text-secondary" />
              </div>
              <input 
                type={showPassword ? "text" : "password"} 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-base pl-11 pr-11 py-3.5 text-sm font-medium"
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

          <div className="pt-4">
            <button 
              type="submit" 
              className="btn-secondary w-full py-4 text-sm uppercase tracking-[0.2em] shadow-xl"
            >
              CREATE ACADEMIC ACCOUNT
            </button>
          </div>
        </form>

        <p className="mt-8 text-center text-[10px] font-bold uppercase tracking-widest text-text-muted">
          Already registered?{' '}
          <Link to="/login" className="text-secondary hover:text-primary transition-colors border-b border-secondary">
            Sign in here
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Register;
