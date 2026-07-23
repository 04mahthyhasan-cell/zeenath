'use client';

import { motion } from 'framer-motion';
import { Zap, ShieldAlert, Settings, ArrowRight, Wind, Droplets, Grid, Image as ImageIcon } from 'lucide-react';

interface ServicesSectionProps {
  onOpenQuoteModal: () => void;
}

export default function ServicesSection({ onOpenQuoteModal }: ServicesSectionProps) {
  const services = [
    {
      icon: Wind,
      title: 'Air-Conditioning, Ventilations & Air Filtration Systems Installation & Maintenance',
      description: 'Comprehensive installation, preventative maintenance, ducting, and chiller repairs for optimal indoor climate and air filtration in Dubai.',
      badge: 'HVAC Systems',
    },
    {
      icon: Droplets,
      title: 'Plumbing & Sanitary Installation',
      description: 'Full sanitary pipework installation, drainage systems, water pump maintenance, and fixture fitting for commercial & residential buildings.',
      badge: 'Plumbing',
    },
    {
      icon: Settings,
      title: 'Electromechanical Equipment Installation and Maintenance',
      description: 'Heavy MEP equipment servicing, motor control centers, industrial machinery installation, and routine mechanical maintenance.',
      badge: 'MEP Equipment',
    },
    {
      icon: Zap,
      title: 'Electrical Fittings & Fixtures Repairing & Maintenance',
      description: 'Complete electrical wiring, main distribution panel upgrades, lighting fixtures repair, and 24/7 power diagnostic troubleshooting.',
      badge: 'Electrical',
    },
    {
      icon: ShieldAlert,
      title: 'Fire Retardant Lining Materials Installation',
      description: 'Specialized passive fire protection, certified fire-retardant wall/ceiling linings, and firestopping systems adhering to UAE civil defense codes.',
      badge: 'Fire Protection',
    },
    {
      icon: ImageIcon,
      title: 'Wallpaper Fixing Works',
      description: 'High-end decorative wallpaper application, fabric wall coverings, and precision vinyl fixing for luxury residential & commercial interiors.',
      badge: 'Wallpaper',
    },
    {
      icon: Grid,
      title: 'Floor & Wall Tiling Works',
      description: 'Expert ceramic, porcelain, marble, and granite wall & floor tiling installation for bathroom, kitchen, and commercial fit-outs.',
      badge: 'Tiling & Flooring',
    },
  ];

  return (
    <section id="services" className="py-24 bg-bg-soft relative z-10 overflow-hidden">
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
            <Settings className="w-4 h-4 text-primary" />
            <span>Licensed Activities</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-text-main leading-tight">
            Our 7 Licensed <span className="text-primary">Electromechanical Services</span>
          </h2>

          <p className="text-text-secondary text-base leading-relaxed">
            Delivering DED-licensed MEP contracting, fire safety protection, and interior finishing solutions across Dubai with certified engineers.
          </p>
        </motion.div>

        {/* 7 Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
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
