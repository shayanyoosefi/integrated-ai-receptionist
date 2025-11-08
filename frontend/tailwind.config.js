/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Remap gray palette for dark background readability
        gray: {
          50: '#0b1120',   // deepest background
          100: '#111827',
          200: '#1f2937',  // borders/surfaces
          300: '#334155',
          400: '#475569',
          500: '#64748b',
          600: '#94a3b8',  // muted text
          700: '#cbd5e1',
          800: '#e2e8f0',
          900: '#f1f5f9',  // high-emphasis text
        },
        clover: {
          // OOS-inspired teal-green brand palette
          50: '#edfdf7',
          100: '#d5f7ea',
          200: '#a8eed3',
          300: '#78e3ba',
          400: '#49d9a3',
          500: '#28cc8b',
          600: '#1dbf73', // primary brand color
          700: '#19a463',
          800: '#148a54',
          900: '#0f6f45',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

