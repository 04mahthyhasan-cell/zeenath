/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0A3D91',
          dark: '#062B63',
          light: '#2563EB',
        },
        steel: '#6B7280',
        silver: '#A7ADB5',
        lightGray: '#E5E7EB',
        accent: {
          gold: '#F4C430',
          goldHover: '#E6B800',
          orange: '#F97316',
          cyan: '#06B6D4',
        },
        bg: {
          DEFAULT: '#FFFFFF',
          soft: '#F8FAFC',
          section: '#F1F5F9',
          dark: '#081B33',
          darkAlt: '#0F172A',
          cardDark: '#162032',
          footer: '#041529',
        },
        border: {
          DEFAULT: '#E2E8F0',
          dark: '#233248',
        },
        text: {
          DEFAULT: '#0F172A',
          secondary: '#475569',
          muted: '#94A3B8',
          white: '#FFFFFF',
        },
        status: {
          success: '#16A34A',
          warning: '#F59E0B',
          danger: '#DC2626',
          info: '#0284C7',
        },
      },
      fontFamily: {
        sans: ['var(--font-jakarta)', 'sans-serif'],
        heading: ['var(--font-kanit)', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 25px -5px rgba(10, 61, 145, 0.4)',
        glowGold: '0 0 25px -5px rgba(244, 196, 48, 0.4)',
        card: '0 10px 30px -5px rgba(0, 0, 0, 0.08)',
      },
    },
  },
  plugins: [],
};
