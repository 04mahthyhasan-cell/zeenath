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
      featured: true,
      gradientFrom: 'from-primary-dark',
      gradientTo: 'to-primary',
      accentColor: 'text-accent-cyan',
      iconBg: 'bg-accent-cyan/15',
      iconColor: 'text-accent-cyan',
    },
    {
      icon: Droplets,
      title: 'Plumbing & Sanitary Installation',
      description: 'Full sanitary pipework installation, drainage systems, water pump maintenance, and fixture fitting for commercial & residential buildings.',
      badge: 'Plumbing',
      featured: false,
      accentColor: 'text-primary-light',
      iconBg: 'bg-primary/10',
      iconColor: 'text-primary',
    },
    {
      icon: Settings,
      title: 'Electromechanical Equipment Installation and Maintenance',
      description: 'Heavy MEP equipment servicing, motor control centers, industrial machinery installation, and routine mechanical maintenance.',
      badge: 'MEP Equipment',
      featured: false,
      accentColor: 'text-accent-gold',
      iconBg: 'bg-accent-gold/10',
      iconColor: 'text-accent-gold',
    },
    {
      icon: Zap,
      title: 'Electrical Fittings & Fixtures Repairing & Maintenance',
      description: 'Complete electrical wiring, main distribution panel upgrades, lighting fixtures repair, and 24/7 power diagnostic troubleshooting.',
      badge: 'Electrical',
      featured: false,
      accentColor: 'text-accent-gold',
      iconBg: 'bg-accent-gold/10',
      iconColor: 'text-accent-gold',
    },
    {
      icon: ShieldAlert,
      title: 'Fire Retardant Lining Materials Installation',
      description: 'Specialized passive fire protection, certified fire-retardant wall/ceiling linings, and firestopping systems adhering to UAE civil defense codes.',
      badge: 'Fire Protection',
      featured: false,
      accentColor: 'text-accent-orange',
      iconBg: 'bg-accent-orange/10',
      iconColor: 'text-accent-orange',
    },
    {
      icon: ImageIcon,
      title: 'Wallpaper Fixing Works',
      description: 'High-end decorative wallpaper application, fabric wall coverings, and precision vinyl fixing for luxury residential & commercial interiors.',
      badge: 'Wallpaper',
      featured: false,
      accentColor: 'text-accent-cyan',
      iconBg: 'bg-accent-cyan/10',
      iconColor: 'text-accent-cyan',
    },
    {
      icon: Grid,
      title: 'Floor & Wall Tiling Works',
      description: 'Expert ceramic, porcelain, marble, and granite wall & floor tiling installation for bathroom, kitchen, and commercial fit-outs.',
      badge: 'Tiling & Flooring',
      featured: false,
      accentColor: 'text-primary-light',
      iconBg: 'bg-primary/10',
      iconColor: 'text-primary',
    },
  ];

  const featuredService = services[0];
  const regularServices = services.slice(1);

  return (
    <section id="services" className="py-24 relative z-10 overflow-hidden"
      style={{
        background: 'linear-gradient(170deg, #f8fafc 0%, #F1F5F9 40%, #e8f0fb 100%)',
      }}
    >
      {/* Diagonal hatch pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 40L40 0' stroke='%230A3D91' stroke-width='0.4' opacity='0.2'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <div
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-white"
            style={{ background: 'linear-gradient(135deg, #0A3D91, #06B6D4)' }}
          >
            <Settings className="w-4 h-4 text-white" />
            <span>Licensed Activities</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-text-main leading-tight">
            Our 7 Licensed{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent-cyan">
              Electromechanical Services
            </span>
          </h2>

          <p className="text-text-secondary text-base leading-relaxed">
            Delivering DED-licensed MEP contracting, fire safety protection, and interior finishing solutions across Dubai with certified engineers.
          </p>
        </motion.div>

        {/* Featured Card — Full Width */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          whileHover={{ y: -6 }}
          className="mb-8 card-glow-border rounded-3xl overflow-hidden shadow-industrial group cursor-pointer relative"
          onClick={onOpenQuoteModal}
        >
          <div className="relative p-8 md:p-10"
            style={{ background: 'linear-gradient(135deg, #062B63 0%, #0A3D91 50%, #075985 100%)' }}
          >
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#06B6D4_1px,transparent_1px)] [background-size:24px_24px]" />
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent-cyan/10 rounded-full blur-[80px]" />

            <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-8">
              <div className="w-16 h-16 md:w-20 md:h-20 bg-accent-cyan/20 border border-accent-cyan/40 text-accent-cyan rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-accent-cyan group-hover:text-bg-dark shadow-glowCyan transition duration-300">
                <Wind className="w-8 h-8 md:w-10 md:h-10" />
              </div>

              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 bg-accent-cyan/20 text-accent-cyan rounded-full border border-accent-cyan/30">
                    {featuredService.badge}
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 bg-accent-gold/20 text-accent-gold rounded-full border border-accent-gold/30">
                    ★ Most Requested
                  </span>
                </div>
                <h3 className="text-xl md:text-2xl font-bold font-heading text-white group-hover:text-accent-cyan transition">
                  {featuredService.title}
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed max-w-3xl">
                  {featuredService.description}
                </p>
              </div>

              <div className="flex-shrink-0">
                <div className="flex items-center gap-2 text-sm font-bold text-accent-gold group-hover:text-white transition bg-accent-gold/10 border border-accent-gold/30 px-5 py-2.5 rounded-xl hover:bg-accent-gold hover:border-transparent">
                  <span>Book Service</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Regular Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {regularServices.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.07 }}
                whileHover={{ y: -8, scale: 1.01 }}
                className="bg-white rounded-3xl p-7 shadow-card border border-border card-glow-border hover:shadow-2xl transition duration-300 group relative flex flex-col justify-between overflow-hidden"
              >
                {/* Top accent line */}
                <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${
                  idx % 3 === 0 ? 'from-primary to-accent-cyan' :
                  idx % 3 === 1 ? 'from-accent-gold to-accent-orange' :
                  'from-accent-cyan to-primary-light'
                }`} />

                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-14 h-14 ${service.iconBg} ${service.iconColor} rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:shadow-glow transition duration-300`}
                      style={{ transition: 'all 0.3s ease' }}
                    >
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 bg-bg-section text-text-secondary rounded-full group-hover:bg-primary/10 group-hover:text-primary transition">
                      {service.badge}
                    </span>
                  </div>

                  <h3 className={`text-lg font-bold font-heading text-text-main mb-3 group-hover:${service.accentColor} transition line-clamp-2`}>
                    {service.title}
                  </h3>

                  <p className="text-text-secondary text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                <button
                  onClick={onOpenQuoteModal}
                  className="inline-flex items-center gap-2 text-sm font-bold text-text-secondary group-hover:text-primary transition pt-4 border-t border-border"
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
