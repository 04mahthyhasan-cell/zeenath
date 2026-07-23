'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Phone, Mail, Clock, Zap, Menu, X, ChevronRight } from 'lucide-react';

interface HeaderProps {
  onOpenQuoteModal: () => void;
}

export default function Header({ onOpenQuoteModal }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About Us', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Process', href: '#process' },
    { name: 'Projects', href: '#projects' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Team', href: '#team' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full shadow-md bg-white border-b border-border">
      {/* Top Bar */}
      <div className="bg-bg-dark text-slate-300 py-2.5 px-4 text-xs md:text-sm border-b border-border-dark">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-slate-300">
            <a href="tel:+10001234567" className="flex items-center gap-1.5 hover:text-primary-light transition">
              <Phone className="w-3.5 h-3.5 text-primary-light" />
              <span>+1 (000) 123-4567</span>
            </a>
            <span className="hidden sm:inline text-slate-700">|</span>
            <a href="mailto:info@eltrix-services.com" className="flex items-center gap-1.5 hover:text-primary-light transition">
              <Mail className="w-3.5 h-3.5 text-primary-light" />
              <span>info@eltrix-services.com</span>
            </a>
            <span className="hidden lg:inline text-slate-700">|</span>
            <div className="hidden lg:flex items-center gap-1.5 text-slate-400">
              <Clock className="w-3.5 h-3.5 text-accent-gold" />
              <span>Mon - Sat: 8:00 AM - 6:00 PM</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 text-xs text-accent-gold bg-accent-gold/10 px-2.5 py-1 rounded-full border border-accent-gold/30">
              <Zap className="w-3.5 h-3.5 fill-accent-gold animate-pulse" />
              <span className="font-semibold uppercase tracking-wider">24/7 Emergency Service</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group my-1">
          <div className="relative w-64 h-16 sm:w-72 sm:h-20 md:w-80 md:h-20 flex items-center">
            <Image
              src="/images/logo/logo.png"
              alt="Eltrix Brand Logo"
              fill
              className="object-contain object-left"
              priority
            />
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-semibold text-text-secondary hover:text-primary transition duration-200"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Action Button & Mobile Toggle */}
        <div className="flex items-center gap-4">
          <button
            onClick={onOpenQuoteModal}
            className="hidden sm:inline-flex items-center gap-2 bg-accent-gold hover:bg-accent-goldHover text-bg-dark font-bold text-sm px-5 py-2.5 rounded-xl shadow-glowGold transition transform hover:-translate-y-0.5"
          >
            <span>Request Quote</span>
            <ChevronRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg bg-bg-section text-text hover:bg-border transition"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-bg-dark text-white px-6 py-6 space-y-4 border-t border-border-dark animate-fadeIn">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-medium text-slate-200 hover:text-primary-light transition py-1"
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 border-t border-border-dark">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuoteModal();
              }}
              className="w-full text-center bg-accent-gold hover:bg-accent-goldHover text-bg-dark font-bold py-3 rounded-xl shadow-glowGold"
            >
              Request a Free Quote
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
