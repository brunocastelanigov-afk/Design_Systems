/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        brand: {
          50: "#EFF4FF",
          100: "#DDEAFF",
          200: "#BDD4FF",
          300: "#8BB5FF",
          400: "#5792F5",
          500: "#3370E8",
          600: "#2558C8",
          700: "#1E46A8",
          800: "#163580",
          900: "#0F2460",
          DEFAULT: "#2558C8",
        },
        accent: {
          50: "#EDFAF4",
          100: "#D1F5E4",
          200: "#A5EBCC",
          300: "#6DD9AE",
          400: "#34C48D",
          500: "#16A872",
          600: "#0F8A5E",
          700: "#0C6E4C",
          800: "#095538",
          900: "#063927",
          DEFAULT: "#16A872",
        },
        neutral: {
          50: "#FAFAF8",
          100: "#F4F3F0",
          200: "#ECEAE5",
          300: "#D8D5CE",
          400: "#B5B0A6",
          500: "#908A7F",
          600: "#726C61",
          700: "#58524A",
          800: "#3C3832",
          900: "#26231E",
          DEFAULT: "#908A7F",
        },
        text: {
          primary: "#26231E",
          secondary: "#726C61",
          disabled: "#B5B0A6",
          brand: "#2558C8",
        },
        surface: {
          page: "#FAFAF8",
          card: "#FFFFFF",
          subtle: "#F4F3F0",
          overlay: "#ECEAE5",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: 0 },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: 0 },
        },
        "pulse-gentle": {
          "0%, 100%": { opacity: 1 },
          "50%": { opacity: 0.7 },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "pulse-gentle": "pulse-gentle 2s ease-in-out infinite",
      },
      transitionTimingFunction: {
        "luxurious": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
