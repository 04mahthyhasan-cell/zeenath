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
    },
    {
      number: '02',
      icon: FileText,
      title: 'Transparent Scope & Fixed-Rate Proposal',
      description: 'We deliver an official itemized proposal with clear cost breakdown, material specifications, and regulatory compliance details.',
    },
    {
      number: '03',
      icon: CheckCircle,
      title: 'Certified Execution & Safety Testing',
      description: 'Our technical team carries out installation or repair strictly following Dubai Municipality and civil safety codes, ending with full testing.',
    },
  ];

  return (
    <section id="process" className="py-24 bg-bg-dark text-white relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 relative z-10">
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
            Our Streamlined <span className="text-accent-gold">Contracting Workflow</span>
          </h2>

          <p className="text-text-muted text-base">
            From initial site evaluation to final quality audit, we deliver compliant MEP services across Dubai.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 relative">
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
                className="bg-bg-cardDark border border-border-dark p-8 rounded-3xl relative hover:border-accent-gold/50 transition duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <div className="w-14 h-14 bg-primary/20 text-accent-gold rounded-2xl flex items-center justify-center group-hover:bg-accent-gold group-hover:text-bg-dark transition duration-300 shadow-glow">
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="text-4xl font-extrabold font-heading text-border-dark group-hover:text-accent-gold transition duration-300">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold font-heading text-white mb-3 group-hover:text-accent-gold transition">
                    {step.title}
                  </h3>

                  <p className="text-text-muted text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
