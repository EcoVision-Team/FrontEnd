import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class', '[data-theme="dark"]'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Holtwood One SC"', 'serif'],
      },
      colors: {
        canvas: 'var(--bg-canvas)',
        surface: {
          card: 'var(--surface-card)',
          raised: 'var(--surface-raised)',
          input: 'var(--surface-input)',
          selected: 'var(--surface-selected)',
          sidebar: 'var(--surface-sidebar)',
        },
        border: {
          DEFAULT: 'var(--border-default)',
          control: 'var(--border-control)',
          subtle: 'var(--border-subtle)',
        },
        content: {
          primary: 'var(--text-primary)',
          secondary: 'var(--text-secondary)',
          'on-accent': 'var(--text-on-accent)',
        },
        action: {
          primary: 'var(--action-primary)',
          hover: 'var(--action-hover)',
          focus: 'var(--action-focus)',
        },
        status: {
          success: 'var(--status-success)',
          'success-surface': 'var(--status-success-surface)',
          'on-success-surface': 'var(--status-on-success-surface)',
          warning: 'var(--status-warning)',
          error: 'var(--status-error)',
        },
        data: {
          electricity: 'var(--data-electricity)',
          'electricity-series': 'var(--data-electricity-series)',
          water: 'var(--data-water)',
          'water-series': 'var(--data-water-series)',
          'water-highlight': 'var(--data-water-highlight)',
          carbon: 'var(--data-carbon)',
          food: 'var(--data-food)',
          'food-series': 'var(--data-food-series)',
          smoke: 'var(--data-smoke)',
          'smoke-series': 'var(--data-smoke-series)',
        },
      },
      borderRadius: {
        compact: 'var(--radius-4)',
        control: 'var(--radius-10)',
        card: 'var(--radius-12)',
        pill: 'var(--radius-999)',
      },
    },
  },
  plugins: [],
};

export default config;
