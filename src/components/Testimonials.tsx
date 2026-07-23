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
    },
    {
      id: 2,
      title: 'Residential MEP Client Slot',
      role: 'Residential Property Owner — Dubai',
      comment: '[Client Testimonial Slot #2 — Real AC & plumbing maintenance feedback to be provided by client]',
    },
    {
      id: 3,
      title: 'Fire Safety & Fit-Out Testimonial Slot',
      role: 'Interior Fit-Out Contractor — Dubai',
      comment: '[Client Testimonial Slot #3 — Real fire retardant lining and tiling work review to be provided by client]',
    },
  ];

  return (
    <section className="py-24 bg-bg-dark text-white relative z-10 overflow-hidden">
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
            Client <span className="text-accent-gold">Testimonials</span>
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
              className="bg-bg-cardDark border border-border-dark p-8 rounded-3xl relative hover:border-accent-gold/50 transition duration-300 flex flex-col justify-between"
            >
              <div>
                <Quote className="w-10 h-10 text-accent-gold/30 mb-4" />

                <div className="flex items-center gap-1 text-accent-gold mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                <p className="text-slate-300 text-sm leading-relaxed mb-6 italic">
                  {rev.comment}
                </p>
              </div>

              <div className="pt-4 border-t border-border-dark flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent-gold/20 border border-accent-gold/40 text-accent-gold font-bold font-heading flex items-center justify-center text-sm shadow-glowGold">
                  <Building className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-white text-sm">{rev.title}</h4>
                  <p className="text-xs text-text-muted">{rev.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
