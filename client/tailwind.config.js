/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // נשען על משתני CSS (תומך בהיר/כהה) — מוגדרים ב-index.css
        bg: 'rgb(var(--bg) / <alpha-value>)',
        surface: 'rgb(var(--surface) / <alpha-value>)',
        surface2: 'rgb(var(--surface2) / <alpha-value>)',
        line: 'rgb(var(--line) / <alpha-value>)',
        ink: 'rgb(var(--ink) / <alpha-value>)',
        sub: 'rgb(var(--sub) / <alpha-value>)',
        mut: 'rgb(var(--mut) / <alpha-value>)',
        acc: 'rgb(var(--acc) / <alpha-value>)',
        acc2: 'rgb(var(--acc2) / <alpha-value>)',
        ok: 'rgb(var(--ok) / <alpha-value>)',
        warn: 'rgb(var(--warn) / <alpha-value>)',
        bad: 'rgb(var(--bad) / <alpha-value>)',
        wa: '#25D366',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      borderRadius: { xl: '16px', '2xl': '20px', '3xl': '26px' },
      boxShadow: {
        soft: '0 2px 10px rgba(15,17,21,.05), 0 1px 2px rgba(15,17,21,.04)',
        card: '0 6px 24px rgba(15,17,21,.07)',
        float: '0 16px 44px rgba(15,17,21,.16)',
        glow: '0 8px 30px rgba(79,70,229,.30)',
      },
      maxWidth: { app: '480px' },
      keyframes: {
        shimmer: { '100%': { transform: 'translateX(100%)' } },
        pop: { '0%': { transform: 'scale(1)' }, '50%': { transform: 'scale(1.28)' }, '100%': { transform: 'scale(1)' } },
      },
      animation: {
        shimmer: 'shimmer 1.4s infinite',
        pop: 'pop .32s ease-out',
      },
    },
  },
  plugins: [],
}
