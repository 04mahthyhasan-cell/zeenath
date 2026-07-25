/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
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
        glowCyan: '0 0 25px -5px rgba(6, 182, 212, 0.4)',
        glowGoldStrong: '0 0 40px -5px rgba(244, 196, 48, 0.6)',
        card: '0 10px 30px -5px rgba(0, 0, 0, 0.08)',
        glass: '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        industrial: 'inset 0 1px 0 rgba(255,255,255,0.1), 0 20px 40px -10px rgba(0,0,0,0.5)',
      },
      backgroundImage: {
        'gradient-industrial': 'linear-gradient(135deg, #062B63 0%, #0A3D91 50%, #06B6D4 100%)',
        'gradient-electric': 'linear-gradient(135deg, #0A3D91 0%, #06B6D4 100%)',
        'gradient-gold': 'linear-gradient(135deg, #F4C430 0%, #F97316 100%)',
        'gradient-steel': 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'pattern-hatch': "url(\"data:image/svg+xml,%3Csvg width='40' height='40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 40L40 0' stroke='%23ffffff' stroke-width='0.4' opacity='0.07'/%3E%3C/svg%3E\")",
        'pattern-circuit': "url(\"data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='60' height='60' fill='none'/%3E%3Ccircle cx='30' cy='30' r='1.5' fill='%23F4C430' opacity='0.15'/%3E%3Cline x1='30' y1='0' x2='30' y2='60' stroke='%230A3D91' stroke-width='0.4' opacity='0.1'/%3E%3Cline x1='0' y1='30' x2='60' y2='30' stroke='%230A3D91' stroke-width='0.4' opacity='0.1'/%3E%3C/svg%3E\")",
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'slide-down': 'slideDown 0.6s ease-out',
        'slide-left': 'slideLeft 0.6s ease-out',
        'slide-right': 'slideRight 0.6s ease-out',
        'scale-in': 'scaleIn 0.4s ease-out',
        'spin-slow': 'spin 3s linear infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'border-glow': 'borderGlow 2.5s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideLeft: {
          '0%': { transform: 'translateX(20px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        slideRight: {
          '0%': { transform: 'translateX(-20px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        borderGlow: {
          '0%, 100%': { boxShadow: '0 0 10px rgba(244, 196, 48, 0.3), inset 0 0 10px rgba(244, 196, 48, 0.05)' },
          '50%': { boxShadow: '0 0 30px rgba(244, 196, 48, 0.7), inset 0 0 20px rgba(244, 196, 48, 0.15)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
    },
  },
  plugins: [
    function ({ addUtilities }) {
      const glassmorphismUtilities = {
        '.glass': {
          background: 'rgba(255, 255, 255, 0.05)',
          backdropFilter: 'blur(12px)',
          '-webkit-backdrop-filter': 'blur(12px)',
          border: '1px solid rgba(255, 255, 255, 0.12)',
        },
        '.glass-dark': {
          background: 'rgba(8, 27, 51, 0.6)',
          backdropFilter: 'blur(16px)',
          '-webkit-backdrop-filter': 'blur(16px)',
          border: '1px solid rgba(35, 50, 72, 0.8)',
        },
        '.glass-strong': {
          background: 'rgba(22, 32, 50, 0.85)',
          backdropFilter: 'blur(24px)',
          '-webkit-backdrop-filter': 'blur(24px)',
          border: '1px solid rgba(244, 196, 48, 0.15)',
        },
        '.glass-light': {
          background: 'rgba(255, 255, 255, 0.7)',
          backdropFilter: 'blur(12px)',
          '-webkit-backdrop-filter': 'blur(12px)',
          border: '1px solid rgba(255, 255, 255, 0.5)',
        },
        '.text-gradient-gold': {
          background: 'linear-gradient(135deg, #F4C430, #F97316)',
          '-webkit-background-clip': 'text',
          '-webkit-text-fill-color': 'transparent',
          backgroundClip: 'text',
        },
        '.text-gradient-electric': {
          background: 'linear-gradient(135deg, #2563EB, #06B6D4)',
          '-webkit-background-clip': 'text',
          '-webkit-text-fill-color': 'transparent',
          backgroundClip: 'text',
        },
        '.border-glow-gold': {
          boxShadow: '0 0 0 1px rgba(244, 196, 48, 0.3), 0 0 20px rgba(244, 196, 48, 0.15)',
        },
        '.border-glow-blue': {
          boxShadow: '0 0 0 1px rgba(37, 99, 235, 0.4), 0 0 20px rgba(37, 99, 235, 0.15)',
        },
      };
      addUtilities(glassmorphismUtilities);
    },
  ],
};
