'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ShieldCheck, CheckCircle2, ArrowRight, Zap, Play, X } from 'lucide-react';

interface HeroProps {
  onOpenQuoteModal: () => void;
}

export default function Hero({ onOpenQuoteModal }: HeroProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Wiring & Installation',
  });
  const [submitted, setSubmitted] = useState(false);
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', phone: '', email: '', service: 'Wiring & Installation' });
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
            <Zap className="w-4 h-4 fill-accent-gold animate-bounce" />
            <span>Welcome to Eltrix Electrical</span>
          </motion.div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-heading text-white tracking-tight leading-[1.1]">
            Powering Your Home With Trusted{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-gold via-amber-200 to-white underline decoration-accent-gold/40 decoration-wavy underline-offset-8">
              Electrical Services
            </span>
          </h1>

          <p className="text-slate-200 text-base md:text-lg max-w-2xl leading-relaxed">
            From residential wiring upgrades to heavy industrial maintenance, our certified technicians deliver safe, code-compliant, and energy-efficient electrical solutions.
          </p>

          {/* Video Play & Circular Badge */}
          <div className="flex flex-wrap items-center gap-6 pt-2">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsVideoOpen(true)}
                className="relative group w-14 h-14 bg-accent-gold text-bg-dark rounded-full flex items-center justify-center shadow-glowGold transition transform hover:scale-110"
                aria-label="Play introduction video"
              >
                <span className="absolute inset-0 rounded-full bg-accent-gold/50 animate-ping" />
                <Play className="w-6 h-6 fill-current translate-x-0.5" />
              </button>
              <div>
                <span className="block text-sm font-bold font-heading text-white">Watch Work Demonstration</span>
                <span className="text-xs text-slate-300">See our master team in action</span>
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
                    <textPath href="#circlePath">GET IN TOUCH • GET IN TOUCH •</textPath>
                  </text>
                </svg>
              </motion.div>
              <div className="w-9 h-9 bg-accent-gold text-bg-dark rounded-full flex items-center justify-center shadow-glowGold group-hover:scale-110 transition">
                <ArrowRight className="w-4 h-4 -rotate-45 group-hover:rotate-0 transition duration-300" />
              </div>
            </div>
          </div>

          {/* Social Proof Stats */}
          <div className="pt-6 border-t border-white/20 flex flex-wrap items-center gap-8">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-3">
                {['/images/2026/06/New-Project-2026-06-25T133540.774.jpg', '/images/2026/06/New-Project-2026-06-25T134229.007.jpg', '/images/2026/06/New-Project-2026-06-25T133726.966.jpg', '/images/2026/06/New-Project-2026-06-25T134317.091.jpg'].map((img, i) => (
                  <div key={i} className="relative w-10 h-10 rounded-full border-2 border-primary-dark overflow-hidden bg-bg-dark shadow-md">
                    <Image src={img} alt="User rating avatar" fill className="object-cover" />
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 text-accent-gold text-xs">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                  <span className="font-extrabold text-white ml-1">4.5 Rating</span>
                </div>
                <p className="text-xs text-slate-200">Positive reviews (Out of 5) • 10k+ satisfied clients</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Form Card */}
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
              Get an instant cost estimate for your electrical or mechanical project.
            </p>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-status-success/10 border border-status-success/30 p-6 rounded-2xl text-center space-y-3"
              >
                <CheckCircle2 className="w-12 h-12 text-status-success mx-auto animate-bounce" />
                <h4 className="font-bold text-lg text-white">Request Submitted!</h4>
                <p className="text-xs text-slate-300">
                  Thank you! Our master electrician will contact you within 15 minutes.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-bg-dark/90 border border-border-dark rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-accent-gold transition"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      required
                      placeholder="(555) 000-0000"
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
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-bg-dark/90 border border-border-dark rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-accent-gold transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Required Service</label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full bg-bg-dark/90 border border-border-dark rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-accent-gold transition"
                  >
                    <option value="Wiring & Installation">Wiring & Installation</option>
                    <option value="Lighting Design">Lighting Design</option>
                    <option value="Panel Upgrades">Panel & Breaker Upgrades</option>
                    <option value="Emergency Repair">24/7 Emergency Repair</option>
                    <option value="Solar Solutions">Solar Energy Installation</option>
                    <option value="Industrial Maintenance">Industrial & Mechanical</option>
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

      {/* Video Modal Lightbox */}
      <AnimatePresence>
        {isVideoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          >
            <div className="relative w-full max-w-4xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border border-border-dark">
              <button
                onClick={() => setIsVideoOpen(false)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/70 text-white hover:bg-accent-gold hover:text-bg-dark transition"
              >
                <X className="w-6 h-6" />
              </button>
              <iframe
                src="https://www.youtube.com/embed/VhBl3dHT5SY?autoplay=1"
                title="Eltrix Introduction Video"
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
