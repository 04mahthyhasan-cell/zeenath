'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Phone, Mail, MapPin, ShieldCheck, ArrowRight, Check } from 'lucide-react';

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
    <footer id="contact" className="bg-[#041529] text-text-muted pt-16 pb-8 border-t border-border-dark relative">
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
