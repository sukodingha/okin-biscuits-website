/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#7baed4',
          royal: '#1d3c6a',
          red: '#b91c1c',
          crimson: '#881337',
          gold: '#f59e0b',
          amber: '#d97706',
          cream: '#fdfbf7',
        },
      },
      boxShadow: {
        brand: '0 20px 50px rgba(29, 60, 106, 0.16)',
      },
      backgroundImage: {
        'mesh-pattern': 'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.18), transparent 35%), radial-gradient(circle at 80% 10%, rgba(29,60,106,0.15), transparent 30%), linear-gradient(135deg, rgba(123,174,212,0.75) 0%, rgba(29,60,106,0.7) 100%)',
      },
    },
  },
  plugins: [],
};
