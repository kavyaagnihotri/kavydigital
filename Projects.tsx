
import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Cpu, Zap, History, Star } from 'lucide-react';

const About: React.FC = () => {
  const milestones = [
    { year: "2023", event: "Built Jarvis (v1)", detail: "First foray into autonomous agents and local LLM orchestration." },
    { year: "2024", event: "Med-Intel Beta", detail: "Applied RAG to medical education datasets for Class 11/12 students." },
    { year: "2024", event: "Distribution Breakthrough", detail: "Engineered a viral loop resulting in 100k+ organic views in 15 days." },
    { year: "Present", event: "Architecting Scale", detail: "Building a ecosystem of high-agency AI apps for specialized niches." }
  ];

  return (
    <section id="about" className="py-32 px-4 bg-[#080808]">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-20 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative z-10 aspect-[4/5] rounded-3xl overflow-hidden glass-card p-2 group shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800"
                alt="The Builder's Environment"
                className="w-full h-full object-cover rounded-2xl grayscale group-hover:grayscale-0 transition-all duration-700 opacity-60 group-hover:opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
            </div>
            
            <div className="absolute -bottom-6 -right-6 z-20 glass-card p-8 rounded-2xl shadow-2xl border-white/20 backdrop-blur-2xl">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <p className="text-sm font-mono text-indigo-400 uppercase tracking-widest">Operational</p>
              </div>
              <p className="text-xl font-bold">Shipping Intelligence.</p>
            </div>

            <div className="absolute -top-6 -left-6 z-0 w-32 h-32 bg-indigo-600/20 blur-3xl rounded-full" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-heading font-black mb-8 flex items-center gap-3 tracking-tighter uppercase">
              <Brain className="text-purple-500" /> 
              The Thesis
            </h2>
            <div className="space-y-6 text-zinc-400 leading-relaxed text-lg">
              <p>
                I am <span className="text-white font-medium">Kavy Agnihotri</span>. While most debate the philosophical constraints of AI, I spend my time engineering the plumbing that makes it useful.
              </p>
              <p>
                My background in <span className="text-indigo-400 font-medium tracking-tight">Biological Sciences (PCB)</span> gives me a unique lens on system architecture. Whether it's the cellular biology of a neuron or the latent space of a transformer, I am obsessed with how information is stored, retrieved, and acted upon.
              </p>
              <p>
                I view <span className="text-white italic">code as leverage</span> and <span className="text-white italic">distribution as a science</span>. My goal is to bridge the gap between abstract agentic intelligence and high-retention consumer products.
              </p>
              <p className="text-base text-zinc-500">
                I don't believe in "trying" to build. I believe in executing on hypotheses. My current focus is on **Agentic Workflows**—software that doesn't just wait for input, but proactively seeks to complete a goal.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 mt-12">
              <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors group">
                <Zap size={24} className="text-yellow-500 mb-4 group-hover:scale-110 transition-transform" />
                <h4 className="font-bold text-white text-xl tracking-tight">High Agency</h4>
                <p className="text-sm text-zinc-500 leading-relaxed">I build systems that solve problems autonomously, minimizing human oversight.</p>
              </div>
              <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors group">
                <Cpu size={24} className="text-indigo-500 mb-4 group-hover:scale-110 transition-transform" />
                <h4 className="font-bold text-white text-xl tracking-tight">Systematic Growth</h4>
                <p className="text-sm text-zinc-500 leading-relaxed">Integrating algorithmic distribution directly into the product lifecycle.</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Milestone Timeline Section */}
        <div className="mt-40 border-t border-white/5 pt-20">
          <div className="flex items-center gap-4 mb-16">
            <History className="text-indigo-400" />
            <h3 className="text-2xl font-heading font-bold uppercase tracking-widest text-zinc-500">Milestone Trace</h3>
          </div>
          <div className="grid md:grid-cols-4 gap-12">
            {milestones.map((m, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="relative pl-8 border-l border-white/10"
              >
                <div className="absolute left-[-5px] top-0 w-[9px] h-[9px] rounded-full bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.8)]" />
                <span className="text-xs font-mono text-zinc-600 font-bold mb-2 block">{m.year}</span>
                <h4 className="text-lg font-bold text-white mb-2">{m.event}</h4>
                <p className="text-sm text-zinc-500 leading-relaxed">{m.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Network / Credibility Placeholder */}
        <div className="mt-40 grid md:grid-cols-3 gap-10">
           <div className="glass-card p-10 rounded-3xl border-white/5 text-center">
              <Star className="text-yellow-500 mx-auto mb-6" fill="currentColor" size={32} />
              <p className="text-xl font-bold mb-2">100k+ Views</p>
              <p className="text-sm text-zinc-500">In 15 days via Distribution Engineering.</p>
           </div>
           <div className="glass-card p-10 rounded-3xl border-white/5 text-center">
              <Cpu className="text-indigo-500 mx-auto mb-6" size={32} />
              <p className="text-xl font-bold mb-2">Agentic Core</p>
              <p className="text-sm text-zinc-500">Autonomous systems built on silicon leverage.</p>
           </div>
           <div className="glass-card p-10 rounded-3xl border-white/5 text-center">
              <Zap className="text-purple-500 mx-auto mb-6" size={32} />
              <p className="text-xl font-bold mb-2">Rapid Shipping</p>
              <p className="text-sm text-zinc-500">From concept to production in record cycles.</p>
           </div>
        </div>
      </div>
    </section>
  );
};

export default About;
