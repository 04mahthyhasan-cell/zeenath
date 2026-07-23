'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Award, ShieldCheck, CheckCircle2, Building2, MapPin } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-white relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-12 gap-12 items-center">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-6 relative"
        >
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-bg-section bg-bg-section aspect-[4/3] group">
            <Image
              src="/images/2026/06/About-2.jpg"
              alt="Zeenat Al Kaun MEP Contracting Specialist"
              fill
              className="object-cover group-hover:scale-105 transition duration-700"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/40 via-transparent to-transparent opacity-60" />
          </div>

          {/* Licensed Corporate Overlay Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="absolute -bottom-6 -right-2 sm:right-6 bg-bg-dark text-white p-5 rounded-2xl shadow-2xl border border-border-dark flex items-center gap-4 max-w-sm hover:border-primary-light/50 transition"
          >
            <div className="w-12 h-12 rounded-full bg-accent-gold/10 border border-accent-gold/30 flex items-center justify-center flex-shrink-0">
              <Building2 className="w-6 h-6 text-accent-gold" />
            </div>
            <div>
              <h4 className="font-heading font-bold text-base text-white">Office 903, Bay Square</h4>
              <p className="text-xs text-accent-gold font-semibold">Business Bay, Dubai, UAE</p>
              <p className="text-[11px] text-text-muted mt-0.5">DED Licensed MEP Contractor</p>
            </div>
          </motion.div>

          {/* Multi-Trade Experience Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="absolute top-6 left-6 bg-primary text-white px-5 py-3.5 rounded-2xl shadow-glow font-heading font-extrabold flex items-center gap-3"
          >
            <div className="text-2xl font-black text-accent-gold">MEP</div>
            <div className="text-xs leading-tight font-sans font-bold uppercase">
              Licensed<br />Contractor
            </div>
          </motion.div>
        </motion.div>

        {/* Right Column */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-6 space-y-6"
        >
          <div className="inline-flex items-center gap-2 text-primary bg-primary/10 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            <Award className="w-4 h-4 text-primary" />
            <span>About Zeenat Al Kaun</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-text-main leading-tight">
            Reliable Electromechanical & <span className="text-primary">MEP Services</span> in Dubai
          </h2>

          <p className="text-text-secondary text-base leading-relaxed">
            <strong>Zeenat Al Kaun Electro Mechanical L.L.C</strong> is a licensed Dubai contractor providing end-to-end electromechanical equipment installation, AC ventilation maintenance, plumbing, electrical fixture repairs, specialized fire retardant lining materials, wallpaper fixing, and floor/wall tiling.
          </p>

          {/* License Badges Grid - Summarized */}
          <div className="grid sm:grid-cols-2 gap-4 pt-2">
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-bg-soft p-5 rounded-2xl border border-border space-y-2 hover:border-primary/50 hover:bg-white hover:shadow-card transition duration-300"
            >
              <div className="flex items-center gap-2 font-heading font-bold text-text-main text-base">
                <ShieldCheck className="w-5 h-5 text-primary" />
                <span>Regulatory Licensing</span>
              </div>
              <p className="text-xs text-text-secondary leading-relaxed">
                Fully registered entity with DED Licensing, Dubai Chamber Membership, and Commercial Register compliance.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="bg-bg-soft p-5 rounded-2xl border border-border space-y-2 hover:border-primary/50 hover:bg-white hover:shadow-card transition duration-300"
            >
              <div className="flex items-center gap-2 font-heading font-bold text-text-main text-base">
                <MapPin className="w-5 h-5 text-primary" />
                <span>Business Bay Office</span>
              </div>
              <p className="text-xs text-text-secondary leading-relaxed">
                Strategically positioned in Bay Square to serve residential towers, commercial offices, and facility developments across Dubai.
              </p>
            </motion.div>
          </div>

          {/* Code & Safety Checklist */}
          <div className="space-y-2.5 pt-2">
            {[
              'Comprehensive 7-Trade MEP & Interior Fit-Out Capability',
              'Certified Passive Fire Protection & Fire Retardant Linings',
              'Quality Workmanship Warranties & Code Compliant Inspections',
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-2 text-text-secondary text-sm font-medium">
                <CheckCircle2 className="w-4 h-4 text-status-success flex-shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
