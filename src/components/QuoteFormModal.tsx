'use client';

import { useState } from 'react';
import { X, CheckCircle2, Zap, ArrowRight, Phone, Loader2, AlertCircle } from 'lucide-react';

interface QuoteFormModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function QuoteFormModal({ isOpen, onClose }: QuoteFormModalProps) {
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

  if (!isOpen) return null;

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
      setTimeout(() => {
        setSubmitted(false);
        setFormData({
          name: '',
          phone: '',
          email: '',
          service: 'Air-Conditioning, Ventilations & Air Filtration Systems',
          message: '',
        });
        onClose();
      }, 3000);
    } catch (err: any) {
      setErrorMessage(err.message || 'An error occurred while submitting your request.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-bg-dark/80 backdrop-blur-sm animate-fadeIn modal-container [cursor:auto_!important]">
      <div className="bg-bg-darkAlt border border-border-dark text-white rounded-3xl p-6 sm:p-8 max-w-lg w-full relative shadow-2xl space-y-6 [cursor:auto_!important]">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-bg-cardDark text-text-muted hover:text-white hover:bg-border-dark transition [cursor:pointer_!important]"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 text-accent-gold text-xs font-bold uppercase">
          <Zap className="w-4 h-4 fill-current" />
          <span>Zeenat Al Kaun Free Quote</span>
        </div>

        <h3 className="text-2xl font-bold font-heading text-white">Request an Official Quote</h3>

        {submitted ? (
          <div className="py-8 text-center space-y-3">
            <CheckCircle2 className="w-16 h-16 text-status-success mx-auto animate-bounce" />
            <h4 className="text-xl font-bold text-white">Request Received!</h4>
            <p className="text-sm text-slate-300">
              Thank you! Our Dubai engineering team will review your inquiry and contact you shortly.
            </p>
          </div>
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
                className="w-full bg-bg-dark border border-border-dark rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-accent-gold transition [cursor:text_!important]"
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
                  className="w-full bg-bg-dark border border-border-dark rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-accent-gold transition [cursor:text_!important]"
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
                  className="w-full bg-bg-dark border border-border-dark rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-accent-gold transition [cursor:text_!important]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Service Required</label>
              <select
                value={formData.service}
                onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                className="w-full bg-bg-dark border border-border-dark rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-accent-gold transition [cursor:pointer_!important]"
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
                rows={3}
                placeholder="Describe your location, scope, or emergency requirements..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-bg-dark border border-border-dark rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-accent-gold transition [cursor:text_!important]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-accent-gold hover:bg-accent-goldHover disabled:opacity-75 disabled:cursor-not-allowed text-bg-dark font-bold text-sm py-3 rounded-xl shadow-glowGold transition flex items-center justify-center gap-2 [cursor:pointer_!important]"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-bg-dark" />
                  <span>Sending Request...</span>
                </>
              ) : (
                <>
                  <span>Submit Request</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            <div className="text-center pt-1">
              <a href="tel:+971551618580" className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-accent-gold transition [cursor:pointer_!important]">
                <Phone className="w-3.5 h-3.5 text-accent-gold" />
                <span>Or Call +971 55 161 8580 Directly</span>
              </a>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
