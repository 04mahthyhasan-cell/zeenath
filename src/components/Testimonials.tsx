'use client';

import { motion } from 'framer-motion';
import { Star, Quote, Building } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      id: 1,
      title: 'Commercial Facility Testimonial Slot',
      role: 'Property / Facility Management — Dubai',
      comment: '[Client Testimonial Slot #1 — Real feedback and quote from facility management client to be provided]',
      gradient: 'from-primary to-accent-cyan',
    },
    {
      id: 2,
      title: 'Residential MEP Client Slot',
      role: 'Residential Property Owner — Dubai',
      comment: '[Client Testimonial Slot #2 — Real AC & plumbing maintenance feedback to be provided by client]',
      gradient: 'from-accent-gold to-accent-orange',
    },
    {
      id: 3,
      title: 'Fire Safety & Fit-Out Testimonial Slot',
      role: 'Interior Fit-Out Contractor — Dubai',
      comment: '[Client Testimonial Slot #3 — Real fire retardant lining and tiling work review to be provided by client]',
      gradient: 'from-accent-cyan to-primary-light',
    },
  ];

  return (
    <section
      className="py-24 text-white relative z-10 overflow-hidden"
      style={{
        background: 'linear-gradient(160deg, #062B63 0%, #081B33 50%, #062B63 100%)',
      }}
    >
      {/* Background pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(#F4C430_1px,transparent_1px)] [background-size:36px_36px]" />
      </div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[200px] bg-accent-gold/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16 space-y-4"
        >
          <div className="inline-flex items-center gap-2 text-accent-gold bg-accent-gold/10 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border border-accent-gold/30">
            <span>Client Feedback & Reviews</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-white leading-tight">
            Client{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-gold to-accent-orange">
              Testimonials
            </span>
          </h2>

          <p className="text-text-muted text-base">
            What property owners and facility managers say about Zeenat Al Kaun Electro Mechanical L.L.C.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <motion.div
              key={rev.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              whileHover={{ y: -8 }}
              className="glass-dark rounded-3xl relative border border-border-dark hover:border-accent-gold/50 transition duration-300 flex flex-col justify-between overflow-hidden shadow-glass"
            >
              {/* Top gradient accent bar */}
              <div className={`h-0.5 w-full bg-gradient-to-r ${rev.gradient}`} />

              <div className="p-8">
                <Quote className="w-10 h-10 text-accent-gold/40 mb-4" />

                <div className="flex items-center gap-1 text-accent-gold mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                <p className="text-slate-300 text-sm leading-relaxed mb-6 italic">
                  {rev.comment}
                </p>

                <div className="pt-4 border-t border-border-dark flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${rev.gradient} flex items-center justify-center text-white flex-shrink-0`}>
                    <Building className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-white text-sm">{rev.title}</h4>
                    <p className="text-xs text-text-muted">{rev.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
