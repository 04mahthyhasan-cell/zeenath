'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, CheckCircle2, ArrowRight, Phone, Building2, Zap, Loader2, AlertCircle } from 'lucide-react';

interface HeroProps {
  onOpenQuoteModal: () => void;
}

export default function Hero({ onOpenQuoteModal }: HeroProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Air-Conditioning, Ventilations & Air Filtration Systems',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage(null);

    try {
      const res = await fetch('/api/send-quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to submit quote request.');
      }

      setSubmitted(true);
      setFormData({
        name: '',
        phone: '',
        email: '',
        service: 'Air-Conditioning, Ventilations & Air Filtration Systems',
        message: '',
      });
    } catch (err: any) {
      setErrorMessage(err.message || 'An error occurred while submitting your request.');
    } finally {
      setLoading(false);
    }
  };

  // 18 Floating Particles (Sparks / Electrical Data Points)
  const particles = [
    { top: '80%', left: '8%', size: 'w-1.5 h-1.5', color: 'bg-accent-gold', duration: '9s', delay: '0s' },
    { top: '75%', left: '18%', size: 'w-2 h-2', color: 'bg-accent-cyan', duration: '12s', delay: '1.5s' },
    { top: '85%', left: '28%', size: 'w-1 h-1', color: 'bg-white', duration: '8s', delay: '0.8s' },
    { top: '70%', left: '38%', size: 'w-2.5 h-2.5', color: 'bg-accent-gold', duration: '14s', delay: '2s' },
    { top: '90%', left: '48%', size: 'w-1.5 h-1.5', color: 'bg-accent-cyan', duration: '10s', delay: '3.2s' },
    { top: '82%', left: '58%', size: 'w-2 h-2', color: 'bg-accent-gold', duration: '11s', delay: '1.1s' },
    { top: '78%', left: '68%', size: 'w-1.5 h-1.5', color: 'bg-white', duration: '13s', delay: '2.5s' },
    { top: '88%', left: '78%', size: 'w-2 h-2', color: 'bg-accent-cyan', duration: '9.5s', delay: '0.4s' },
    { top: '72%', left: '88%', size: 'w-1 h-1', color: 'bg-accent-gold', duration: '10.5s', delay: '3s' },
    { top: '65%', left: '12%', size: 'w-2 h-2', color: 'bg-accent-cyan', duration: '11.5s', delay: '4s' },
    { top: '60%', left: '24%', size: 'w-1.5 h-1.5', color: 'bg-accent-gold', duration: '8.5s', delay: '2.2s' },
    { top: '68%', left: '44%', size: 'w-2 h-2', color: 'bg-white', duration: '12.5s', delay: '1.8s' },
    { top: '62%', left: '54%', size: 'w-1.5 h-1.5', color: 'bg-accent-cyan', duration: '10s', delay: '0.9s' },
    { top: '64%', left: '74%', size: 'w-2.5 h-2.5', color: 'bg-accent-gold', duration: '13.5s', delay: '3.5s' },
    { top: '86%', left: '84%', size: 'w-1.5 h-1.5', color: 'bg-accent-cyan', duration: '9s', delay: '1.7s' },
    { top: '92%', left: '94%', size: 'w-2 h-2', color: 'bg-white', duration: '11s', delay: '2.8s' },
    { top: '76%', left: '32%', size: 'w-1 h-1', color: 'bg-accent-gold', duration: '10.2s', delay: '4.2s' },
    { top: '84%', left: '62%', size: 'w-2 h-2', color: 'bg-accent-cyan', duration: '12.8s', delay: '0.3s' },
  ];

  const stats = [
    { icon: ShieldCheck, label: 'DED Licensed MEP Contractor' },
    { icon: ShieldCheck, label: 'Dubai Chamber Registered' },
    { icon: ShieldCheck, label: 'Commercial Register Certified' },
  ];

  return (
    <section className="relative z-10 overflow-hidden text-white py-16 lg:py-24"
      style={{
        background: 'linear-gradient(135deg, #041529 0%, #062B63 30%, #0A3D91 65%, #075985 100%)',
      }}
    >
      {/* ================================================================ */}
      {/* ANIMATED BACKGROUND LAYER                                        */}
      {/* ================================================================ */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden select-none">

        {/* Radial gold glow center */}
        <div className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 80% 50% at 30% 50%, rgba(244,196,48,0.07) 0%, transparent 70%), radial-gradient(ellipse 60% 40% at 80% 60%, rgba(6,182,212,0.07) 0%, transparent 60%)',
          }}
        />

        {/* Dotted grid */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1.5px,transparent_1.5px)] [background-size:28px_28px]" />

        {/* Sweep beam */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="w-1/3 h-[200%] absolute -top-1/2 left-0 bg-gradient-to-r from-transparent via-accent-gold/8 to-transparent blur-2xl animate-sweep" />
        </div>

        {/* Soft glowing blobs */}
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-primary/30 rounded-full blur-[130px] animate-pulse" />
        <div className="absolute -bottom-32 -right-32 w-[500px] h-[500px] bg-accent-cyan/15 rounded-full blur-[130px] animate-pulse" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-accent-gold/5 rounded-full blur-[100px]" />

        {/* Pulsing Radar / Sonar Rings */}
        <div className="absolute top-12 left-12 w-64 h-64 flex items-center justify-center">
          <div className="absolute w-full h-full rounded-full border border-accent-gold/25 animate-radar" style={{ '--radar-delay': '0s' } as React.CSSProperties} />
          <div className="absolute w-full h-full rounded-full border border-accent-gold/25 animate-radar" style={{ '--radar-delay': '1.8s' } as React.CSSProperties} />
          <div className="absolute w-full h-full rounded-full border border-accent-gold/25 animate-radar" style={{ '--radar-delay': '3.6s' } as React.CSSProperties} />
        </div>

        <div className="absolute bottom-12 right-12 w-64 h-64 flex items-center justify-center">
          <div className="absolute w-full h-full rounded-full border border-accent-cyan/25 animate-radar" style={{ '--radar-delay': '0.9s' } as React.CSSProperties} />
          <div className="absolute w-full h-full rounded-full border border-accent-cyan/25 animate-radar" style={{ '--radar-delay': '2.7s' } as React.CSSProperties} />
        </div>

        {/* Circuit Line SVG */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.14]" xmlns="http://www.w3.org/2000/svg">
          <g fill="none" strokeWidth="1.5" strokeLinecap="round">
            <path d="M0,120 L250,120 L320,190 L600,190 L650,140 L900,140 L980,220 L1400,220" stroke="#F4C430" className="animate-circuit" />
            <path d="M100,450 L350,450 L420,380 L750,380 L820,450 L1200,450" stroke="#F4C430" className="animate-circuit" style={{ animationDelay: '-6s' }} />
            <path d="M200,300 L500,300 L580,220 L850,220 L920,290 L1500,290" stroke="#06B6D4" className="animate-circuit" style={{ animationDelay: '-12s' }} />
            <path d="M50,600 L400,600 L480,520 L800,520 L880,590 L1300,590" stroke="#06B6D4" className="animate-circuit" style={{ animationDelay: '-3s' }} />
          </g>
          <g fill="#F4C430" opacity="0.35">
            <circle cx="250" cy="120" r="3.5" /><circle cx="600" cy="190" r="3.5" />
            <circle cx="900" cy="140" r="3.5" /><circle cx="350" cy="450" r="3.5" />
            <circle cx="750" cy="380" r="3.5" />
          </g>
          <g fill="#06B6D4" opacity="0.35">
            <circle cx="500" cy="300" r="3.5" /><circle cx="850" cy="220" r="3.5" />
            <circle cx="400" cy="600" r="3.5" /><circle cx="800" cy="520" r="3.5" />
          </g>
        </svg>

        {/* Floating Sparks */}
        {particles.map((p, i) => (
          <div
            key={i}
            className={`absolute rounded-full opacity-0 animate-particle ${p.size} ${p.color}`}
            style={{
              top: p.top,
              left: p.left,
              boxShadow: '0 0 10px currentColor, 0 0 20px currentColor',
              '--particle-duration': p.duration,
              '--particle-delay': p.delay,
            } as React.CSSProperties}
          />
        ))}
      </div>

      {/* ================================================================ */}
      {/* MAIN HERO CONTENT GRID                                           */}
      {/* ================================================================ */}
      <div className="max-w-7xl mx-auto px-4 relative z-10 grid lg:grid-cols-12 gap-12 items-center">

        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="lg:col-span-7 space-y-7"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 glass border border-accent-gold/30 px-4 py-1.5 rounded-full text-accent-gold text-xs md:text-sm font-semibold tracking-wide shadow-glowGold"
          >
            <Building2 className="w-4 h-4 text-accent-gold" />
            <span>Zeenat Al Kaun Electro Mechanical L.L.C • Dubai, UAE</span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-heading text-white tracking-tight leading-[1.08]"
          >
            Trusted Electromechanical &{' '}
            <span className="relative">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-gold via-amber-200 to-white">
                Fire Safety Solutions
              </span>
            </span>{' '}
            Across Dubai
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.6 }}
            className="text-slate-300 text-base md:text-lg max-w-2xl leading-relaxed"
          >
            DED-licensed MEP contractor specializing in Air-Conditioning & Ventilation, Plumbing, Electromechanical Equipment Maintenance, Electrical Fittings, Fire Retardant Lining Materials, Wallpaper Fixing, and Floor/Wall Tiling.
          </motion.p>

          {/* CTA Row */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.6 }}
            className="flex flex-wrap items-center gap-6 pt-2"
          >
            <div className="flex items-center gap-4">
              <a
                href="tel:+971551618580"
                className="relative group px-6 py-3.5 bg-accent-gold hover:bg-accent-goldHover text-bg-dark font-bold text-sm rounded-xl shadow-glowGold flex items-center gap-2 transition-all duration-300 transform hover:-translate-y-1 overflow-hidden"
              >
                {/* Shimmer */}
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 pointer-events-none" />
                <Phone className="w-4 h-4 fill-current relative z-10" />
                <span className="relative z-10">Call +971 55 161 8580</span>
              </a>
              <div>
                <span className="block text-sm font-bold font-heading text-white">Direct Line / WhatsApp</span>
                <span className="text-xs text-slate-300">Office 903, Business Bay, Dubai</span>
              </div>
            </div>

            {/* Rotating Badge */}
            <div
              className="relative w-20 h-20 flex items-center justify-center group cursor-pointer animate-float-slow"
              onClick={onOpenQuoteModal}
            >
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
          </motion.div>

          {/* Licensed Verification Stats */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="pt-6 border-t border-white/15 flex flex-wrap items-center gap-3 text-xs text-slate-200"
          >
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + i * 0.1, duration: 0.4 }}
                  className="flex items-center gap-2 glass px-3.5 py-2 rounded-xl border border-accent-gold/20 hover:border-accent-gold/50 transition duration-300"
                >
                  <Icon className="w-4 h-4 text-accent-gold" />
                  <span>{stat.label}</span>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>

        {/* Right Column: Quote Request Form — Glass Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
          className="lg:col-span-5"
        >
          <div className="glass-strong p-6 md:p-8 rounded-3xl shadow-glass relative animate-border-glow">
            {/* Corner accent */}
            <div className="absolute top-0 right-0 w-28 h-28 bg-gradient-to-br from-accent-gold/15 to-transparent rounded-bl-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-20 h-20 bg-gradient-to-tr from-accent-cyan/10 to-transparent rounded-tr-full pointer-events-none" />

            {/* Zap icon accent */}
            <div className="absolute -top-4 -left-4 w-9 h-9 bg-accent-gold rounded-xl flex items-center justify-center shadow-glowGold">
              <Zap className="w-5 h-5 text-bg-dark fill-current" />
            </div>

            <h3 className="text-2xl font-bold font-heading text-white mb-2 mt-2">Request a Free Quote</h3>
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
                  Thank you! Our Dubai engineering team will review your inquiry and contact you shortly. A confirmation email has been sent to <strong className="text-white">{formData.email || 'your email'}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-xs text-accent-gold underline hover:text-white transition pt-2"
                >
                  Submit another request
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {errorMessage && (
                  <div className="bg-red-500/10 border border-red-500/30 p-3 rounded-xl flex items-center gap-2 text-xs text-red-400">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ahmed Mansoor"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-bg-dark/80 border border-border-dark rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-accent-gold focus:shadow-glowGold transition"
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
                      className="w-full bg-bg-dark/80 border border-border-dark rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-accent-gold focus:shadow-glowGold transition"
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
                      className="w-full bg-bg-dark/80 border border-border-dark rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-accent-gold focus:shadow-glowGold transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Required Activity</label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full bg-bg-dark/80 border border-border-dark rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-accent-gold focus:shadow-glowGold transition"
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

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Project / Scope Details (Optional)</label>
                  <textarea
                    rows={2}
                    placeholder="Location, building type, timeline, or scope details..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-bg-dark/80 border border-border-dark rounded-xl px-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-accent-gold focus:shadow-glowGold transition resize-none"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: loading ? 1 : 1.02 }}
                  whileTap={{ scale: loading ? 1 : 0.98 }}
                  type="submit"
                  disabled={loading}
                  className="w-full relative overflow-hidden bg-accent-gold hover:bg-accent-goldHover disabled:opacity-75 disabled:cursor-not-allowed text-bg-dark font-bold text-sm py-3.5 rounded-xl shadow-glowGold transition-all duration-300 flex items-center justify-center gap-2 group"
                >
                  <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 pointer-events-none" />
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-bg-dark relative z-10" />
                      <span className="relative z-10">Sending Request...</span>
                    </>
                  ) : (
                    <>
                      <span className="relative z-10">Submit Quote Request</span>
                      <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition" />
                    </>
                  )}
                </motion.button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
