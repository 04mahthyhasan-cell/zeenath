'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Tag, Building2 } from 'lucide-react';

export default function ProjectsGallery() {
  const [filter, setFilter] = useState('All');

  const projects = [
    {
      id: 1,
      title: 'Commercial HVAC & Ventilation Project',
      category: 'Commercial',
      image: '/images/2026/06/Project-1.jpg',
      description: '[Real project photo & description slot — to be provided by client]',
    },
    {
      id: 2,
      title: 'Fire Retardant Lining Installation',
      category: 'Fire Safety',
      image: '/images/2026/06/New-Project-15.jpg',
      description: '[Certified passive fire protection project details — to be provided by client]',
    },
    {
      id: 3,
      title: 'Industrial Electromechanical Maintenance',
      category: 'Industrial',
      image: '/images/2026/06/New-Project-2026-06-25T134819.982.jpg',
      description: '[Equipment maintenance case study — to be provided by client]',
    },
    {
      id: 4,
      title: 'Residential Plumbing & Sanitary Fit-Out',
      category: 'Residential',
      image: '/images/2026/06/New-Project-2026-06-25T135043.041.jpg',
      description: '[Sanitary installation showcase — to be provided by client]',
    },
    {
      id: 5,
      title: 'Electrical Fittings & Panel Servicing',
      category: 'Commercial',
      image: '/images/2026/06/New-Project-2026-06-25T135730.631.jpg',
      description: '[Electrical panel maintenance slot — to be provided by client]',
    },
    {
      id: 6,
      title: 'Interior Wall & Floor Tiling Project',
      category: 'Interior Fit-Out',
      image: '/images/2026/06/New-Project-2026-06-25T140421.270.jpg',
      description: '[Interior finishing photos & specs — to be provided by client]',
    },
  ];

  const categories = ['All', 'Commercial', 'Residential', 'Industrial', 'Fire Safety', 'Interior Fit-Out'];

  const filteredProjects = filter === 'All'
    ? projects
    : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-24 bg-bg-dark text-white relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12 space-y-4"
        >
          <div className="inline-flex items-center gap-2 text-accent-gold bg-accent-gold/10 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border border-accent-gold/30">
            <Tag className="w-4 h-4" />
            <span>Dubai Projects Portfolio</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-white leading-tight">
            Our Electromechanical <span className="text-accent-gold">Projects Showcase</span>
          </h2>

          <p className="text-text-muted text-base">
            Demonstrating compliance, safety, and precision execution across MEP and interior fit-out developments in Dubai.
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <motion.button
              key={cat}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full text-xs font-bold transition duration-200 ${
                filter === cat
                  ? 'bg-accent-gold text-bg-dark shadow-glowGold font-extrabold'
                  : 'bg-bg-cardDark text-text-muted border border-border-dark hover:bg-border-dark'
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -8 }}
                className="bg-bg-cardDark rounded-3xl overflow-hidden shadow-card border border-border-dark group hover:border-accent-gold/40 transition duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-bg-dark flex items-center justify-center">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-110 transition duration-700 opacity-80"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute top-3 left-3 bg-bg-dark/90 backdrop-blur-md text-accent-gold text-[11px] font-bold px-3 py-1 rounded-full uppercase border border-border-dark">
                      {project.category}
                    </div>
                  </div>

                  <div className="p-6 space-y-2">
                    <h3 className="font-heading font-bold text-lg text-white group-hover:text-accent-gold transition">
                      {project.title}
                    </h3>
                    <p className="text-text-muted text-xs leading-relaxed italic">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400">
                    <Building2 className="w-3.5 h-3.5 text-accent-gold" />
                    <span>Dubai Site Reference</span>
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
