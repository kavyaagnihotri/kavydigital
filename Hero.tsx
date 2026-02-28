
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-8 pointer-events-none">
      <motion.div 
        animate={{ 
          paddingLeft: isScrolled ? '1.5rem' : '2rem',
          paddingRight: isScrolled ? '1.5rem' : '2rem',
          backgroundColor: isScrolled ? 'rgba(5, 5, 5, 0.7)' : 'rgba(5, 5, 5, 0.4)',
        }}
        className="flex items-center gap-10 px-8 py-4 glass-card rounded-2xl pointer-events-auto shadow-2xl backdrop-blur-xl border-white/5 transition-all duration-500"
      >
        <a href="#home" className="text-[11px] font-black uppercase tracking-[0.2em] hover:text-indigo-400 transition-colors">Home</a>
        <a href="#projects" className="text-[11px] font-black uppercase tracking-[0.2em] hover:text-indigo-400 transition-colors">Projects</a>
        
        <div className="flex items-center gap-3">
          <div className="h-1 w-1 rounded-full bg-indigo-500 animate-pulse" />
          <span className="text-sm font-heading font-black tracking-tighter gradient-text uppercase">KAVY</span>
        </div>
        
        <a href="#about" className="text-[11px] font-black uppercase tracking-[0.2em] hover:text-indigo-400 transition-colors">About</a>
        <a href="#contact" className="text-[11px] font-black uppercase tracking-[0.2em] hover:text-indigo-400 transition-colors">Contact</a>
      </motion.div>
    </nav>
  );
};

export default Navbar;
