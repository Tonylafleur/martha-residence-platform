export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FDFBF7',
        forest: '#1B3B2B',
        gold: '#D4AF37',
        ink: '#18211B',
      },
      fontFamily: {
        display: ['Lora', 'Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 18px 50px rgba(27, 59, 43, 0.10)',
      },
    },
  },
  plugins: [],
};
