'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Phone, Mail, MapPin, Menu, X, ChevronRight, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface HeaderProps {
  onOpenQuoteModal: () => void;
}

export default function Header({ onOpenQuoteModal }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About Us', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Process', href: '#process' },
    { name: 'Projects', href: '#projects' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'glass-dark shadow-glass border-b border-border-dark/80'
          : 'bg-white border-b border-border shadow-sm'
      }`}
    >
      {/* Top Bar */}
      <div className="bg-bg-dark text-slate-300 py-2 px-4 text-xs border-b border-border-dark">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-white">
            <a href="tel:+971551618580" className="flex items-center gap-1.5 text-white hover:text-accent-gold transition group">
              <Phone className="w-3.5 h-3.5 text-accent-cyan group-hover:text-accent-gold transition" />
              <span>+971 55 161 8580</span>
            </a>
            <span className="hidden sm:inline text-slate-700">|</span>
            <a href="mailto:info@zeenatkaun.ae" className="flex items-center gap-1.5 text-white hover:text-accent-gold transition group">
              <Mail className="w-3.5 h-3.5 text-accent-cyan group-hover:text-accent-gold transition" />
              <span>info@zeenatkaun.ae</span>
            </a>
            <span className="hidden lg:inline text-slate-700">|</span>
            <div className="hidden lg:flex items-center gap-1.5 text-slate-400">
              <MapPin className="w-3.5 h-3.5 text-accent-gold" />
              <span>Business Bay, Dubai, UAE</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-xs text-accent-gold bg-accent-gold/10 px-3 py-1 rounded-full border border-accent-gold/30 animate-border-glow">
              <ShieldCheck className="w-3.5 h-3.5 text-accent-gold" />
              <span className="font-semibold uppercase tracking-wider">DED Licensed Contractor</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div
        className={`max-w-7xl mx-auto px-4 py-3 flex items-center justify-between transition-all duration-300 ${
          scrolled ? 'py-2' : 'py-3'
        }`}
      >
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group my-1">
          <div className="relative w-48 h-16 sm:w-56 sm:h-20 md:w-64 md:h-20 flex items-center">
            <Image
              src="/images/logo/logo.png"
              alt="Zeenat Al Kaun Electro Mechanical Logo"
              width={0}
              height={0}
              sizes="100vw"
              className="object-contain object-left transition-transform duration-300 group-hover:scale-[1.02] absolute h-[201%] w-[139%] left-0 right-0 bottom-0 top-[-35px] md:top-[-41px] text-transparent"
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
              className={`nav-link-underline text-sm font-semibold transition duration-200 ${
                scrolled
                  ? 'text-slate-200 hover:text-accent-gold'
                  : 'text-text-secondary hover:text-primary'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Action Button & Mobile Toggle */}
        <div className="flex items-center gap-4">
          <button
            onClick={onOpenQuoteModal}
            className="hidden sm:inline-flex items-center gap-2 relative overflow-hidden bg-accent-gold hover:bg-accent-goldHover text-bg-dark font-bold text-sm px-5 py-2.5 rounded-xl shadow-glowGold transition-all duration-300 transform hover:-translate-y-0.5 group"
          >
            {/* Shimmer sweep */}
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out pointer-events-none" />
            <span className="relative z-10">Request a Free Quote</span>
            <ChevronRight className="w-4 h-4 relative z-10 group-hover:translate-x-0.5 transition-transform" />
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`lg:hidden p-2 rounded-lg transition ${
              scrolled
                ? 'bg-white/10 text-white hover:bg-white/20'
                : 'bg-bg-section text-text hover:bg-border'
            }`}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="lg:hidden overflow-hidden glass-dark border-t border-border-dark"
          >
            <div className="px-6 py-6 space-y-4">
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05, duration: 0.2 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-base font-medium text-slate-200 hover:text-accent-gold transition py-1.5 border-b border-border-dark/40"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <div className="pt-4 border-t border-border-dark space-y-3">
                <a
                  href="tel:+971551618580"
                  className="w-full flex items-center justify-center gap-2 bg-primary text-white font-bold py-3 rounded-xl hover:bg-primary-light transition"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call +971 55 161 8580</span>
                </a>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenQuoteModal();
                  }}
                  className="w-full text-center bg-accent-gold hover:bg-accent-goldHover text-bg-dark font-bold py-3 rounded-xl shadow-glowGold transition"
                >
                  Request a Free Quote
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
