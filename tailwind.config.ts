import type { Config } from 'tailwindcss'

// Todas as cores vêm de variáveis CSS (src/styles/index.css) → trocar a marca = editar as variáveis.
const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg-primary)',
        surface: 'var(--bg-surface)',
        card: 'var(--bg-card)',
        line: 'var(--border-subtle)',
        ink: 'var(--text-primary)',
        muted: 'var(--text-muted)',
        gold: { DEFAULT: 'var(--gold-primary)', hover: 'var(--gold-hover)', dark: 'var(--gold-dark)' },
        caramel: 'var(--glow-caramel)',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', '"Times New Roman"', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', '"Segoe UI"', 'Roboto', 'sans-serif'],
      },
      fontSize: {
        h1: ['clamp(2.5rem, 5.2vw, 3.9rem)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        h2: ['clamp(2rem, 4vw, 3rem)', { lineHeight: '1.12', letterSpacing: '-0.01em' }],
        h3: ['1.5rem', { lineHeight: '1.3' }],
        eyebrow: ['0.75rem', { lineHeight: '1', letterSpacing: '0.22em' }],
      },
      backgroundImage: { 'gold-gradient': 'var(--gold-gradient)' },
      boxShadow: {
        soft: '0 24px 60px -24px rgba(0,0,0,.8)',
        gold: '0 10px 30px -10px rgba(184,146,58,.45)',
      },
      borderRadius: { xl2: '1.25rem' },
      keyframes: {
        floatY: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-12px)' } },
        orb: { '0%,100%': { opacity: '.55', transform: 'scale(1)' }, '50%': { opacity: '1', transform: 'scale(1.12)' } },
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        pulseGlow: { '0%,100%': { boxShadow: '0 0 0 0 rgba(184,146,58,.0)' }, '50%': { boxShadow: '0 0 18px 2px rgba(184,146,58,.28)' } },
        ring: { '0%': { transform: 'scale(1)', opacity: '.6' }, '100%': { transform: 'scale(2)', opacity: '0' } },
        textShimmer: { '0%': { backgroundPosition: '120% 0' }, '100%': { backgroundPosition: '-120% 0' } },
      },
      animation: {
        floatY: 'floatY 7s ease-in-out infinite',
        orb: 'orb 10s ease-in-out infinite',
        marquee: 'marquee 38s linear infinite',
        pulseGlow: 'pulseGlow 3.2s ease-in-out infinite',
        ring: 'ring 2.4s cubic-bezier(.22,1,.36,1) infinite',
      },
    },
  },
  plugins: [],
}
export default config
