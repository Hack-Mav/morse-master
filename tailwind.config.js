/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Dark Theme
        dark: {
          bg: '#1E1E1E',
          surface: '#2D2D2D',
          primary: '#007ACC',
          secondary: '#4EC9B0',
          accent: '#9CDCFE',
          text: '#D4D4D4',
          textMuted: '#858585',
          success: '#4CAF50',
          warning: '#FF9800',
          error: '#F44336',
          border: '#3E3E3E',
        },
        // Light Theme
        light: {
          bg: '#FFFFFF',
          surface: '#F5F5F5',
          primary: '#0066CC',
          secondary: '#0088AA',
          accent: '#0077CC',
          text: '#333333',
          textMuted: '#666666',
          success: '#2E7D32',
          warning: '#F57C00',
          error: '#D32F2F',
          border: '#E0E0E0',
        },
      },
    },
  },
  plugins: [],
}
