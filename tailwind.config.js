/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        saarthi: {
          primary: '#D94693',       // Main magenta pink button & active items
          'primary-hover': '#BF2676',
          'primary-light': '#F8D6E8', // Soft pink active pill
          'primary-dark': '#6B246B',  // Deep plum purple
          'text-dark': '#29213A',     // Main readable dark plum text
          'text-muted': '#756D7A',    // Muted grey-plum text
          'bg-blush': '#FAF0F5',      // Soft pastel background
          'bg-sidebar': '#F5ECF3',    // Light lavender/pink sidebar
          'bg-cream': '#FFF9F8',      // Soft cream
          'card-border': '#F3DDEB',   // Gentle card border
          lavender: '#E9D9F4',
          blush: '#FCEBF4',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Nunito', 'system-ui', '-apple-system', 'sans-serif'],
        script: ['"Dancing Script"', '"Caveat"', 'cursive'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      boxShadow: {
        'soft': '0 2px 10px -2px rgba(107, 36, 107, 0.05), 0 1px 3px -1px rgba(107, 36, 107, 0.03)',
        'soft-lg': '0 8px 25px -4px rgba(217, 70, 147, 0.12), 0 3px 6px -2px rgba(107, 36, 107, 0.04)',
        'card': '0 2px 8px 0 rgba(107, 36, 107, 0.04)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      }
    },
  },
  plugins: [],
}
