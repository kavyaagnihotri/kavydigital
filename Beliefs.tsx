
import React from 'react';
import { motion } from 'framer-motion';
import { WORKFLOW } from '../constants';

const Workflow: React.FC = () => {
  return (
    <section className="py-32 px-4 bg-[#050505] overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-24">
          <p className="text-xs font-mono text-indigo-400 uppercase tracking-[0.4em] mb-4">The Protocol</p>
          <h2 className="text-5xl md:text-7xl font-heading font-black tracking-tighter mb-8">
            How I <span className="text-zinc-600 italic">Iterate.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-4 gap-8 relative">
          {/* Connector Line */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-y-1/2 z-0" />
          
          {WORKFLOW.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.15 }}
              viewport={{ once: true }}
              className="relative z-10 glass-card p-10 rounded-[2.5rem] flex flex-col items-center text-center group hover:-translate-y-4 transition-all duration-500"
            >
              <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-8 group-hover:bg-indigo-500/10 group-hover:border-indigo-500/20 transition-colors">
                {step.icon}
              </div>
              <h4 className="text-2xl font-heading font-bold mb-4">{step.title}</h4>
              <p className="text-sm text-zinc-500 leading-relaxed">{step.desc}</p>
              
              <div className="mt-8 text-[10px] font-mono text-zinc-700 font-bold uppercase tracking-widest">
                Phase 0{idx + 1}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Workflow;
