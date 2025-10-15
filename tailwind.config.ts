import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'Arial', 'sans-serif'],
        heading: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'Arial', 'sans-serif'],
        body: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'Arial', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#00B67A',
          dark: '#008F5E',
        },
        gradient: {
          start: '#C6EBCB',
          end: '#61D293',
        },
        background: '#F9F9F9',
        surface: '#FFFFFF',
        text: '#1A1A1A',
        'muted-text': '#4B5563',
        divider: '#E5E7EB',
        accent: {
          pink: '#F5E6F2',
          purple: '#EAE4F7',
        },
        error: '#E35D6A',
      },
      borderRadius: {
        card: '16px',
        button: '24px',
      },
      boxShadow: {
        card: '0 2px 4px rgba(0,0,0,0.1)',
        modal: '0 4px 8px rgba(0,0,0,0.08)',
      },
      spacing: {
        xs: '4px',
        s: '8px',
        m: '16px',
        l: '24px',
        xl: '32px',
        xxl: '64px',
      },
    },
  },
  plugins: [],
}
export default config

