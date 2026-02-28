
import React from 'react';
import { motion } from 'framer-motion';
import { PROJECTS } from '../constants';
import { ExternalLink, Layers, Target, Code } from 'lucide-react';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-32 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="text-5xl md:text-7xl font-heading font-extrabold tracking-tighter mb-6">Production <span className="text-zinc-500">Log.</span></h2>
            <p className="text-zinc-400 text-lg leading-relaxed">Evidence of execution. I don't build concepts; I ship software that solves bottlenecks.</p>
          </div>
          <div className="flex gap-2 text-xs font-mono text-zinc-500 uppercase tracking-widest mb-2">
            <Code size={14} className="text-indigo-400" />
            03 Active Units
          </div>
        </div>

        <div className="grid gap-20">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "circOut" }}
              className="group relative grid lg:grid-cols-12 gap-12 items-center"
            >
              {/* Image Column */}
              <div className="lg:col-span-7 order-1 group-hover:-translate-y-2 transition-transform duration-500">
                <div className="relative aspect-[16/10] rounded-[2.5rem] overflow-hidden border border-white/5 bg-zinc-900 group">
                   <img 
                    src={project.imageUrl} 
                    alt={project.title}
                    className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  
                  {/* Floating Tech Tags */}
                  <div className="absolute bottom-6 left-6 flex flex-wrap gap-2">
                    {project.techStack.slice(0, 3).map(tech => (
                      <span key={tech} className="px-3 py-1.5 rounded-lg text-[10px] font-bold bg-white/10 backdrop-blur-md border border-white/10 text-white uppercase tracking-wider">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Content Column */}
              <div className="lg:col-span-5 order-2 space-y-8">
                <div>
                  <h3 className="text-4xl font-heading font-black mb-4 tracking-tight group-hover:text-indigo-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-zinc-400 text-lg leading-relaxed">{project.description}</p>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-zinc-300">
                      <Target size={14} className="text-indigo-500" />
                      <span className="text-[10px] font-bold uppercase tracking-widest">Problem</span>
                    </div>
                    <p className="text-sm text-zinc-500 line-clamp-2">{project.problem}</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-zinc-300">
                      <Layers size={14} className="text-purple-500" />
                      <span className="text-[10px] font-bold uppercase tracking-widest">Solution</span>
                    </div>
                    <p className="text-sm text-zinc-500 line-clamp-2">{project.solution}</p>
                  </div>
                </div>

                {project.metrics && (
                  <div className="p-5 rounded-2xl bg-indigo-500/5 border border-indigo-500/10 flex items-center justify-between group/metric">
                    <div className="text-sm font-mono text-indigo-300">{project.metrics}</div>
                    <ExternalLink size={16} className="text-zinc-600 group-hover/metric:text-white transition-colors cursor-pointer" />
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
