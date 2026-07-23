'use client';

import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';

export default function MarqueeTicker() {
  const items = [
    'Short Circuit Repair',
    'Panel Repairs & Upgrades',
    'Full Wiring Installation',
    'Diagnosis & Inspection',
    'Lighting Upgrades',
    'Solar Energy Solutions',
    '24/7 Emergency Service',
  ];

  const marqueeItems = [...items, ...items, ...items];

  return (
    <div className="w-full bg-primary text-text-white overflow-hidden py-3.5 border-y border-primary-light/30 select-none shadow-glow">
      <div className="flex whitespace-nowrap overflow-hidden">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ repeat: Infinity, duration: 25, ease: 'linear' }}
          className="flex items-center gap-8 font-heading font-extrabold text-sm md:text-base tracking-wider uppercase"
        >
          {marqueeItems.map((text, idx) => (
            <div key={idx} className="flex items-center gap-6">
              <span>{text}</span>
              <Zap className="w-4 h-4 fill-accent-gold text-accent-gold flex-shrink-0 animate-pulse" />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
