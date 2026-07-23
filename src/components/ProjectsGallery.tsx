'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Tag } from 'lucide-react';

export default function ProjectsGallery() {
  const [filter, setFilter] = useState('All');

  const projects = [
    {
      id: 1,
      title: 'Commercial Office Rewiring',
      category: 'Commercial',
      image: '/images/2026/06/Project-1.jpg',
      description: 'Complete 3-phase power overhaul and energy efficient LED retrofitting for a 5-story tech corporate building.',
    },
    {
      id: 2,
      title: 'Solar Energy Grid Installation',
      category: 'Solar',
      image: '/images/2026/06/New-Project-15.jpg',
      description: '50kW rooftop solar panel system with battery storage integration for zero-carbon emissions.',
    },
    {
      id: 3,
      title: 'Industrial Substation Upgrade',
      category: 'Industrial',
      image: '/images/2026/06/New-Project-2026-06-25T134819.982.jpg',
      description: 'Heavy duty motor control centers and main distribution panel replacement for a manufacturing facility.',
    },
    {
      id: 4,
      title: 'Residential Smart Automation',
      category: 'Residential',
      image: '/images/2026/06/New-Project-2026-06-25T135043.041.jpg',
      description: 'Custom architectural lighting automation, outdoor security power grids, and smart main panel setup.',
    },
    {
      id: 5,
      title: 'High-Voltage Transformer Testing',
      category: 'Industrial',
      image: '/images/2026/06/New-Project-2026-06-25T135730.631.jpg',
      description: 'Annual diagnostic maintenance and load testing for commercial high-voltage power lines.',
    },
    {
      id: 6,
      title: 'Multi-Vehicle EV Charging Hub',
      category: 'Commercial',
      image: '/images/2026/06/New-Project-2026-06-25T140421.270.jpg',
      description: 'Installation of Level 3 DC Fast Chargers for fleet vehicles with smart metering software.',
    },
  ];

  const categories = ['All', 'Commercial', 'Residential', 'Solar', 'Industrial'];

  const filteredProjects = filter === 'All'
    ? projects
    : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-24 bg-bg-dark text-white relative overflow-hidden">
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
            <span>Proven Track Record</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-white leading-tight">
            Our Recent <span className="text-accent-gold">Electrical Projects</span>
          </h2>

          <p className="text-text-muted text-base">
            Explore how our master electricians deliver precision, safety, and modern engineering across diverse industries.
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
                  <div className="relative aspect-[16/10] overflow-hidden bg-bg-dark">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-110 transition duration-700"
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
                    <p className="text-text-muted text-xs leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-accent-gold group-hover:text-white transition">
                    <span>View Project Details</span>
                    <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition duration-200" />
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
