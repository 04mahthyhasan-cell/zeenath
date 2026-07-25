'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, Clock, DollarSign, Award, CheckCircle2, Building2 } from 'lucide-react';

export default function WhyChooseUs() {
  const reasons = [
    {
      icon: ShieldCheck,
      title: 'DED Licensed & Regulated Entity',
      description: 'Fully registered in Dubai under DED License #1634315, Dubai Chamber Membership #691523, and Commercial Register #2885918.',
      gradient: 'from-primary to-accent-cyan',
      iconColor: 'text-accent-cyan',
      glowColor: 'shadow-glowCyan',
    },
    {
      icon: Building2,
      title: 'Full Multi-Trade MEP Capability',
      description: 'Single-source contractor for Air-Conditioning & Ventilation, Plumbing, Electrical maintenance, and Electromechanical equipment.',
      gradient: 'from-accent-gold to-accent-orange',
      iconColor: 'text-accent-gold',
      glowColor: 'shadow-glowGold',
    },
    {
      icon: Award,
      title: 'Certified Fire Retardant Materials',
      description: 'Specialized installation of passive fire protection lining materials adhering strictly to UAE civil safety codes.',
      gradient: 'from-accent-orange to-status-danger',
      iconColor: 'text-accent-orange',
      glowColor: 'shadow-glowGold',
    },
    {
      icon: DollarSign,
      title: 'Transparent Itemized Estimations',
      description: 'No hidden surcharges. We provide clear, itemized technical proposals before starting any installation or repair.',
      gradient: 'from-status-success to-accent-cyan',
      iconColor: 'text-status-success',
      glowColor: 'shadow-glowCyan',
    },
    {
      icon: CheckCircle2,
      title: 'Code-Compliant Engineering',
      description: 'All work is executed to meet Dubai Municipality and safety authority regulations for commercial & residential buildings.',
      gradient: 'from-primary-light to-primary',
      iconColor: 'text-primary-light',
      glowColor: 'shadow-glow',
    },
    {
      icon: Clock,
      title: 'Responsive Dubai Dispatch',
      description: 'Headquartered in Business Bay (Bay Square), ensuring rapid service response for facilities across metropolitan Dubai.',
      gradient: 'from-accent-cyan to-primary',
      iconColor: 'text-accent-cyan',
      glowColor: 'shadow-glowCyan',
    },
  ];

  return (
    <section
      id="why-us"
      className="py-24 relative z-10 overflow-hidden"
      style={{
        background: 'linear-gradient(170deg, #F1F5F9 0%, #f8fafc 50%, #e8f0fb 100%)',
      }}
    >
      {/* Diagonal stripe pattern */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 40L40 0M-10 10L10 -10M30 50L50 30' stroke='%230A3D91' stroke-width='0.5' opacity='0.05'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Background glow blobs */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-accent-cyan/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <div
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-white"
            style={{ background: 'linear-gradient(135deg, #F4C430, #F97316)' }}
          >
            <span>Why Choose Zeenat Al Kaun</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-text-main leading-tight">
            Your Trusted Partner for{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent-cyan">
              Electromechanical Contracting
            </span>
          </h2>

          <p className="text-text-secondary text-base">
            Delivering safety, compliance, and multi-trade engineering excellence across Dubai.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {reasons.map((reason, idx) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -8 }}
                className="bg-white rounded-3xl border border-border shadow-card hover:shadow-xl transition-all duration-300 group overflow-hidden relative"
              >
                {/* Top gradient accent bar */}
                <div className={`h-1 w-full bg-gradient-to-r ${reason.gradient}`} />

                <div className="p-8 space-y-4">
                  {/* Icon with glow */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 3 }}
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 ${reason.iconColor} group-hover:${reason.glowColor}`}
                    style={{
                      background: `linear-gradient(135deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0) 100%)`,
                      boxShadow: 'none',
                    }}
                  >
                    <div className={`w-full h-full rounded-2xl flex items-center justify-center bg-gradient-to-br ${reason.gradient} bg-opacity-10`}
                      style={{ background: `linear-gradient(135deg, var(--tw-gradient-stops))`, opacity: 1 }}
                    >
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center`}
                        style={{
                          background: idx % 2 === 0
                            ? 'rgba(10, 61, 145, 0.08)'
                            : 'rgba(244, 196, 48, 0.08)',
                        }}
                      >
                        <Icon className={`w-7 h-7 ${reason.iconColor} group-hover:scale-110 transition`} />
                      </div>
                    </div>
                  </motion.div>

                  <h3 className="text-lg font-bold font-heading text-text-main group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-accent-cyan transition duration-300">
                    {reason.title}
                  </h3>

                  <p className="text-text-secondary text-sm leading-relaxed">
                    {reason.description}
                  </p>
                </div>

                {/* Hover bottom gradient glow line */}
                <div className={`absolute bottom-0 left-6 right-6 h-px bg-gradient-to-r ${reason.gradient} opacity-0 group-hover:opacity-100 transition duration-300`} />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
