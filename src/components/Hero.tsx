'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ShieldCheck, CheckCircle2, ArrowRight, Zap, Play, X, Phone, Building2 } from 'lucide-react';

interface HeroProps {
  onOpenQuoteModal: () => void;
}

export default function Hero({ onOpenQuoteModal }: HeroProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Air-Conditioning, Ventilations & Air Filtration Systems',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', phone: '', email: '', service: 'Air-Conditioning, Ventilations & Air Filtration Systems' });
    }, 4000);
  };

  return (
    <section className="relative bg-gradient-to-br from-primary-dark via-primary to-primary-light text-white py-16 lg:py-24 overflow-hidden">
      {/* Background Overlay */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1.5px,transparent_1.5px)] [background-size:28px_28px] pointer-events-none" />
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-accent-gold/20 rounded-full blur-[120px] pointer-events-none animate-pulse" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-accent-cyan/20 rounded-full blur-[120px] pointer-events-none animate-pulse" />

      <div className="max-w-7xl mx-auto px-4 relative z-10 grid lg:grid-cols-12 gap-12 items-center">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="lg:col-span-7 space-y-6"
        >
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-1.5 rounded-full text-accent-gold text-xs md:text-sm font-semibold tracking-wide shadow-glowGold"
          >
            <Building2 className="w-4 h-4 text-accent-gold" />
            <span>Zeenat Al Kaun Electro Mechanical L.L.C • Dubai, UAE</span>
          </motion.div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-heading text-white tracking-tight leading-[1.1]">
            Trusted Electromechanical &{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-gold via-amber-200 to-white">
              Fire Safety Solutions
            </span>{' '}
            Across Dubai
          </h1>

          <p className="text-slate-200 text-base md:text-lg max-w-2xl leading-relaxed">
            DED-licensed MEP contractor specializing in Air-Conditioning & Ventilation, Plumbing, Electromechanical Equipment Maintenance, Electrical Fittings, Fire Retardant Lining Materials, Wallpaper Fixing, and Floor/Wall Tiling.
          </p>

          {/* Direct Emergency Phone & Circular Badge */}
          <div className="flex flex-wrap items-center gap-6 pt-2">
            <div className="flex items-center gap-4">
              <a
                href="tel:+971545491252"
                className="relative group px-6 py-3.5 bg-accent-gold hover:bg-accent-goldHover text-bg-dark font-bold text-sm rounded-xl shadow-glowGold flex items-center gap-2 transition transform hover:-translate-y-0.5"
              >
                <Phone className="w-4 h-4 fill-current" />
                <span>Call +971 54 549 1252</span>
              </a>
              <div>
                <span className="block text-sm font-bold font-heading text-white">Direct Line / WhatsApp</span>
                <span className="text-xs text-slate-300">Office 903, Business Bay, Dubai</span>
              </div>
            </div>

            {/* Rotating Circle Badge */}
            <div className="relative w-20 h-20 flex items-center justify-center group cursor-pointer" onClick={onOpenQuoteModal}>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 15, ease: 'linear' }}
                className="absolute inset-0"
              >
                <svg viewBox="0 0 100 100" className="w-full h-full fill-accent-gold text-xs font-bold font-heading">
                  <path id="circlePath" d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" fill="none" />
                  <text className="tracking-widest uppercase text-[10px]" fill="#F4C430">
                    <textPath href="#circlePath">REQUEST QUOTE • DUBAI MEP •</textPath>
                  </text>
                </svg>
              </motion.div>
              <div className="w-9 h-9 bg-accent-gold text-bg-dark rounded-full flex items-center justify-center shadow-glowGold group-hover:scale-110 transition">
                <ArrowRight className="w-4 h-4 -rotate-45 group-hover:rotate-0 transition duration-300" />
              </div>
            </div>
          </div>

          {/* Licensed Verification Stats - Summarized */}
          <div className="pt-6 border-t border-white/20 flex flex-wrap items-center gap-6 text-xs text-slate-200">
            <div className="flex items-center gap-2 bg-white/10 px-3.5 py-2 rounded-xl border border-white/15">
              <ShieldCheck className="w-4 h-4 text-accent-gold" />
              <span>DED Licensed MEP Contractor</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 px-3.5 py-2 rounded-xl border border-white/15">
              <ShieldCheck className="w-4 h-4 text-accent-gold" />
              <span>Dubai Chamber Registered</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 px-3.5 py-2 rounded-xl border border-white/15">
              <ShieldCheck className="w-4 h-4 text-accent-gold" />
              <span>Commercial Register Certified</span>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Quote Request Form */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
          className="lg:col-span-5"
        >
          <div className="bg-bg-cardDark/95 backdrop-blur-2xl border border-border-dark p-6 md:p-8 rounded-3xl shadow-2xl relative hover:border-accent-gold/40 transition duration-300">
            <div className="absolute top-0 right-0 w-28 h-28 bg-accent-gold/10 rounded-bl-full pointer-events-none" />

            <h3 className="text-2xl font-bold font-heading text-white mb-2">Request a Free Quote</h3>
            <p className="text-xs text-text-muted mb-6">
              Get an official estimate for any of our 7 licensed electromechanical services in Dubai.
            </p>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-status-success/10 border border-status-success/30 p-6 rounded-2xl text-center space-y-3"
              >
                <CheckCircle2 className="w-12 h-12 text-status-success mx-auto animate-bounce" />
                <h4 className="font-bold text-lg text-white">Quote Request Received!</h4>
                <p className="text-xs text-slate-300">
                  Thank you! Our Dubai engineering team will review your inquiry and contact you shortly.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ahmed Mansoor"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-bg-dark/90 border border-border-dark rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-accent-gold transition"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Phone / WhatsApp</label>
                    <input
                      type="tel"
                      required
                      placeholder="+971 50 000 0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-bg-dark/90 border border-border-dark rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-accent-gold transition"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Email</label>
                    <input
                      type="email"
                      required
                      placeholder="name@company.ae"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-bg-dark/90 border border-border-dark rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-accent-gold transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Required Activity</label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full bg-bg-dark/90 border border-border-dark rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-accent-gold transition"
                  >
                    <option value="Air-Conditioning, Ventilations & Air Filtration Systems">1. Air-Conditioning, Ventilations & Filtration</option>
                    <option value="Plumbing & Sanitary Installation">2. Plumbing & Sanitary Installation</option>
                    <option value="Electromechanical Equipment Installation & Maintenance">3. Electromechanical Equipment Maintenance</option>
                    <option value="Wallpaper Fixing Works">4. Wallpaper Fixing Works</option>
                    <option value="Floor & Wall Tiling Works">5. Floor & Wall Tiling Works</option>
                    <option value="Fire Retardant Lining Materials Installation">6. Fire Retardant Lining Materials Installation</option>
                    <option value="Electrical Fittings & Fixtures Repairing & Maintenance">7. Electrical Fittings & Fixtures Repairing & Maintenance</option>
                  </select>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full bg-accent-gold hover:bg-accent-goldHover text-bg-dark font-bold text-sm py-3.5 rounded-xl shadow-glowGold transition flex items-center justify-center gap-2 group"
                >
                  <span>Submit Quote Request</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                </motion.button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
