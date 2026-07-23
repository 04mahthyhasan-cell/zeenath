'use client';

import { useState } from 'react';
import { X, CheckCircle2, Zap, ArrowRight } from 'lucide-react';

interface QuoteFormModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function QuoteFormModal({ isOpen, onClose }: QuoteFormModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Wiring & Upgrades',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', phone: '', email: '', service: 'Wiring & Upgrades', message: '' });
      onClose();
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-bg-dark/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-bg-darkAlt border border-border-dark text-white rounded-3xl p-6 sm:p-8 max-w-lg w-full relative shadow-2xl space-y-6">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-bg-cardDark text-text-muted hover:text-white hover:bg-border-dark transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 text-accent-gold text-xs font-bold uppercase">
          <Zap className="w-4 h-4 fill-current" />
          <span>Fast Quote Estimate</span>
        </div>

        <h3 className="text-2xl font-bold font-heading text-white">Request a Free Electrical Quote</h3>

        {submitted ? (
          <div className="py-8 text-center space-y-3">
            <CheckCircle2 className="w-16 h-16 text-status-success mx-auto animate-bounce" />
            <h4 className="text-xl font-bold text-white">Request Received!</h4>
            <p className="text-sm text-slate-300">
              Our engineering team will call you back within 15 minutes.
            </p>
          </div>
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
                className="w-full bg-bg-dark border border-border-dark rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-accent-gold transition"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Phone</label>
                <input
                  type="tel"
                  required
                  placeholder="(555) 000-0000"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-bg-dark border border-border-dark rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-accent-gold transition"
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
                  className="w-full bg-bg-dark border border-border-dark rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-accent-gold transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Service Type</label>
              <select
                value={formData.service}
                onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                className="w-full bg-bg-dark border border-border-dark rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-accent-gold transition"
              >
                <option value="Wiring & Upgrades">Wiring & Upgrades</option>
                <option value="Lighting Design">Lighting Design</option>
                <option value="Panel Upgrades">Panel & Breaker Upgrades</option>
                <option value="Emergency Repair">24/7 Emergency Repair</option>
                <option value="Solar Solutions">Solar Power Installation</option>
                <option value="Industrial Services">Industrial Services</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Project Details (Optional)</label>
              <textarea
                rows={3}
                placeholder="Briefly describe your project requirements..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-bg-dark border border-border-dark rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-accent-gold transition"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-accent-gold hover:bg-accent-goldHover text-bg-dark font-bold text-sm py-3 rounded-xl shadow-glowGold transition flex items-center justify-center gap-2"
            >
              <span>Submit Request</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
