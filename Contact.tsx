
import React from 'react';
import { motion } from 'framer-motion';
import { MANIFESTO } from '../constants';

const Manifesto: React.FC = () => {
  return (
    <section className="py-32 px-4 border-y border-white/5">
      <div className="max-w-4xl mx-auto">
        <p className="text-xs font-mono text-center text-zinc-500 mb-12 uppercase tracking-[0.3em]">Builder Manifesto</p>
        <div className="space-y-12">
          {MANIFESTO.map((item, index) => (
            <motion.h3
              key={index}
              initial={{ opacity: 0.2, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="text-3xl md:text-5xl font-heading font-black text-center italic hover:scale-105 transition-transform cursor-default"
            >
              "{item}"
            </motion.h3>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Manifesto;
