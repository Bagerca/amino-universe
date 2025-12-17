/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        space: { 
          dark: '#05070A',  // Почти черный
          card: '#131A29',  // Темно-синий
        },
        neon: { 
          cyan: '#22d3ee', // Ярче
          fuchsia: '#e879f9', // Мягче
          violet: '#8b5cf6' 
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'glass': 'linear-gradient(145deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)',
      },
      boxShadow: {
        'glow-blue': '0 0 20px -5px rgba(34, 211, 238, 0.3)',
        'glow-pink': '0 0 20px -5px rgba(232, 121, 249, 0.3)',
      }
    },
  },
  plugins: [],
};
export default config;