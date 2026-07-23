import { Users, Shield, HardHat } from 'lucide-react';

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
    <section id="team" className="py-24 bg-white relative z-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 text-primary bg-primary/10 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            <Users className="w-4 h-4 text-primary" />
            <span>Engineering & Technical Team</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-text-main leading-tight">
            Our Technical <span className="text-primary">Professionals</span>
          </h2>

          <p className="text-text-secondary text-base">
            Qualified engineers and skilled technicians executing MEP, fire protection, and interior finishing across Dubai.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamSlots.map((slot, idx) => (
            <div
              key={idx}
              className="bg-bg-soft rounded-3xl p-6 border border-border shadow-card hover:shadow-2xl hover:border-primary/40 transition duration-300 group text-center space-y-4"
            >
              <div className="w-24 h-24 mx-auto rounded-full bg-primary/10 border-2 border-primary/20 flex items-center justify-center text-primary group-hover:scale-105 transition duration-300">
                <HardHat className="w-10 h-10" />
              </div>

              <div>
                <h3 className="font-heading font-bold text-base text-text-main group-hover:text-primary transition">
                  {slot.title}
                </h3>
                <p className="text-xs font-semibold text-text-secondary">{slot.role}</p>
              </div>

              <p className="text-[11px] text-text-muted italic">
                {slot.description}
              </p>

              <div className="inline-flex items-center gap-1 bg-primary/10 text-primary px-3 py-1 rounded-full text-[11px] font-bold">
                <Shield className="w-3.5 h-3.5 text-primary" />
                <span>{slot.badge}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
