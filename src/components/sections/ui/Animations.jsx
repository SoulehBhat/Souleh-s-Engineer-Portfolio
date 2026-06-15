import React from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

// --- PREMIUM MAGNETIC BUTTON ---
export const MagneticButton = ({ children, onClick, className, primary = false }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const springX = useSpring(x, { stiffness: 150, damping: 15, mass: 0.1 });
  const springY = useSpring(y, { stiffness: 150, damping: 15, mass: 0.1 });

  const handleMouse = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPos = (e.clientX - rect.left - rect.width / 2) * 0.15;
    const yPos = (e.clientY - rect.top - rect.height / 2) * 0.15;
    x.set(xPos);
    y.set(yPos);
  };

  return (
    <motion.button
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouse}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={`relative group overflow-hidden px-6 py-3 font-mono text-[10px] uppercase font-bold tracking-widest transition-colors duration-500 ${
        primary 
          ? 'bg-white text-black border border-transparent' 
          : 'bg-black/20 text-white border border-white/20'
      } ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-[150%] group-hover:translate-x-[150%] transition-transform duration-1000 ease-in-out" />
      
      {!primary && (
        <div className="absolute inset-0 border border-white/0 group-hover:border-[#00ffff]/30 transition-colors duration-500" />
      )}
      
      <span className="relative z-10 block group-hover:scale-[1.02] transition-transform duration-500 ease-out">
        {children}
      </span>
    </motion.button>
  );
};

// --- PREMIUM ILLUMINATED HEADING ---
export const PremiumHeading = ({ text, className }) => {
  return (
    <span className={`relative group inline-block cursor-default ${className}`}>
      <span className="relative z-10 bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-400 to-white bg-[length:200%_auto] bg-left group-hover:bg-right transition-all duration-1000 ease-out group-hover:tracking-wide">
        {text}
      </span>
      <span className="absolute left-0 -bottom-2 w-0 h-[1px] bg-gradient-to-r from-[#00ffff] to-transparent group-hover:w-full transition-all duration-700 ease-out opacity-0 group-hover:opacity-100" />
    </span>
  );
};