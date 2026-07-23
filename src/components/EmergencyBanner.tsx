import { Phone, Zap, ShieldAlert, ArrowRight } from 'lucide-react';

interface EmergencyBannerProps {
  onOpenQuoteModal: () => void;
}

export default function EmergencyBanner({ onOpenQuoteModal }: EmergencyBannerProps) {
  return (
    <section className="py-16 bg-gradient-to-r from-primary-dark via-bg-dark to-primary text-white relative z-10 overflow-hidden my-12 mx-4 sm:mx-8 lg:mx-auto max-w-7xl rounded-3xl border border-border-dark shadow-2xl">
      {/* Background Graphic */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] opacity-10 pointer-events-none" />

      <div className="relative z-10 p-8 sm:p-12 grid lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-8 space-y-4">
          <div className="inline-flex items-center gap-2 bg-status-danger/10 border border-status-danger/30 px-3.5 py-1 rounded-full text-status-danger text-xs font-bold uppercase tracking-wider">
            <ShieldAlert className="w-4 h-4 animate-bounce" />
            <span>Urgent MEP Repair & Support</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-white leading-tight">
            Need Licensed Electromechanical Repair in Dubai? <br className="hidden sm:inline" />
            <span className="text-accent-gold">Call Our Direct Line Today</span>
          </h2>

          <p className="text-slate-300 text-base max-w-2xl">
            Air conditioning failure, sudden electrical short circuit, or urgent plumbing leak? Our Dubai engineering unit is standing by to assist your property.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="tel:+971545491252"
              className="inline-flex items-center gap-2 bg-accent-gold text-bg-dark font-bold text-sm px-6 py-3.5 rounded-xl shadow-glowGold hover:bg-accent-goldHover transition transform hover:-translate-y-0.5"
            >
              <Phone className="w-4 h-4 fill-current" />
              <span>Call +971 54 549 1252</span>
            </a>

            <button
              onClick={onOpenQuoteModal}
              className="inline-flex items-center gap-2 bg-bg-cardDark hover:bg-border-dark text-white font-bold text-sm px-6 py-3.5 rounded-xl border border-border-dark transition"
            >
              <span>Schedule Site Inspection</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-4 hidden lg:flex justify-end">
          <div className="relative w-48 h-48 rounded-full bg-accent-gold/10 border-4 border-accent-gold/30 flex items-center justify-center animate-glow">
            <Zap className="w-24 h-24 text-accent-gold fill-accent-gold" />
          </div>
        </div>
      </div>
    </section>
  );
}
