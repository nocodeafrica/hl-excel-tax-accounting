import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        oxford: {
          DEFAULT: '#0A192F',
          light: '#112240',
          lighter: '#233554',
        },
        champagne: {
          DEFAULT: '#D4AF37',
          light: '#E6C96B',
          dark: '#AA8A2A',
        },
        offwhite: '#F8F9FA',
      },
      fontFamily: {
        heading: ['var(--font-jakarta)', 'sans-serif'],
        body: ['var(--font-inter)', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'mesh-pattern': 'radial-gradient(at 40% 20%, hsla(217,100%,20%,0.1) 0px, transparent 50%), radial-gradient(at 80% 0%, hsla(43,67%,52%,0.1) 0px, transparent 50%), radial-gradient(at 0% 50%, hsla(217,100%,20%,0.1) 0px, transparent 50%)',
      },
    },
  },
  plugins: [],
};

export default config;
