import { motion } from 'framer-motion';
import { Users, Shield, HardHat } from 'lucide-react';

const gradients = [
  'from-primary to-accent-cyan',
  'from-accent-gold to-accent-orange',
  'from-accent-cyan to-primary-light',
  'from-accent-orange to-accent-gold',
];

export default function TeamSection() {
  const teamSlots = [
    {
      title: 'Management & Technical Direction',
      role: 'Executive Leadership',
      badge: 'Zeenat Al Kaun',
      description: '[Client Leadership Profile & Photo Slot — To be provided by client]',
    },
    {
      title: 'Senior Electromechanical Engineer',
      role: 'MEP Project Operations',
      badge: 'Dubai Certified',
      description: '[Senior Engineer Bio & Photo Slot — To be provided by client]',
    },
    {
      title: 'HVAC & Plumbing Team Lead',
      role: 'Air-Conditioning & Sanitary',
      badge: 'Specialist Lead',
      description: '[Technical Lead Bio & Photo Slot — To be provided by client]',
    },
    {
      title: 'Fire Safety & Fit-Out Supervisor',
      role: 'Fire Retardant & Finishing',
      badge: 'Compliance Specialist',
      description: '[Supervisor Bio & Photo Slot — To be provided by client]',
    },
  ];

  return (
    <section
      id="team"
      className="py-24 relative z-10 overflow-hidden"
      style={{
        background: 'linear-gradient(160deg, #ffffff 0%, #f8fafc 50%, #F1F5F9 100%)',
      }}
    >
      {/* Subtle grid */}
      <div className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='30' cy='30' r='1' fill='%230A3D91' opacity='0.1'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-white"
            style={{ background: 'linear-gradient(135deg, #0A3D91, #06B6D4)' }}
          >
            <Users className="w-4 h-4" />
            <span>Engineering & Technical Team</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-text-main leading-tight">
            Our Technical{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent-cyan">
              Professionals
            </span>
          </h2>

          <p className="text-text-secondary text-base">
            Qualified engineers and skilled technicians executing MEP, fire protection, and interior finishing across Dubai.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamSlots.map((slot, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -8 }}
              className="bg-white rounded-3xl p-6 border border-border shadow-card hover:shadow-xl hover:border-primary/30 transition duration-300 group text-center space-y-4 relative overflow-hidden"
            >
              {/* Top gradient accent */}
              <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${gradients[idx]}`} />

              {/* Avatar */}
              <div className={`w-24 h-24 mx-auto rounded-full bg-gradient-to-br ${gradients[idx]} p-0.5 group-hover:scale-105 transition duration-300`}>
                <div className="w-full h-full rounded-full bg-bg-soft flex items-center justify-center">
                  <HardHat className="w-10 h-10 text-primary group-hover:text-accent-gold transition" />
                </div>
              </div>

              <div>
                <h3 className="font-heading font-bold text-base text-text-main group-hover:text-primary transition">
                  {slot.title}
                </h3>
                <p className="text-xs font-semibold text-text-secondary mt-1">{slot.role}</p>
              </div>

              <p className="text-[11px] text-text-muted italic">{slot.description}</p>

              <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold text-white bg-gradient-to-r ${gradients[idx]}`}>
                <Shield className="w-3.5 h-3.5" />
                <span>{slot.badge}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
