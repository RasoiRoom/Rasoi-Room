export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#C5A572',        // Rich luxurious gold
        secondary: '#1B2A4E',      // Deep navy blue
        accent: '#F5F1E8',         // Soft cream/champagne
        darkText: '#2D3748',       // Deep navy for text
        lightText: '#6B7280',      // Gray text
        border: '#E5E7EB',         // Light gray borders
        muted: '#F7F8FA',          // Very light gray backgrounds
        goldHover: '#B8984A',      // Darker gold for hover
        navyText: '#1A1F3A',       // Dark navy for text on gold
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}




