
import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView, animate } from 'framer-motion';
import { STATS } from '../constants';

// Fixed: Define CountUp as a React.FC to properly handle the 'key' prop in list rendering
const CountUp: React.FC<{ value: string; label: string }> = ({ value, label }) => {
  const nodeRef = useRef(null);
  const isInView = useInView(nodeRef, { once: true });
  const [displayValue, setDisplayValue] = useState("0");

  useEffect(() => {
    if (isInView) {
      const numericPart = parseInt(value.replace(/[^0-9]/g, ''));
      const suffix = value.replace(/[0-9]/g, '');
      
      const controls = animate(0, numericPart, {
        duration: 2,
        ease: "easeOut",
        onUpdate(value) {
          setDisplayValue(Math.floor(value).toString() + suffix);
        },
      });
      return () => controls.stop();
    }
  }, [isInView, value]);

  return (
    <div ref={nodeRef} className="text-center md:text-left border-l border-white/5 pl-8 py-4">
      <motion.h4 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-5xl md:text-7xl font-heading font-black mb-3 ai-gradient bg-clip-text text-transparent italic tracking-tighter"
      >
        {displayValue}
      </motion.h4>
      <p className="text-xs font-bold text-white uppercase tracking-[0.2em] mb-2">{label}</p>
    </div>
  );
};

const Stats: React.FC = () => {
  return (
    <section className="py-24 px-4 bg-gradient-to-b from-[#050505] to-[#080808]">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {STATS.map((stat, index) => (
            <CountUp key={index} value={stat.value} label={stat.label} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
