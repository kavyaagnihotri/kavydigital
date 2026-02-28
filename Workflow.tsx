
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Twitter, Github, Instagram, Mail, CheckCircle2, Loader2 } from 'lucide-react';
import { SOCIALS } from '../constants';

const Contact: React.FC = () => {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    
    const formData = new FormData(e.currentTarget);
    
    // Add a default subject for the email
    formData.append('_subject', `New Lead: ${formData.get('name')} from Portfolio`);

    try {
      // Using direct email submission via Formspree. 
      // NOTE: On the first submission, check your email (kavyaagnihotri47@gmail.com) 
      // to confirm the connection from Formspree.
      const response = await fetch(`https://formspree.io/${SOCIALS.email}`, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        setStatus('success');
        (e.target as HTMLFormElement).reset();
        // Reset status to idle after 5 seconds to allow another message
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        const data = await response.json();
        console.error('Formspree Error:', data);
        setStatus('error');
      }
    } catch (error) {
      console.error('Submission Error:', error);
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-32 px-4 bg-[#050505]">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-20">
          <div>
            <h2 className="text-4xl font-heading font-extrabold mb-6 tracking-tighter">Let's Build the <span className="ai-gradient bg-clip-text text-transparent">Future.</span></h2>
            <p className="text-zinc-400 mb-10 text-lg leading-relaxed max-w-md">
              Always open to discussing agentic infrastructure, rapid product iteration, and algorithmic distribution strategies.
            </p>

            <div className="space-y-6">
              <a href={`mailto:${SOCIALS.email}`} className="flex items-center gap-4 text-zinc-300 hover:text-white transition-colors group">
                <div className="p-3 glass-card rounded-xl group-hover:bg-indigo-500/10 transition-colors">
                  <Mail size={20} className="text-indigo-400" />
                </div>
                {SOCIALS.email}
              </a>
              <div className="flex gap-4">
                <a 
                  href={SOCIALS.twitter} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-5 glass-card rounded-2xl hover:bg-white/5 hover:-translate-y-1 transition-all text-zinc-400 hover:text-sky-400"
                >
                  <Twitter size={24} />
                </a>
                <a 
                  href={SOCIALS.github} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-5 glass-card rounded-2xl hover:bg-white/5 hover:-translate-y-1 transition-all text-zinc-400 hover:text-white"
                >
                  <Github size={24} />
                </a>
                <a 
                  href={SOCIALS.instagram} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-5 glass-card rounded-2xl hover:bg-white/5 hover:-translate-y-1 transition-all text-zinc-400 hover:text-pink-500"
                >
                  <Instagram size={24} />
                </a>
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-10 rounded-[2.5rem] border-white/10 shadow-2xl relative"
          >
            <div className="absolute top-0 right-10 -translate-y-1/2 px-4 py-1.5 rounded-full bg-indigo-500 text-[10px] font-mono font-black uppercase tracking-widest shadow-lg">
              Priority Channel
            </div>
            
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-mono text-zinc-500 uppercase font-bold tracking-widest">Identity</label>
                  <input 
                    name="name"
                    required
                    type="text" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 outline-none focus:border-indigo-500 focus:bg-white/[0.08] transition-all" 
                    placeholder="Founder / Collaborator" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-mono text-zinc-500 uppercase font-bold tracking-widest">Protocol</label>
                  <input 
                    name="email"
                    required
                    type="email" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 outline-none focus:border-indigo-500 focus:bg-white/[0.08] transition-all" 
                    placeholder="email@nexus.com" 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-mono text-zinc-500 uppercase font-bold tracking-widest">Objective</label>
                <select 
                  name="objective"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 outline-none focus:border-indigo-500 focus:bg-white/[0.08] transition-all appearance-none cursor-pointer text-white"
                >
                  <option className="bg-[#050505]">Strategic Collaboration</option>
                  <option className="bg-[#050505]">Product Architecture</option>
                  <option className="bg-[#050505]">General Inquiry</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-mono text-zinc-500 uppercase font-bold tracking-widest">Transmission</label>
                <textarea 
                  name="message"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 outline-none focus:border-indigo-500 focus:bg-white/[0.08] transition-all min-h-[150px] resize-none" 
                  placeholder="Detail your proposition..."
                ></textarea>
              </div>
              
              <button 
                type="submit"
                disabled={status === 'submitting' || status === 'success'}
                className={`w-full py-5 text-white font-black uppercase text-xs tracking-widest rounded-xl flex items-center justify-center gap-3 transition-all duration-300 shadow-2xl ${
                  status === 'success' ? 'bg-emerald-500 shadow-emerald-500/20' : 
                  status === 'error' ? 'bg-rose-500 shadow-rose-500/20' : 
                  'ai-gradient shadow-indigo-500/20 hover:scale-[1.02] active:scale-95'
                }`}
              >
                {status === 'idle' && <>Execute Transmission <Send size={16} /></>}
                {status === 'submitting' && <>Initiating Link... <Loader2 size={16} className="animate-spin" /></>}
                {status === 'success' && <>Transmission Complete <CheckCircle2 size={16} /></>}
                {status === 'error' && <>Transmission Failed. Try Again.</>}
              </button>

              <AnimatePresence>
                {status === 'success' && (
                  <motion.p 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-center text-xs text-emerald-400 font-mono mt-4"
                  >
                    Confirmed. I'll get back to you shortly.
                  </motion.p>
                )}
                {status === 'error' && (
                  <motion.p 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-center text-xs text-rose-400 font-mono mt-4"
                  >
                    Check connection or use the direct email link.
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
