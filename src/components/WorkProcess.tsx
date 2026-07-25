'use client';

import { motion } from 'framer-motion';
import { ClipboardCheck, FileText, CheckCircle } from 'lucide-react';

export default function WorkProcess() {
  const steps = [
    {
      number: '01',
      icon: ClipboardCheck,
      title: 'Site Inspection & Engineering Assessment',
      description: 'Our licensed engineers evaluate your property in Dubai, inspect AC/electrical/plumbing loads, and determine exact MEP specifications.',
      accent: 'from-primary to-accent-cyan',
      iconGlow: 'shadow-glow',
    },
    {
      number: '02',
      icon: FileText,
      title: 'Transparent Scope & Fixed-Rate Proposal',
      description: 'We deliver an official itemized proposal with clear cost breakdown, material specifications, and regulatory compliance details.',
      accent: 'from-accent-gold to-accent-orange',
      iconGlow: 'shadow-glowGold',
    },
    {
      number: '03',
      icon: CheckCircle,
      title: 'Certified Execution & Safety Testing',
      description: 'Our technical team carries out installation or repair strictly following Dubai Municipality and civil safety codes, ending with full testing.',
      accent: 'from-accent-cyan to-primary-light',
      iconGlow: 'shadow-glowCyan',
    },
  ];

  return (
    <section
      id="process"
      className="py-24 text-white relative z-10 overflow-hidden"
      style={{
        background: 'linear-gradient(160deg, #081B33 0%, #0A3D91 50%, #062B63 100%)',
      }}
    >
      {/* Grid circuit pattern */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#06B6D4_1px,transparent_1px)] [background-size:32px_32px]" />

        {/* Animated circuit traces */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.1]" xmlns="http://www.w3.org/2000/svg">
          <g fill="none" strokeWidth="1" strokeLinecap="round">
            <path d="M0,80 L300,80 L380,160 L700,160 L780,80 L1400,80" stroke="#F4C430" className="animate-circuit" style={{ animationDelay: '-4s' }} />
            <path d="M0,400 L200,400 L280,320 L600,320 L680,400 L1400,400" stroke="#06B6D4" className="animate-circuit" style={{ animationDelay: '-10s' }} />
          </g>
        </svg>

        {/* Radial glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-accent-gold/5 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16 space-y-4"
        >
          <div className="inline-flex items-center gap-2 text-accent-gold bg-accent-gold/10 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border border-accent-gold/30">
            <span>Engineering Process</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-white leading-tight">
            Our Streamlined{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-gold to-accent-orange">
              Contracting Workflow
            </span>
          </h2>

          <p className="text-text-muted text-base">
            From initial site evaluation to final quality audit, we deliver compliant MEP services across Dubai.
          </p>
        </motion.div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-3 gap-6 relative">

          {/* Connecting dashed line (desktop) */}
          <div className="hidden md:flex absolute top-12 left-[calc(16.67%+2rem)] right-[calc(16.67%+2rem)] h-px items-center z-0 pointer-events-none">
            <svg className="w-full h-4" preserveAspectRatio="none" viewBox="0 0 400 4">
              <line
                x1="0" y1="2" x2="400" y2="2"
                stroke="#F4C430"
                strokeWidth="2"
                strokeDasharray="8 5"
                opacity="0.4"
                className="animate-dash-flow"
              />
            </svg>
          </div>

          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                whileHover={{ y: -8 }}
                className="glass-dark p-8 rounded-3xl relative border border-border-dark hover:border-accent-gold/50 transition duration-300 group flex flex-col shadow-glass"
              >
                {/* Ghost step number */}
                <div className="absolute -top-4 -right-2 text-8xl font-black font-heading text-white/5 select-none pointer-events-none leading-none group-hover:text-accent-gold/8 transition duration-500">
                  {step.number}
                </div>

                <div className="flex items-center justify-between mb-8 relative z-10">
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white group-hover:scale-110 transition duration-300 ${step.iconGlow}`}
                    style={{ background: `linear-gradient(135deg, var(--tw-gradient-stops))` }}
                  >
                    {/* Gradient icon bg */}
                    <div className={`w-full h-full rounded-2xl flex items-center justify-center bg-gradient-to-br ${step.accent}`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                  </div>

                  {/* Step pill */}
                  <span className={`text-sm font-extrabold font-heading bg-gradient-to-r ${step.accent} bg-clip-text text-transparent group-hover:opacity-100 opacity-60 transition`}>
                    STEP {step.number}
                  </span>
                </div>

                <div className="relative z-10">
                  <h3 className="text-xl font-bold font-heading text-white mb-3 group-hover:text-accent-gold transition">
                    {step.title}
                  </h3>
                  <p className="text-text-muted text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Bottom accent bar */}
                <div className={`absolute bottom-0 left-6 right-6 h-0.5 rounded-full bg-gradient-to-r ${step.accent} opacity-0 group-hover:opacity-100 transition duration-300`} />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
