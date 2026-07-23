'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      name: 'Robert Vance',
      role: 'Commercial Facility Manager',
      rating: 5,
      comment: 'Eltrix handled our entire office building rewiring and transformer upgrade. Fast, professional, and completely transparent with timelines. Zero downtime for our staff.',
    },
    {
      name: 'Sarah Jenkins',
      role: 'Homeowner',
      rating: 5,
      comment: 'Called them at 10 PM during a sudden storm when my main breaker tripped and wouldn’t reset. The technician arrived in 25 minutes and fixed the short safely. Lifesavers!',
    },
    {
      name: 'David Miller',
      role: 'Solar Project Contractor',
      rating: 5,
      comment: 'Outstanding quality in industrial solar tie-ins and inverter setup. Their electrical engineers know the code inside and out. Highly recommended!',
    },
  ];

  return (
    <section className="py-24 bg-bg-dark text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16 space-y-4"
        >
          <div className="inline-flex items-center gap-2 text-accent-gold bg-accent-gold/10 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border border-accent-gold/30">
            <span>Client Testimonials</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-white leading-tight">
            Powered by Trust, <span className="text-accent-gold">Driven by Excellence</span>
          </h2>

          <p className="text-text-muted text-base">
            See what property owners and business managers say about our electrical services.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <motion.div
              key={idx}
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
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                <p className="text-slate-300 text-sm leading-relaxed mb-6 italic">
                  &ldquo;{rev.comment}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-border-dark flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent-gold text-bg-dark font-bold font-heading flex items-center justify-center text-sm shadow-glowGold">
                  {rev.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-heading font-bold text-white text-base">{rev.name}</h4>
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
