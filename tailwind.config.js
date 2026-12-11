/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        terminal: {
          bg: 'rgb(var(--term-bg) / <alpha-value>)',
          surface: 'rgb(var(--term-surface) / <alpha-value>)',
          alt: 'rgb(var(--term-alt) / <alpha-value>)',
          border: 'var(--term-border)',
          'border-dim': 'var(--term-border-dim)',
          'border-strong': 'var(--term-border-strong)',
          blue: 'rgb(var(--term-blue) / <alpha-value>)',
          'blue-bright': 'rgb(var(--term-blue-bright) / <alpha-value>)',
          primary: 'rgb(var(--term-primary) / <alpha-value>)',
          'primary-hover': 'rgb(var(--term-primary-hover) / <alpha-value>)',
          text: 'rgb(var(--term-text) / <alpha-value>)',
          muted: 'rgb(var(--term-muted) / <alpha-value>)',
          dim: 'rgb(var(--term-dim) / <alpha-value>)',
          faint: 'rgb(var(--term-faint) / <alpha-value>)',
          soft: 'rgb(var(--term-soft) / <alpha-value>)',
          green: 'rgb(var(--term-green) / <alpha-value>)',
          dot: 'rgb(var(--term-dot) / <alpha-value>)',
        },
      },
      fontFamily: {
        sans: ['var(--font-space-grotesk)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        content: '1240px',
      },
      borderRadius: {
        DEFAULT: '0.25rem',
        sm: '0.1875rem',
        md: '0.375rem',
        lg: '0.5rem',
        xl: '0.625rem',
        full: '9999px',
      },
      keyframes: {
        blink: {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
      },
      animation: {
        blink: 'blink 1.2s step-end infinite',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
