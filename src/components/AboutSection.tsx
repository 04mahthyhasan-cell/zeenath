'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Award, ShieldCheck, CheckCircle2, Building2, MapPin } from 'lucide-react';

export default function AboutSection() {
  const checklistItems = [
    'Comprehensive 7-Trade MEP & Interior Fit-Out Capability',
    'Certified Passive Fire Protection & Fire Retardant Linings',
    'Quality Workmanship Warranties & Code Compliant Inspections',
  ];

  return (
    <section
      id="about"
      className="py-24 relative z-10 overflow-hidden"
      style={{
        background: 'linear-gradient(160deg, #f8fafc 0%, #ffffff 50%, #f1f5f9 100%)',
      }}
    >
      {/* Subtle circuit pattern overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='30' cy='30' r='1' fill='%230A3D91' opacity='0.12'/%3E%3Cline x1='30' y1='0' x2='30' y2='60' stroke='%230A3D91' stroke-width='0.3' opacity='0.06'/%3E%3Cline x1='0' y1='30' x2='60' y2='30' stroke='%230A3D91' stroke-width='0.3' opacity='0.06'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Soft background glow blobs */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-accent-cyan/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-12 gap-12 items-center relative z-10">

        {/* Left Column — Image */}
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
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/50 via-transparent to-transparent opacity-70" />
          </div>

          {/* Floating Location Card — Glass */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="absolute -bottom-6 -right-2 sm:right-6 glass-dark p-5 rounded-2xl shadow-glass border border-border-dark flex items-center gap-4 max-w-sm hover:border-accent-gold/40 transition duration-300"
          >
            <div className="w-12 h-12 rounded-full bg-accent-gold/15 border border-accent-gold/30 flex items-center justify-center flex-shrink-0 shadow-glowGold">
              <Building2 className="w-6 h-6 text-accent-gold" />
            </div>
            <div>
              <h4 className="font-heading font-bold text-base text-white">Office 903, Bay Square</h4>
              <p className="text-xs text-accent-gold font-semibold">Business Bay, Dubai, UAE</p>
              <p className="text-[11px] text-text-muted mt-0.5">DED Licensed MEP Contractor</p>
            </div>
          </motion.div>

          {/* MEP Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="absolute top-6 left-6 text-white px-5 py-3.5 rounded-2xl shadow-glow font-heading font-extrabold flex items-center gap-3"
            style={{ background: 'linear-gradient(135deg, #0A3D91, #2563EB)' }}
          >
            <div className="text-2xl font-black text-gradient-gold">MEP</div>
            <div className="text-xs leading-tight font-sans font-bold uppercase">
              Licensed<br />Contractor
            </div>
          </motion.div>
        </motion.div>

        {/* Right Column — Content */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-6 space-y-6"
        >
          {/* Section badge */}
          <div
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-white shadow-glowGold"
            style={{ background: 'linear-gradient(135deg, #F4C430, #F97316)' }}
          >
            <Award className="w-4 h-4 text-white" />
            <span>About Zeenat Al Kaun</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-text-main leading-tight">
            Reliable Electromechanical &{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent-cyan">
              MEP Services
            </span>{' '}
            in Dubai
          </h2>

          <p className="text-text-secondary text-base leading-relaxed">
            <strong>Zeenat Al Kaun Electro Mechanical L.L.C</strong> is a licensed Dubai contractor providing end-to-end electromechanical equipment installation, AC ventilation maintenance, plumbing, electrical fixture repairs, specialized fire retardant lining materials, wallpaper fixing, and floor/wall tiling.
          </p>

          {/* Info Cards Grid */}
          <div className="grid sm:grid-cols-2 gap-4 pt-2">
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-white p-5 rounded-2xl border border-border shadow-card space-y-2 hover:border-primary/50 hover:shadow-glow transition duration-300 group relative overflow-hidden"
            >
              <div className="absolute left-0 top-0 h-full w-1 rounded-l-2xl bg-gradient-to-b from-primary to-accent-cyan" />
              <div className="flex items-center gap-2 font-heading font-bold text-text-main text-base pl-2">
                <ShieldCheck className="w-5 h-5 text-primary group-hover:text-accent-cyan transition" />
                <span>Regulatory Licensing</span>
              </div>
              <p className="text-xs text-text-secondary leading-relaxed pl-2">
                Fully registered entity with DED Licensing, Dubai Chamber Membership, and Commercial Register compliance.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="bg-white p-5 rounded-2xl border border-border shadow-card space-y-2 hover:border-primary/50 hover:shadow-glow transition duration-300 group relative overflow-hidden"
            >
              <div className="absolute left-0 top-0 h-full w-1 rounded-l-2xl bg-gradient-to-b from-accent-gold to-accent-orange" />
              <div className="flex items-center gap-2 font-heading font-bold text-text-main text-base pl-2">
                <MapPin className="w-5 h-5 text-accent-gold group-hover:text-accent-orange transition" />
                <span>Business Bay Office</span>
              </div>
              <p className="text-xs text-text-secondary leading-relaxed pl-2">
                Strategically positioned in Bay Square to serve residential towers, commercial offices, and facility developments across Dubai.
              </p>
            </motion.div>
          </div>

          {/* Staggered Checklist */}
          <div className="space-y-2.5 pt-2">
            {checklistItems.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * idx, duration: 0.4 }}
                className="flex items-center gap-3 text-text-secondary text-sm font-medium group"
              >
                <div className="w-5 h-5 rounded-full bg-gradient-to-r from-status-success to-accent-cyan flex items-center justify-center flex-shrink-0 shadow-glowCyan">
                  <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                </div>
                <span className="group-hover:text-text transition">{item}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
