/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Figma Design System Colors
        primary: {
          DEFAULT: "#94C5CC",
          dark: "#7AB5BD",
          50: "#EDF5F7",
          100: "#DAEAED",
          200: "#B5D5DB",
          300: "#94C5CC",
          400: "#7AB5BD",
          500: "#5FA5AE",
          600: "#4C848B",
          700: "#396368",
          800: "#264245",
          900: "#132122",
        },
        secondary: {
          DEFAULT: "#B4D2E7",
          light: "#B9D4ED",
          50: "#F0F6FA",
          100: "#E1EDF5",
          200: "#C7DCEA",
          300: "#B4D2E7",
          400: "#9FC7E0",
          500: "#7FB5D5",
          600: "#5F91AE",
          700: "#486D82",
          800: "#304956",
          900: "#18242B",
        },
        bg: {
          main: "#F8F8F8",
          white: "#FFFFFF",
          dark: "#000100",
          card: "#B4D2E7",
          cardAlt: "#B9D4ED",
        },
        text: {
          primary: "#030303",
          secondary: "#67686B",
          gray: "#A1A6B4",
          white: "#F8F8F8",
          black: "#000000",
        },
        accent: {
          green: "#A1A684",
        },
      },
      fontFamily: {
        primary: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        secondary: ['Montserrat', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        brand: ['Merriweather', 'Georgia', 'serif'],
      },
      fontSize: {
        'figma-xs': '13px',
        'figma-sm': '22px',
        'figma-md': '24px',
        'figma-lg': '28px',
        'figma-xl': '32px',
        'figma-2xl': '40px',
        'figma-3xl': '44px',
        'figma-4xl': '60px',
        'figma-5xl': '64px',
      },
      lineHeight: {
        'figma': '1.21',
        'figma-tight': '1.22',
        'figma-loose': '1.3',
      },
      borderRadius: {
        'figma': '8px',
        'figma-card': '15px',
        'figma-lg': '23px',
      },
    },
  },
  plugins: [],
};
