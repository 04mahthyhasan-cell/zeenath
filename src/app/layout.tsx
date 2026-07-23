import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Kanit } from 'next/font/google';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

const kanit = Kanit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-kanit',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Eltrix - Powering Your Home With Trusted Electrical Services',
  description: 'Expert Electrical & Mechanical Solutions, 24/7 Emergency Repairs, Wiring, Lighting Design, and Solar Installation by Certified Electricians.',
  keywords: ['Electrical Services', 'Electrician', 'Solar Panel Installation', 'Wiring', 'Emergency Electrician', 'Eltrix'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${jakarta.variable} ${kanit.variable}`}>
      <body className="antialiased selection:bg-brand-primary selection:text-brand-dark">
        {children}
      </body>
    </html>
  );
}
