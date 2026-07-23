'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Phone, Mail, Zap, ArrowRight, Check } from 'lucide-react';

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
    <footer className="bg-[#041529] text-text-muted pt-16 pb-8 border-t border-border-dark relative">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
        {/* Col 1: Brand Info */}
        <div className="lg:col-span-2 space-y-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="relative w-64 h-16 sm:w-72 sm:h-20 md:w-80 md:h-20 flex items-center">
              <Image
                src="/images/logo/logo.png"
                alt="Eltrix Brand Logo"
                fill
                className="object-contain object-left"
              />
            </div>
          </Link>

          <p className="text-text-muted text-sm leading-relaxed max-w-sm">
            Eltrix Electrical & Mechanical Services delivers licensed, high-precision electrical contracting, 24/7 emergency repair, and renewable solar power integration.
          </p>

          <div className="flex items-center gap-2 text-xs font-semibold text-accent-gold bg-bg-cardDark px-3.5 py-2 rounded-xl border border-border-dark w-fit">
            <Zap className="w-4 h-4 fill-current animate-pulse" />
            <span>Master Electrical Contractor #EL-94820</span>
          </div>
        </div>

        {/* Col 2: Quick Links */}
        <div className="space-y-3">
          <h4 className="font-heading font-bold text-white text-base">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {[
              { label: 'Home', href: '#' },
              { label: 'About Us', href: '#about' },
              { label: 'Our Services', href: '#services' },
              { label: 'Work Process', href: '#process' },
              { label: 'Recent Projects', href: '#projects' },
              { label: 'Meet the Team', href: '#team' },
            ].map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="hover:text-accent-gold transition">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3: Services */}
        <div className="space-y-3">
          <h4 className="font-heading font-bold text-white text-base">Our Services</h4>
          <ul className="space-y-2 text-sm">
            {[
              'Electrical Wiring',
              'Lighting Design',
              'Panel & Breaker Upgrades',
              '24/7 Emergency Repairs',
              'Solar Panel Systems',
              'Industrial Power',
            ].map((service) => (
              <li key={service} className="hover:text-accent-gold transition cursor-pointer">
                {service}
              </li>
            ))}
          </ul>
        </div>

        {/* Col 4: Newsletter & Contact */}
        <div className="space-y-4">
          <h4 className="font-heading font-bold text-white text-base">Stay Updated</h4>
          <p className="text-xs text-text-muted">
            Subscribe for electrical maintenance tips and seasonal safety checklists.
          </p>

          {subscribed ? (
            <div className="flex items-center gap-2 text-status-success text-xs font-bold bg-status-success/10 p-3 rounded-xl border border-status-success/30">
              <Check className="w-4 h-4" />
              <span>Subscribed to newsletter!</span>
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
                className="w-full bg-accent-gold text-bg-dark font-bold text-xs py-2.5 rounded-xl hover:bg-accent-goldHover transition flex items-center justify-center gap-1.5"
              >
                <span>Subscribe</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          )}

          <div className="pt-2 text-xs space-y-1.5 text-text-muted">
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-accent-gold" />
              <span>+1 (000) 123-4567</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-accent-gold" />
              <span>info@eltrix-services.com</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-4 pt-8 border-t border-border-dark text-xs flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500">
        <p>&copy; {new Date().getFullYear()} Eltrix Electrical & Mechanical. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <span className="hover:text-slate-300 transition cursor-pointer">Privacy Policy</span>
          <span className="hover:text-slate-300 transition cursor-pointer">Terms of Service</span>
          <span className="hover:text-slate-300 transition cursor-pointer">Electrical License #EL-94820</span>
        </div>
      </div>
    </footer>
  );
}
