/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0F172A', // Slate 900 (Navy like)
          light: '#334155',   // Slate 700
          dark: '#020617',    // Slate 950
        },
        accent: {
          DEFAULT: '#F59E0B', // Amber 500 (Gold)
          hover: '#D97706',   // Amber 600
          light: '#FEF3C7',   // Amber 100
        },
        success: {
          DEFAULT: '#10B981', // Emerald 500
          light: '#D1FAE5',   // Emerald 100
        },
        danger: {
          DEFAULT: '#F43F5E', // Rose 500
          light: '#FFE4E6',   // Rose 100
        },
        surface: {
          DEFAULT: '#FFFFFF',
          secondary: '#F8FAFC', // Slate 50
          border: '#E2E8F0',    // Slate 200
        },
        text: {
          primary: '#0F172A',
          secondary: '#64748B',
          muted: '#94A3B8',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-card': 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
      }
    },
  },
  plugins: [],
}
