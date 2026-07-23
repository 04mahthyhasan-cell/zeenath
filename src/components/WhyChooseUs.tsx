'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, Clock, DollarSign, Award, CheckCircle2, ThumbsUp } from 'lucide-react';

export default function WhyChooseUs() {
  const reasons = [
    {
      icon: ShieldCheck,
      title: 'Certified & Licensed Master Team',
      description: 'Every electrician on our team holds state master certifications, complete insurance, and background verification.',
    },
    {
      icon: Clock,
      title: '24/7 Emergency Dispatch',
      description: 'Power outages don’t follow business hours. Our standby emergency units arrive rapidly with fully stocked service trucks.',
    },
    {
      icon: DollarSign,
      title: 'Upfront Transparent Pricing',
      description: 'No hidden fees or unexpected surcharges. We provide clear, itemized quotes before any tools touch your electrical panel.',
    },
    {
      icon: Award,
      title: '100% Quality & Safety Guarantee',
      description: 'We back all wiring, lighting, and circuit upgrades with our 1-year comprehensive warranty and code guarantee.',
    },
    {
      icon: CheckCircle2,
      title: 'Full Electrical Code Compliance',
      description: 'We obtain necessary city permits, schedule official inspector walk-throughs, and strictly adhere to National Electrical Code standards.',
    },
    {
      icon: ThumbsUp,
      title: 'Clean, Punctual & Respectful Service',
      description: 'We value your property. Our technicians wear shoe covers, protect floor surfaces, and clean up completely before leaving.',
    },
  ];

  return (
    <section id="why-us" className="py-24 bg-bg-soft relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <div className="inline-flex items-center gap-2 text-primary bg-primary/10 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            <span>Why Choose Us</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-text-main leading-tight">
            Why We&apos;re Your Trusted <span className="text-primary">Electrical Partner</span>
          </h2>

          <p className="text-text-secondary text-base">
            Delivering top-tier safety, unmatched reliability, and customer-first service across every job site.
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
