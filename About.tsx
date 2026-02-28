
import React from 'react';
import { motion, Variants } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

const Hero: React.FC = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.8, 
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number] 
      }
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-20 overflow-hidden">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="text-center max-w-5xl z-10"
      >
        <motion.div variants={itemVariants} className="flex flex-col items-center mb-8">
           <div className="relative mb-6">
            <div className="absolute inset-0 bg-indigo-500 rounded-full blur-2xl opacity-20 animate-pulse" />
            <img 
              src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150&h=150" 
              alt="Kavy Agnihotri" 
              className="relative w-20 h-20 rounded-full border-2 border-white/10 p-1 object-cover grayscale hover:grayscale-0 transition-all duration-500"
            />
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/5 border border-indigo-500/10 backdrop-blur-sm">
            <Sparkles size={14} className="text-indigo-400" />
            <span className="text-[10px] font-mono font-bold text-indigo-300 uppercase tracking-widest">Building the Intelligent Layer</span>
          </div>
        </motion.div>
        
        <motion.h1 variants={itemVariants} className="text-6xl md:text-9xl font-heading font-extrabold tracking-tighter mb-8 leading-[0.9] md:leading-[0.85]">
          Engineering <span className="ai-gradient bg-clip-text text-transparent italic px-2">Agency.</span><br />
          Shipping <span className="text-zinc-600">Scale.</span>
        </motion.h1>
        
        <motion.p variants={itemVariants} className="text-lg md:text-2xl text-zinc-400 max-w-2xl mx-auto mb-12 leading-relaxed tracking-tight">
          Class 11 PCB student and AI builder. I operate at the intersection of biological blueprints and silicon systems.
        </motion.p>

        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <a 
            href="#projects" 
            className="group relative px-10 py-5 bg-white text-black font-bold rounded-2xl overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-white/10"
          >
            <span className="relative z-10 flex items-center gap-3 text-lg">
              Analyze Ships <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </a>
          <a 
            href="#contact" 
            className="group px-10 py-5 glass-card rounded-2xl font-bold border border-white/10 hover:border-white/20 transition-all hover:bg-white/5 text-lg"
          >
            Start Conversation
          </a>
        </motion.div>
      </motion.div>

      {/* Hero Background Accents */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-full pointer-events-none opacity-20">
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-white/10 to-transparent" />
        <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-white/10 to-transparent" />
      </div>
    </section>
  );
};

export default Hero;
