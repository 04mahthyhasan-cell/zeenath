'use client';

import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';

export default function MarqueeTicker() {
  const items = [
    'Air-Conditioning & Ventilation',
    'Plumbing & Sanitary Installation',
    'Electromechanical Equipment Maintenance',
    'Electrical Fittings & Fixtures Repair',
    'Fire Retardant Lining Materials',
    'Wallpaper & Floor/Wall Tiling',
    'Licensed MEP Contracting Dubai',
  ];

  const marqueeItems = [...items, ...items, ...items];

  return (
    <div className="w-full bg-primary text-text-white overflow-hidden py-3.5 border-y border-primary-light/30 select-none shadow-glow">
      <div className="flex whitespace-nowrap overflow-hidden">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ repeat: Infinity, duration: 30, ease: 'linear' }}
          className="flex items-center gap-8 font-heading font-extrabold text-sm md:text-base tracking-wider uppercase"
        >
          {marqueeItems.map((text, idx) => (
            <div key={idx} className="flex items-center gap-6">
              <span>{text}</span>
              <ShieldCheck className="w-4 h-4 text-accent-gold flex-shrink-0" />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
