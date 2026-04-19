import { useState, useContext } from 'react';
import { RegionContext } from '../context/RegionContext';
import { Link } from 'react-router-dom';
import { GraduationCap, Mail, Phone, MapPin, Globe, ArrowRight, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Custom SVG Icons for brands not found in the current lucide-react version
const Linkedin = ({ size = 24, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Twitter = ({ size = 24, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const Youtube = ({ size = 24, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 2-2 68.44 68.44 0 0 1 15 0 2 2 0 0 1 2 2 24.12 24.12 0 0 1 0 10 2 2 0 0 1-2 2 68.44 68.44 0 0 1-15 0 2 2 0 0 1-2-2Z" />
    <path d="m9.75 15.02 5.75-3.02-5.75-3.02v6.04Z" />
  </svg>
);


const Footer = () => {
  const [showRegions, setShowRegions] = useState(false);
  const { selectedRegion, setSelectedRegion, t } = useContext(RegionContext);
  
  const regions = [
    { country: 'United Kingdom', language: 'English (UK)' },
    { country: 'United States', language: 'English (US)' },
    { country: 'Canada', language: 'English (CA)' },
    { country: 'Australia', language: 'English (AU)' },
    { country: 'Spain', language: 'Español' },
    { country: 'France', language: 'Français' },
    { country: 'Germany', language: 'Deutsch' },
    { country: 'United Arab Emirates', language: 'العربية' },
    { country: 'India', language: 'English (IN)' },
    { country: 'China', language: '中文' },
    { country: 'Japan', language: '日本語' },
    { country: 'South Korea', language: '한국어' }
  ];
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white pt-20 pb-10 border-t-8 border-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="flex items-center space-x-3">
                <motion.div 
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  className="bg-white p-1.5 rounded-xl shadow-xl transition-all h-14 w-14 flex items-center justify-center ring-4 ring-white/10"
                >
                  <img src="/logo.png" alt="Techzone-Learning Logo" className="max-h-full max-w-full object-contain" />
                </motion.div>
                <div className="flex flex-col">
                  <span className="text-2xl font-black tracking-tighter uppercase leading-none drop-shadow-md text-white group-hover:text-secondary transition-colors">Techzone</span>
                  <span className="text-[10px] font-bold text-white/60 uppercase tracking-[0.2em] mt-1">Global Excellence</span>
                </div>
              </div>
            </Link>
            <p className="text-white/80 text-sm leading-relaxed">
              Leading the way in international education by providing rigorous academic standards and globally recognized qualifications for the next generation.
            </p>
            <div className="relative">
              <div 
                className="flex space-x-2 sm:space-x-4 cursor-pointer group"
                onClick={() => setShowRegions(!showRegions)}
              >
                 <div className="p-2 border border-white/20 group-hover:bg-bg-base/10 group-hover:text-white transition-all flex items-center justify-center rounded-sm">
                    <Globe size={18} />
                 </div>
                 <div className="p-2 border border-white/20 group-hover:bg-bg-base/10 group-hover:text-white transition-all text-xs font-bold flex items-center px-4 rounded-sm space-x-2">
                    <span>{selectedRegion.language.toUpperCase()}</span>
                    <ChevronUp size={14} className={`transition-transform duration-300 ${showRegions ? 'rotate-180' : ''}`} />
                 </div>
              </div>
              
              {showRegions && (
                <div className="absolute bottom-16 left-0 w-[280px] sm:w-72 bg-bg-base rounded-lg shadow-2xl z-50 overflow-hidden border border-gray-100 flex flex-col mb-2 origin-bottom animate-in fade-in slide-in-from-bottom-2 duration-200">
                  <div className="p-4 bg-bg-alt border-b border-gray-100 flex justify-between items-center">
                    <span className="font-bold text-text-main text-xs sm:text-sm uppercase tracking-wider">Select Region</span>
                  </div>
                  <div className="max-h-60 overflow-y-auto overflow-x-hidden">
                    {regions.map((region, idx) => (
                      <div 
                        key={idx}
                        className={`px-4 py-3 cursor-pointer flex justify-between items-center text-xs sm:text-sm transition-all border-b border-gray-50 last:border-0 hover:bg-bg-alt ${selectedRegion.country === region.country ? 'bg-bg-alt border-l-4 border-l-primary' : 'border-l-4 border-l-transparent'}`}
                        onClick={() => {
                          setSelectedRegion(region);
                          setShowRegions(false);
                        }}
                      >
                        <span className={`font-semibold ${selectedRegion.country === region.country ? 'text-primary' : 'text-text-main'}`}>{region.country}</span>
                        <span className="text-text-muted text-[10px] sm:text-xs">{region.language}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-emerald-400 font-black uppercase tracking-[0.2em] text-sm mb-8 drop-shadow-sm">Qualifications</h4>
            <ul className="space-y-4 text-sm text-blue-100 font-medium">
              <li><Link to="/courses" className="hover:text-white flex items-center group"><ArrowRight size={14} className="mr-2 opacity-0 group-hover:opacity-100 transition-all -ml-6 group-hover:ml-0" /> International GCSEs</Link></li>
              <li><Link to="/courses" className="hover:text-white flex items-center group"><ArrowRight size={14} className="mr-2 opacity-0 group-hover:opacity-100 transition-all -ml-6 group-hover:ml-0" /> AS & A-levels</Link></li>
              <li><Link to="/courses" className="hover:text-white flex items-center group"><ArrowRight size={14} className="mr-2 opacity-0 group-hover:opacity-100 transition-all -ml-6 group-hover:ml-0" /> Vocational Training</Link></li>
              <li><Link to="/courses" className="hover:text-white flex items-center group"><ArrowRight size={14} className="mr-2 opacity-0 group-hover:opacity-100 transition-all -ml-6 group-hover:ml-0" /> Professional Diplomas</Link></li>
            </ul>
          </div>

          {/* Institutional Links */}
          <div>
            <h4 className="text-emerald-400 font-black uppercase tracking-[0.2em] text-sm mb-8 drop-shadow-sm">Institutional</h4>
            <ul className="space-y-4 text-sm text-blue-100 font-medium">
              <li><Link to="/about" className="hover:text-white flex items-center group"><ArrowRight size={14} className="mr-2 opacity-0 group-hover:opacity-100 transition-all -ml-6 group-hover:ml-0" /> About Techzone</Link></li>
              <li><Link to="/contact" className="hover:text-white flex items-center group"><ArrowRight size={14} className="mr-2 opacity-0 group-hover:opacity-100 transition-all -ml-6 group-hover:ml-0" /> Find a Center</Link></li>
              <li><Link to="/students" className="hover:text-white flex items-center group"><ArrowRight size={14} className="mr-2 opacity-0 group-hover:opacity-100 transition-all -ml-6 group-hover:ml-0" /> Student Success</Link></li>
              <li><Link to="/login" className="hover:text-white flex items-center group"><ArrowRight size={14} className="mr-2 opacity-0 group-hover:opacity-100 transition-all -ml-6 group-hover:ml-0" /> Online Room (Login)</Link></li>
            </ul>
          </div>

          {/* Contact Details & Social */}
          <div className="space-y-8">
            <div>
              <h4 className="text-emerald-400 font-black uppercase tracking-[0.2em] text-sm mb-8 drop-shadow-sm">Connect</h4>
              <ul className="space-y-6 text-sm text-blue-100">
                <li className="flex items-start space-x-3">
                  <MapPin className="text-secondary flex-shrink-0" size={18} />
                  <span>124 Oxford Street, Academic Quarter, London, UK</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Phone className="text-secondary flex-shrink-0" size={18} />
                  <span>+44 20 8123 4567</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Mail className="text-secondary flex-shrink-0" size={18} />
                  <span>support@techzone-learning.org</span>
                </li>
              </ul>
            </div>
            
            <div className="pt-4">
              <h5 className="text-white text-[10px] font-bold uppercase tracking-widest mb-4 opacity-70">Follow Us Globally</h5>
              <div className="flex space-x-4">
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-white/5 border border-white/10 rounded-sm hover:bg-secondary hover:text-white transition-all transform hover:-translate-y-1">
                  <Linkedin size={18} />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-white/5 border border-white/10 rounded-sm hover:bg-secondary hover:text-white transition-all transform hover:-translate-y-1">
                  <Twitter size={18} />
                </a>
                <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-white/5 border border-white/10 rounded-sm hover:bg-secondary hover:text-white transition-all transform hover:-translate-y-1">
                  <Youtube size={18} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Legal Bottom Bar */}
        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-white/80 font-bold uppercase tracking-widest text-center md:text-left">
            © {currentYear} Techzone-Learning Platform. <br className="md:hidden" />
            Part of the Global Academic Network.
          </p>
          <div className="flex space-x-8 text-[10px] font-bold uppercase tracking-[0.2em] text-white/90">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Accessibility</a>
            <a href="#" className="hover:text-white">Legal Information</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
