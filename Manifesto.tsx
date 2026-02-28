
import React from 'react';
import { motion } from 'framer-motion';
import { SKILLS } from '../constants';
import * as Icons from 'lucide-react';

const Skills: React.FC = () => {
  return (
    <section className="py-24 px-4 bg-[#080808]">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-12 text-center">My Tech Stack & Skills</h2>
        <div className="flex flex-wrap justify-center gap-6">
          {SKILLS.map((skill, index) => {
            // @ts-ignore
            const Icon = Icons[skill.icon];
            return (
              <motion.div
                key={skill.name}
                whileHover={{ y: -5, scale: 1.02 }}
                className="flex items-center gap-4 px-6 py-4 glass-card rounded-2xl border border-white/5 shadow-xl min-w-[200px]"
              >
                <div className={`p-3 rounded-xl ${
                  skill.category === 'AI' ? 'bg-purple-500/10 text-purple-400' :
                  skill.category === 'Dev' ? 'bg-blue-500/10 text-blue-400' :
                  skill.category === 'Product' ? 'bg-orange-500/10 text-orange-400' :
                  'bg-green-500/10 text-green-400'
                }`}>
                  <Icon size={24} />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">{skill.name}</p>
                  <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-tighter">{skill.category}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
