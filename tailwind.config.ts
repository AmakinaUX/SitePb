import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: ['Space Grotesk', 'system-ui', 'sans-serif'],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
          glow: "hsl(var(--primary-glow))",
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
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        industrial: {
          dark: "hsl(var(--industrial-dark))",
          medium: "hsl(var(--industrial-medium))",
        },
        steel: {
          DEFAULT: "hsl(var(--steel))",
          dark: "hsl(var(--steel-dark))",
          400: "hsl(var(--steel-400))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "marquee": {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        // --- AJOUTS POUR LE CONVOYEUR ---
        "conveyor-forward": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-100%)" },
        },
        "product-slide": {
          "0%": { left: "100%" },
          "100%": { left: "-20%" }, // Sort complètement à gauche
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "marquee": "marquee 25s linear infinite",
        
        // --- AJOUTS POUR LE CONVOYEUR ---
        // Le tapis (boucle rapide et fluide)
        "conveyor-forward": "conveyor-forward 2s linear infinite", 
        
        // Les produits (mouvement plus lent avec délais décalés)
        "product1": "product-slide 10s linear infinite",
        "product2": "product-slide 10s linear infinite 2s",  // délai de 2s
        "product3": "product-slide 10s linear infinite 4s",  // délai de 4s
        "product4": "product-slide 10s linear infinite 6s",  // délai de 6s
        "product5": "product-slide 10s linear infinite 8s",  // délai de 8s
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;