'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Phone, Mail, MapPin, ShieldCheck, ArrowRight, Check, ExternalLink } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmail('');
      }, 3000);
    }
  };

  return (
    <footer id="contact" className="bg-[#041529] text-text-muted pt-16 pb-8 border-t border-border-dark relative z-10">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
        {/* Col 1: Brand Info & Legal Registration */}
        <div className="lg:col-span-2 space-y-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="relative w-64 h-16 sm:w-72 sm:h-20 md:w-80 md:h-20 flex items-center">
              <Image
                src="/images/logo/logo.png"
                alt="Zeenat Al Kaun Logo"
                fill
                className="object-contain object-left"
              />
            </div>
          </Link>

          <p className="text-text-muted text-sm leading-relaxed max-w-sm">
            <strong>Zeenat Al Kaun Electro Mechanical L.L.C</strong><br />
            Licensed electromechanical contracting, MEP installations, AC ventilation maintenance, plumbing, electrical fittings repair, fire retardant linings, wallpaper fixing, and floor/wall tiling in Dubai, UAE.
          </p>

          <div className="space-y-1.5 text-xs text-slate-300 bg-bg-cardDark p-4 rounded-2xl border border-border-dark w-fit">
            <div className="flex items-center gap-2 text-accent-gold font-bold">
              <ShieldCheck className="w-4 h-4" />
              <span>Dubai Licensing & Compliance:</span>
            </div>
            <p>• DED Licensed Electromechanical Contractor</p>
            <p>• Registered Member of Dubai Chamber</p>
            <p>• Commercial Register Certified Entity</p>
          </div>
        </div>

        {/* Col 2: Quick Links */}
        <div className="space-y-3">
          <h4 className="font-heading font-bold text-white text-base">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {[
              { label: 'Home', href: '#' },
              { label: 'About Us', href: '#about' },
              { label: 'Licensed Services', href: '#services' },
              { label: 'Workflow', href: '#process' },
              { label: 'Projects Showcase', href: '#projects' },
              { label: 'Why Choose Us', href: '#why-us' },
            ].map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="hover:text-accent-gold transition">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3: 7 Licensed Services */}
        <div className="space-y-3">
          <h4 className="font-heading font-bold text-white text-base">7 Licensed Activities</h4>
          <ul className="space-y-2 text-xs text-slate-300">
            {[
              '1. AC & Ventilation Systems',
              '2. Plumbing & Sanitary Work',
              '3. Electromechanical Equipment',
              '4. Wallpaper Fixing Works',
              '5. Floor & Wall Tiling Works',
              '6. Fire Retardant Lining Materials',
              '7. Electrical Fittings & Fixtures',
            ].map((service) => (
              <li key={service} className="hover:text-accent-gold transition cursor-pointer">
                {service}
              </li>
            ))}
          </ul>
        </div>

        {/* Col 4: Registered Office & Contact */}
        <div className="space-y-4">
          <h4 className="font-heading font-bold text-white text-base">Dubai Office</h4>
          
          <div className="text-xs space-y-2 text-slate-300">
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-accent-gold flex-shrink-0 mt-0.5" />
              <span>Office 903, Bay Square Business Bay, Dubai, UAE</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-accent-gold flex-shrink-0" />
              <a href="tel:+971545491252" className="hover:text-accent-gold transition">
                +971 54 549 1252
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-accent-gold flex-shrink-0" />
              <a href="mailto:zeenatal789@gmail.com" className="hover:text-accent-gold transition">
                zeenatal789@gmail.com
              </a>
            </div>
          </div>

          {/* Newsletter */}
          <div className="pt-2 border-t border-border-dark space-y-2">
            <p className="text-xs text-text-muted">Stay updated with MEP & fire safety updates:</p>
            {subscribed ? (
              <div className="flex items-center gap-2 text-status-success text-xs font-bold bg-status-success/10 p-2.5 rounded-xl border border-status-success/30">
                <Check className="w-4 h-4" />
                <span>Subscribed!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <input
                  type="email"
                  required
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-bg-cardDark border border-border-dark rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-accent-gold transition"
                />
                <button
                  type="submit"
                  className="w-full bg-accent-gold text-bg-dark font-bold text-xs py-2 rounded-xl hover:bg-accent-goldHover transition flex items-center justify-center gap-1.5"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Embedded Google Map Section */}
      <div className="max-w-7xl mx-auto px-4 mb-12">
        <div className="bg-bg-cardDark p-4 sm:p-6 rounded-3xl border border-border-dark shadow-2xl space-y-4">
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
      <div className="max-w-7xl mx-auto px-4 pt-8 border-t border-border-dark text-xs flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500">
        <p>&copy; {new Date().getFullYear()} Zeenat Al Kaun Electro Mechanical L.L.C. All rights reserved.</p>
        <div className="flex items-center gap-4 text-slate-400 font-medium">
          <span>DED Licensed</span>
          <span>•</span>
          <span>Dubai Chamber Member</span>
          <span>•</span>
          <span>Commercial Register Certified</span>
        </div>
      </div>
    </footer>
  );
}
