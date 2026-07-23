'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Award, Zap, CheckCircle2, Wrench } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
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
              alt="Electrical Solution Specialist at Work"
              fill
              className="object-cover group-hover:scale-105 transition duration-700"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/40 via-transparent to-transparent opacity-60" />
          </div>

          {/* Founder Overlay Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="absolute -bottom-6 -right-2 sm:right-6 bg-bg-dark text-white p-5 rounded-2xl shadow-2xl border border-border-dark flex items-center gap-4 max-w-xs hover:border-primary-light/50 transition"
          >
            <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-accent-gold flex-shrink-0 bg-bg-cardDark">
              <Image
                src="/images/2026/06/New-Project-2026-06-25T133726.966.jpg"
                alt="Sk Samiul - Founder & CEO"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h4 className="font-heading font-bold text-base text-white">Sk Samiul</h4>
              <p className="text-xs text-accent-gold font-semibold">Founder & CEO</p>
              <p className="text-[11px] text-text-muted mt-0.5">&ldquo;Precision and safety in every connection.&rdquo;</p>
            </div>
          </motion.div>

          {/* Experience Floating Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="absolute top-6 left-6 bg-primary text-white px-5 py-3.5 rounded-2xl shadow-glow font-heading font-extrabold flex items-center gap-3"
          >
            <div className="text-3xl font-black text-accent-gold">15+</div>
            <div className="text-xs leading-tight font-sans font-bold uppercase">
              Years of<br />Excellence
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
            <span>About Eltrix Electrical</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-text-main leading-tight">
            Your Trusted Partner for <span className="text-primary">Electrical Solutions</span>
          </h2>

          <p className="text-text-secondary text-base leading-relaxed">
            At Eltrix, we combine years of field expertise with modern electrical technology. Whether troubleshooting complex commercial control panels or rewiring residential properties, our certified engineers prioritize safety, compliance, and flawless craftsmanship.
          </p>

          {/* Service Feature Boxes */}
          <div className="grid sm:grid-cols-2 gap-4 pt-2">
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-bg-soft p-5 rounded-2xl border border-border space-y-2 hover:border-primary/50 hover:bg-white hover:shadow-card transition duration-300"
            >
              <div className="flex items-center gap-2 font-heading font-bold text-text-main text-base">
                <Wrench className="w-5 h-5 text-primary" />
                <span>Commercial & Industrial</span>
              </div>
              <p className="text-xs text-text-secondary leading-relaxed">Heavy duty wiring, transformer diagnostics, and custom power grids.</p>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="bg-bg-soft p-5 rounded-2xl border border-border space-y-2 hover:border-primary/50 hover:bg-white hover:shadow-card transition duration-300"
            >
              <div className="flex items-center gap-2 font-heading font-bold text-text-main text-base">
                <Zap className="w-5 h-5 text-primary" />
                <span>Residential Electrical</span>
              </div>
              <p className="text-xs text-text-secondary leading-relaxed">Smart home installations, safety inspections, and EV charger setups.</p>
            </motion.div>
          </div>

          {/* Guarantee Checklist */}
          <div className="space-y-2.5 pt-2">
            {[
              'Fully Licensed, Bonded, and Insured Technical Team',
              'Fast Response Time with 24/7 On-Call Support',
              'Transparent Quotes with No Hidden Fees or Surprises',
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
