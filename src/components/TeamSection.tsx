import Image from 'next/image';
import { Users, Shield } from 'lucide-react';

export default function TeamSection() {
  const team = [
    {
      name: 'Sk Samiul',
      role: 'Founder & CEO',
      image: '/images/2026/06/New-Project-2026-06-25T133726.966.jpg',
      badge: 'Master License #01',
    },
    {
      name: 'Marcus Vance',
      role: 'Senior Electrical Engineer',
      image: '/images/2026/06/New-Project-2026-06-25T133540.774.jpg',
      badge: 'Commercial Lead',
    },
    {
      name: 'Elena Rostova',
      role: 'Industrial & Controls Specialist',
      image: '/images/2026/06/New-Project-2026-06-25T133640.630.jpg',
      badge: 'Safety Auditor',
    },
    {
      name: 'David Thorne',
      role: 'Solar & Renewable Tech',
      image: '/images/2026/06/New-Project-2026-06-25T134229.007.jpg',
      badge: 'Certified Installer',
    },
  ];

  return (
    <section id="team" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 text-primary bg-primary/10 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            <Users className="w-4 h-4 text-primary" />
            <span>Our Leadership & Team</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-text-main leading-tight">
            Meet Our <span className="text-primary">Expert Electricians</span>
          </h2>

          <p className="text-text-secondary text-base">
            Dedicated professionals committed to precision work, electrical safety, and customer satisfaction.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, idx) => (
            <div
              key={idx}
              className="bg-bg-soft rounded-3xl p-6 border border-border shadow-card hover:shadow-2xl hover:border-primary/40 transition duration-300 group text-center space-y-4"
            >
              <div className="relative w-28 h-28 mx-auto rounded-full overflow-hidden border-4 border-white shadow-md bg-bg-section">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover group-hover:scale-110 transition duration-300"
                />
              </div>

              <div>
                <h3 className="font-heading font-bold text-lg text-text-main group-hover:text-primary transition">
                  {member.name}
                </h3>
                <p className="text-xs font-semibold text-text-secondary">{member.role}</p>
              </div>

              <div className="inline-flex items-center gap-1 bg-primary/10 text-primary px-3 py-1 rounded-full text-[11px] font-bold">
                <Shield className="w-3.5 h-3.5 text-primary" />
                <span>{member.badge}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
