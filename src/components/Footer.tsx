'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Phone, Mail, MapPin, ShieldCheck, ArrowRight, Check, ExternalLink, Loader2, AlertCircle } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    setErrorMessage(null);

    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to subscribe to updates.');
      }

      setSubscribed(true);
      setEmail('');
      setTimeout(() => {
        setSubscribed(false);
      }, 4000);
    } catch (err: any) {
      setErrorMessage(err.message || 'An error occurred while subscribing.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer id="contact" className="pt-16 pb-0 relative z-10 overflow-hidden"
      style={{
        background: 'linear-gradient(160deg, #041529 0%, #062B63 60%, #041529 100%)',
      }}
    >
      {/* Background circuit pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.07]">
        <div className="absolute inset-0 bg-[radial-gradient(#F4C430_1px,transparent_1px)] [background-size:40px_40px]" />
      </div>

      {/* Radial glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-accent-gold/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Top gold border accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-gold/60 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">

        {/* Main Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12 pt-4">

          {/* Col 1: Brand Info */}
          <div className="lg:col-span-2 space-y-5">
            <Link href="/" className="flex items-center gap-3">
              <div className="relative w-64 h-16 sm:w-72 sm:h-20 flex items-center">
                <Image
                  src="/images/logo/logo.png"
                  alt="Zeenat Al Kaun Logo"
                  width={0}
                  height={0}
                  sizes="100vw"
                  className="object-contain object-left absolute h-[201%] w-[139%] left-0 right-0 bottom-0 top-[-35px] md:top-[-41px] text-transparent"
                />
              </div>
            </Link>

            <p className="text-text-muted text-sm leading-relaxed max-w-sm">
              <strong className="text-slate-300">Zeenat Al Kaun Electro Mechanical L.L.C</strong><br />
              Licensed electromechanical contracting, MEP installations, AC ventilation maintenance, plumbing, electrical fittings repair, fire retardant linings, wallpaper fixing, and floor/wall tiling in Dubai, UAE.
            </p>

            {/* Compliance Badge — glass with gold glow */}
            <div className="glass-dark p-4 rounded-2xl w-fit animate-border-glow">
              <div className="flex items-center gap-2 text-accent-gold font-bold text-xs mb-2">
                <ShieldCheck className="w-4 h-4" />
                <span>Dubai Licensing & Compliance:</span>
              </div>
              {[
                'DED Licensed Electromechanical Contractor',
                'Registered Member of Dubai Chamber',
                'Commercial Register Certified Entity',
              ].map((item) => (
                <p key={item} className="text-xs text-slate-300 flex items-center gap-2 mb-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-gold/70 flex-shrink-0" />
                  {item}
                </p>
              ))}
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="font-heading font-bold text-white text-base relative">
              Quick Links
              <span className="absolute -bottom-1.5 left-0 w-8 h-0.5 bg-gradient-to-r from-accent-gold to-transparent rounded-full" />
            </h4>
            <ul className="space-y-2.5 text-sm mt-4">
              {[
                { label: 'Home', href: '#' },
                { label: 'About Us', href: '#about' },
                { label: 'Licensed Services', href: '#services' },
                { label: 'Workflow', href: '#process' },
                { label: 'Projects Showcase', href: '#projects' },
                { label: 'Why Choose Us', href: '#why-us' },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-text-muted hover:text-accent-gold transition flex items-center gap-1.5 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition text-accent-gold" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: 7 Licensed Services */}
          <div className="space-y-4">
            <h4 className="font-heading font-bold text-white text-base relative">
              7 Licensed Activities
              <span className="absolute -bottom-1.5 left-0 w-8 h-0.5 bg-gradient-to-r from-accent-cyan to-transparent rounded-full" />
            </h4>
            <ul className="space-y-2 text-xs text-slate-300 mt-4">
              {[
                '1. AC & Ventilation Systems',
                '2. Plumbing & Sanitary Work',
                '3. Electromechanical Equipment',
                '4. Wallpaper Fixing Works',
                '5. Floor & Wall Tiling Works',
                '6. Fire Retardant Lining Materials',
                '7. Electrical Fittings & Fixtures',
              ].map((service) => (
                <li
                  key={service}
                  className="hover:text-accent-gold transition cursor-pointer flex items-start gap-1.5"
                >
                  <span className="w-1 h-1 rounded-full bg-accent-cyan/60 flex-shrink-0 mt-1.5" />
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Office & Contact */}
          <div className="space-y-4">
            <h4 className="font-heading font-bold text-white text-base relative">
              Dubai Office
              <span className="absolute -bottom-1.5 left-0 w-8 h-0.5 bg-gradient-to-r from-accent-gold to-transparent rounded-full" />
            </h4>

            {/* Glass contact card */}
            <div className="glass-dark p-4 rounded-2xl border border-border-dark space-y-3 mt-4">
              <div className="flex items-start gap-2 text-xs text-slate-300">
                <MapPin className="w-4 h-4 text-accent-gold flex-shrink-0 mt-0.5" />
                <span>Office 903, Bay Square Business Bay, Dubai, UAE</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <Phone className="w-4 h-4 text-accent-gold flex-shrink-0" />
                <a href="tel:+971551618580" className="text-slate-300 hover:text-accent-gold transition">
                  +971 55 161 8580
                </a>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <Mail className="w-4 h-4 text-accent-gold flex-shrink-0" />
                <a href="mailto:info@zeenatkaun.ae" className="text-slate-300 hover:text-accent-gold transition">
                  info@zeenatkaun.ae
                </a>
              </div>
            </div>

            {/* Newsletter */}
            <div className="space-y-2">
              <p className="text-xs text-text-muted">Stay updated with MEP & fire safety updates:</p>
              {subscribed ? (
                <div className="flex items-center gap-2 text-status-success text-xs font-bold glass-dark p-2.5 rounded-xl border border-status-success/30">
                  <Check className="w-4 h-4" />
                  <span>Subscribed! Check your inbox.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="space-y-2">
                  {errorMessage && (
                    <div className="bg-red-500/10 border border-red-500/30 p-2 rounded-lg flex items-center gap-1.5 text-[11px] text-red-400">
                      <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}
                  <input
                    type="email"
                    required
                    placeholder="Your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full glass-dark border border-border-dark rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-accent-gold transition"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full relative overflow-hidden bg-accent-gold text-bg-dark font-bold text-xs py-2.5 rounded-xl hover:bg-accent-goldHover disabled:opacity-75 disabled:cursor-not-allowed transition flex items-center justify-center gap-1.5 group shadow-glowGold"
                  >
                    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 pointer-events-none" />
                    {loading ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin text-bg-dark relative z-10" />
                        <span className="relative z-10">Subscribing...</span>
                      </>
                    ) : (
                      <>
                        <span className="relative z-10">Subscribe</span>
                        <ArrowRight className="w-3.5 h-3.5 relative z-10" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Embedded Google Map */}
        <div className="mb-12">
          <div className="glass-dark p-4 sm:p-6 rounded-3xl border border-border-dark shadow-glass space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-white">
                <MapPin className="w-5 h-5 text-accent-gold" />
                <span className="font-heading font-bold text-base">Registered Location — Office 903, Bay Square, Business Bay, Dubai</span>
              </div>
              <a
                href="https://maps.google.com/?q=Bay+Square+Business+Bay+Dubai"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-gold hover:text-accent-goldHover transition"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="relative w-full h-72 rounded-2xl overflow-hidden border border-border-dark shadow-inner">
              <iframe
                title="Zeenat Al Kaun Office Location - Bay Square Business Bay Dubai"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3610.1786520337036!2d55.27660527607738!3d25.180373833190867!2m3!1f0!0f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f6832607d7dc5%3A0xb351bf6fb7ec156!2sBay%20Square%2C%20Business%20Bay%20-%20Dubai!5e0!3m2!1sen!2sae!4v1700000000000!5m2!1sen!2sae"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full filter grayscale contrast-125 brightness-90 hover:grayscale-0 transition duration-500"
              />
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="relative">
          {/* Gold gradient top border */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-gold/50 to-transparent" />

          <div className="py-8 text-xs flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500">
            <p className="text-slate-400">
              &copy; {new Date().getFullYear()} Zeenat Al Kaun Electro Mechanical L.L.C. All rights reserved.
            </p>
            <div className="flex items-center gap-4 font-medium">
              {['DED Licensed', 'Dubai Chamber Member', 'Commercial Register Certified'].map((item, idx) => (
                <span key={item} className="flex items-center gap-2">
                  {idx > 0 && <span className="text-slate-700">•</span>}
                  <span className="hover:text-accent-gold transition cursor-default">{item}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
