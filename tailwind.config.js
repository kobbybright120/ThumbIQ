/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0A0A0A',
          950: '#060606',
          900: '#0A0A0A',
          800: '#111111',
          700: '#161616',
          600: '#1C1C1C',
          500: '#222222',
        },
        accent: {
          DEFAULT: '#F5C400',
          soft: '#F5C40022',
          glow: '#F5C40044',
          dim: '#B89400',
          warm: '#FFD840',
        },
        line: '#1F1F1F',
        line2: '#262626',
        text: {
          DEFAULT: '#EDEDED',
          muted: '#8A8A8A',
          dim: '#5C5C5C',
        },
      },
      fontFamily: {
        sans: ['Inter var', 'Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Satoshi', 'Inter var', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        soft: '0 1px 0 0 rgba(255,255,255,0.04) inset, 0 8px 32px -8px rgba(0,0,0,0.6)',
        glow: '0 0 0 1px rgba(245,196,0,0.3), 0 8px 40px -8px rgba(245,196,0,0.35)',
        card: '0 1px 0 0 rgba(255,255,255,0.04) inset, 0 24px 60px -24px rgba(0,0,0,0.8)',
        'glass-sm': 'inset 0 1px 0 0 rgba(255,255,255,0.06), 0 4px 16px -6px rgba(0,0,0,0.4)',
        'glass-lg': 'inset 0 1px 0 0 rgba(255,255,255,0.08), 0 24px 60px -24px rgba(0,0,0,0.85)',
      },
      backgroundImage: {
        'noise': "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/><feColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.05 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
        'grid-faint': "linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)",
        'radial-fade': 'radial-gradient(ellipse at top, rgba(245,196,0,0.06), transparent 60%)',
      },
      backgroundSize: {
        'grid-32': '32px 32px',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2.4s linear infinite',
        'fade-in': 'fadeIn 400ms ease-out',
        'rise': 'rise 500ms cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        rise: {
          '0%': { opacity: 0, transform: 'translateY(8px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
