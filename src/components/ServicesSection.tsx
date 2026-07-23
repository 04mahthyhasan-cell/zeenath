'use client';

import { motion } from 'framer-motion';
import { Zap, Sun, ShieldAlert, Cpu, Lightbulb, Settings, ArrowRight } from 'lucide-react';

interface ServicesSectionProps {
  onOpenQuoteModal: () => void;
}

export default function ServicesSection({ onOpenQuoteModal }: ServicesSectionProps) {
  const services = [
    {
      icon: Zap,
      title: 'Electrical Wiring & Upgrades',
      description: 'Complete rewiring for new constructions, historic homes, and commercial spaces with safety code assurance.',
      badge: 'Popular',
    },
    {
      icon: Lightbulb,
      title: 'Smart Lighting Design',
      description: 'Custom indoor & architectural exterior LED lighting systems, dimmers, and automated smart controls.',
      badge: 'Efficient',
    },
    {
      icon: Cpu,
      title: 'Panel & Circuit Breakers',
      description: 'Heavy-capacity breaker panel upgrades to support high-power machinery, modern appliances, and EV chargers.',
      badge: 'Essential',
    },
    {
      icon: ShieldAlert,
      title: '24/7 Emergency Repairs',
      description: 'Rapid response for sudden power outages, burnt breakers, exposed wires, and critical electrical hazards.',
      badge: '24/7 Response',
    },
    {
      icon: Sun,
      title: 'Solar & Renewable Systems',
      description: 'Clean energy solar panel installations, battery storage integration, and grid tie-in solutions.',
      badge: 'Eco Friendly',
    },
    {
      icon: Settings,
      title: 'Industrial Mechanical Power',
      description: '3-phase power distribution, motor controls, transformer setups, and routine commercial maintenance.',
      badge: 'Industrial',
    },
  ];

  return (
    <section id="services" className="py-24 bg-bg-soft relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <div className="inline-flex items-center gap-2 text-primary bg-primary/10 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            <Zap className="w-4 h-4 text-primary" />
            <span>Our Comprehensive Solutions</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-text-main leading-tight">
            Powering Your Property with <span className="text-primary">Professional Service</span>
          </h2>

          <p className="text-text-secondary text-base leading-relaxed">
            We provide full-spectrum electrical and mechanical solutions tailored to residential, commercial, and industrial clients.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -8, scale: 1.01 }}
                className="bg-white rounded-3xl p-8 shadow-card border border-border hover:border-primary/50 hover:shadow-2xl transition duration-300 group relative flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center group-hover:bg-primary group-hover:text-white group-hover:shadow-glow transition duration-300">
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 bg-bg-section text-text-secondary rounded-full group-hover:bg-primary/10 group-hover:text-primary transition">
                      {service.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold font-heading text-text-main mb-3 group-hover:text-primary transition">
                    {service.title}
                  </h3>

                  <p className="text-text-secondary text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                <button
                  onClick={onOpenQuoteModal}
                  className="inline-flex items-center gap-2 text-sm font-bold text-text-main group-hover:text-primary transition pt-4 border-t border-border"
                >
                  <span>Book Service</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
