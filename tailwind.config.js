// Sistema de diseño Junquito Gas: tokens de marca, tipografía y espaciado (base 4/8 px)
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Manrope Variable"', 'Manrope', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      colors: {
        brand: { yellow: '#FCEE02', red: '#EC2424', orange: '#FB900D', ink: '#251F1F' },
        ink: { 900: '#251F1F', 800: '#332B2A', 700: '#4A403B', 500: '#6B5E57', 300: '#CFC7C2', 200: '#E6E0DA', 100: '#F2EEEA', 50: '#F8F6F3' },
      },
      borderRadius: { xs: '2px', sm: '4px', DEFAULT: '4px', md: '6px', lg: '8px' },
      maxWidth: { page: '1280px', text: '62ch' },
      transitionDuration: { DEFAULT: '200ms' },
      boxShadow: {
        hair: '0 1px 2px rgba(37,31,31,0.06)',
        lift: '0 12px 32px -16px rgba(37,31,31,0.28)',
      },
    },
  },
}
