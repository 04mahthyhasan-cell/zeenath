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
  title: 'Zeenat Al Kaun Electro Mechanical L.L.C - MEP & Electromechanical Contracting Dubai',
  description: 'Licensed Electromechanical Contracting & Maintenance in Dubai, UAE (DED License #1634315). Air Conditioning, Plumbing, Electrical Fittings, Fire Retardant Lining, and Interior Fit-Out.',
  keywords: [
    'Electromechanical Contractor Dubai',
    'MEP Company Dubai',
    'AC Maintenance Business Bay',
    'Plumbing Services Dubai',
    'Electrical Repair Dubai',
    'Fire Retardant Lining UAE',
    'Zeenat Al Kaun Electro Mechanical',
    'Interior Fit-Out Tiling Dubai',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${jakarta.variable} ${kanit.variable}`}>
      <body className="antialiased selection:bg-primary selection:text-text-white">
        {children}
      </body>
    </html>
  );
}
