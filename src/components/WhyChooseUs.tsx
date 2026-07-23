'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, Clock, DollarSign, Award, CheckCircle2, Building2 } from 'lucide-react';

export default function WhyChooseUs() {
  const reasons = [
    {
      icon: ShieldCheck,
      title: 'DED Licensed & Regulated Entity',
      description: 'Fully registered in Dubai under DED License #1634315, Dubai Chamber Membership #691523, and Commercial Register #2885918.',
    },
    {
      icon: Building2,
      title: 'Full Multi-Trade MEP Capability',
      description: 'Single-source contractor for Air-Conditioning & Ventilation, Plumbing, Electrical maintenance, and Electromechanical equipment.',
    },
    {
      icon: Award,
      title: 'Certified Fire Retardant Materials',
      description: 'Specialized installation of passive fire protection lining materials adhering strictly to UAE civil safety codes.',
    },
    {
      icon: DollarSign,
      title: 'Transparent Itemized Estimations',
      description: 'No hidden surcharges. We provide clear, itemized technical proposals before starting any installation or repair.',
    },
    {
      icon: CheckCircle2,
      title: 'Code-Compliant Engineering',
      description: 'All work is executed to meet Dubai Municipality and safety authority regulations for commercial & residential buildings.',
    },
    {
      icon: Clock,
      title: 'Responsive Dubai Dispatch',
      description: 'Headquartered in Business Bay (Bay Square), ensuring rapid service response for facilities across metropolitan Dubai.',
    },
  ];

  return (
    <section id="why-us" className="py-24 bg-bg-soft relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <div className="inline-flex items-center gap-2 text-primary bg-primary/10 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            <span>Why Choose Zeenat Al Kaun</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-text-main leading-tight">
            Your Trusted Partner for <span className="text-primary">Electromechanical Contracting</span>
          </h2>

          <p className="text-text-secondary text-base">
            Delivering safety, compliance, and multi-trade engineering excellence across Dubai.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, idx) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -6, scale: 1.01 }}
                className="bg-white p-8 rounded-3xl border border-border shadow-card hover:border-primary/40 hover:shadow-xl transition duration-300 group space-y-4"
              >
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-2xl flex items-center justify-center group-hover:bg-primary group-hover:text-white transition duration-300 shadow-glow">
                  <Icon className="w-6 h-6" />
                </div>

                <h3 className="text-xl font-bold font-heading text-text-main group-hover:text-primary transition">
                  {reason.title}
                </h3>

                <p className="text-text-secondary text-sm leading-relaxed">
                  {reason.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
