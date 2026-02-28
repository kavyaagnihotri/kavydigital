
import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Stats from './components/Stats';
import Skills from './components/Skills';
import Workflow from './components/Workflow';
import Beliefs from './components/Beliefs';
import Manifesto from './components/Manifesto';
import Contact from './components/Contact';
import { motion, useSpring, useMotionValue } from 'framer-motion';
import { Instagram, Github, Twitter } from 'lucide-react';
import { SOCIALS } from './constants';

const App: React.FC = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const spotX = useSpring(mouseX, springConfig);
  const spotY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="min-h-screen bg-[#050505] selection:bg-indigo-500/30 selection:text-white">
      {/* Interactive Spotlight Overlay */}
      <motion.div 
        style={{
          left: spotX,
          top: spotY,
          transform: 'translate(-50%, -50%)',
        }}
        className="fixed w-[800px] h-[800px] bg-indigo-500/10 rounded-full blur-[150px] pointer-events-none z-0 opacity-50"
      />

      <Navbar />
      
      <main className="relative z-10">
        <Hero />
        <Stats />
        <About />
        <Projects />
        <Workflow />
        <Beliefs />
        <Skills />
        <Manifesto />
        <Contact />
      </main>

      <footer className="py-20 px-4 border-t border-white/5 bg-[#050505] relative z-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="text-left space-y-4">
            <div>
              <h4 className="font-heading font-black tracking-tighter text-3xl gradient-text">KAVY.</h4>
              <p className="text-sm text-zinc-500 mt-1">Architecting the next generation of agency.</p>
            </div>
            <div className="flex gap-4 opacity-60 hover:opacity-100 transition-opacity">
              <a href={SOCIALS.github} target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white transition-colors">
                <Github size={20} />
              </a>
              <a href={SOCIALS.instagram} target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-pink-500 transition-colors">
                <Instagram size={20} />
              </a>
              <a href={SOCIALS.twitter} target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-sky-400 transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>
          
          <div className="flex flex-col md:items-end gap-2 text-zinc-500">
            <div className="text-sm">
              &copy; {new Date().getFullYear()} Kavy Agnihotri. Shipped with intent.
            </div>
            <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-700">
              kavyagnihotri.in // v3.2.0-founder
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
