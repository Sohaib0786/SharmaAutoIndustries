/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#10243A', 800: '#17314D', 700: '#1E3F61' },
        steel: { DEFAULT: '#245B82', 100: '#E6EFF6' },
        accent: { DEFAULT: '#F28C28', 600: '#D97706' },
        canvas: '#F5F7FA',
        ink: '#172B3A',
        muted: '#64748B',
        ok: '#16A34A', warn: '#D97706', danger: '#DC2626',
      },
      fontFamily: { sans: ['Manrope', 'Inter', 'system-ui', 'sans-serif'] },
      boxShadow: { card: '0 1px 2px rgba(16,36,58,.06), 0 4px 16px rgba(16,36,58,.06)' },
    },
  },
  plugins: [],
};
