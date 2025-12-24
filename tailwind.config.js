/** @type {import('tailwindcss').Config} */
    module.exports = {
      content: [
        "./src/**/*.{js,jsx,ts,tsx}",
      ],
      theme: {
        extend: {
          colors: {
            'paper': '#fdfbf7',
            'ink': '#2c3e50',
            'accent': '#e67e22',
            'sand': '#e0dcd3',
            'ocean': '#34495e'
          },
          fontFamily: {
            serif: ['Georgia', 'Cambria', 'Times New Roman', 'Times', 'serif'],
            sans: ['Helvetica Neue', 'Arial', 'sans-serif'],
          }
        },
      },
      plugins: [],
    }
