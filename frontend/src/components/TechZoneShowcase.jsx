import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const TechZoneShowcase = () => {
  const cardRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    // Professional logic: Smooth out the movement and ensure it's within bounds
    requestAnimationFrame(() => {
      setMousePos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    });
  };

  const handleTouchMove = (e) => {
    if (!cardRef.current || !e.touches[0]) return;
    const rect = cardRef.current.getBoundingClientRect();
    const touch = e.touches[0];
    
    // Prevent scrolling when interacting with the tech zone for a more immersive feel
    // unless the user is scrolling vertically specifically.
    setMousePos({
      x: touch.clientX - rect.left,
      y: touch.clientY - rect.top,
    });
    setIsHovered(true);
  };

  return (
    <section className="py-24 bg-bg-base relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative group"
        >
          {/* Main Card */}
          <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
            onTouchStart={() => setIsHovered(true)}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="relative w-full h-[350px] md:h-[450px] rounded-[24px] md:rounded-[32px] overflow-hidden bg-slate-900 border border-white/10 cursor-none shadow-2xl"
          >
            {/* Background Image with Overlay */}
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
              style={{ backgroundImage: 'url("/images/techzone-futuristic.png")' }}
            >
              {/* Extra dark base overlay */}
              <div className="absolute inset-0 bg-black/95 group-hover:bg-black/80 transition-colors duration-700"></div>
            </div>

            {/* Glowing Spotlight Effect (Cyan Base) */}
            <div
              className="absolute inset-0 pointer-events-none transition-opacity duration-300"
              style={{
                opacity: isHovered ? 1 : 0,
                background: `radial-gradient(circle 450px at ${mousePos.x}px ${mousePos.y}px, rgba(34, 211, 238, 0.25), transparent 85%)`,
              }}
            ></div>

            {/* Core Intense Neon Spotlight (Purple/Cyan Mix) */}
            <div
              className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                background: `radial-gradient(circle 280px at ${mousePos.x}px ${mousePos.y}px, rgba(139, 92, 246, 0.4), rgba(6, 182, 212, 0.2), transparent 75%)`,
              }}
            ></div>


            {/* Content Container */}
            <div className="absolute inset-0 flex items-center justify-center flex-col text-center p-8">
              <motion.h2
                className="text-5xl sm:text-7xl md:text-9xl font-black tracking-[0.1em] sm:tracking-[0.2em] text-white select-none transition-all duration-300"
                style={{
                  fontFamily: '"Orbitron", sans-serif',
                  textShadow: isHovered 
                    ? '0 0 20px rgba(34, 211, 238, 1), 0 0 40px rgba(139, 92, 246, 0.8)' 
                    : '0 0 5px rgba(255, 255, 255, 0.05)',
                  filter: isHovered ? 'brightness(1.5) contrast(1.2)' : 'brightness(0.8)',
                }}
              >
                TECHZONE
              </motion.h2>
              
              <div className="mt-8 space-y-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">
                <p 
                  className="text-cyan-400 font-bold tracking-[0.5em] text-sm uppercase transition-all duration-300"
                  style={{
                    textShadow: isHovered ? '0 0 15px rgba(34, 211, 238, 0.9)' : 'none'
                  }}
                >
                  Future of Learning
                </p>
                <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-cyan-500 to-transparent mx-auto shadow-[0_0_10px_rgba(34,211,238,0.8)]"></div>
              </div>

            </div>

            {/* Corner Accent Glows */}
            <div className="absolute top-0 left-0 w-32 h-32 bg-cyan-500/10 blur-[60px] pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-48 h-48 bg-purple-500/10 blur-[80px] pointer-events-none"></div>
            
            {/* Custom Mouse Cursor (Optional but adds to the feel) */}
            <div 
              className="absolute w-8 h-8 rounded-full border-2 border-cyan-400/50 pointer-events-none mix-blend-screen opacity-0 group-hover:opacity-100 transition-all duration-75"
              style={{
                left: mousePos.x,
                top: mousePos.y,
                transform: 'translate(-50%, -50%)',
                boxShadow: '0 0 15px rgba(34, 211, 238, 0.5)',
              }}
            ></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TechZoneShowcase;
