/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        devops: {
          primary: '#0ea5e9', // Sky 500
          secondary: '#6366f1', // Indigo 500
          dark: '#0f172a', // Slate 900
          darker: '#020617', // Slate 950
          accent: '#22c55e', // Green 500
        }
      },
      fontFamily: {
        mono: ['"Fira Code"', 'monospace'], // Suggest Fira Code if available, else monospace
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

