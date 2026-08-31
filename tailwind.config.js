/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#16241C',
        paper: '#F6F1E7',
        paper2: '#EFE7D8',
        moss: '#566246',
        brass: '#B8924F',
        brassLight: '#D9B98A',
        line: '#DCD2BC',
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        body: ['"Work Sans"', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '.28em',
      },
    },
  },
  plugins: [],
}
