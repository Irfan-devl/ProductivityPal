import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./client/index.html", "./client/src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        popover: {
          DEFAULT: "var(--popover)",
          foreground: "var(--popover-foreground)",
        },
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        },
        destructive: {
          DEFAULT: "var(--destructive)",
          foreground: "var(--destructive-foreground)",
        },
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
        chart: {
          "1": "var(--chart-1)",
          "2": "var(--chart-2)",
          "3": "var(--chart-3)",
          "4": "var(--chart-4)",
          "5": "var(--chart-5)",
        },
        sidebar: {
          DEFAULT: "var(--sidebar)",
          foreground: "var(--sidebar-foreground)",
          primary: "var(--sidebar-primary)",
          "primary-foreground": "var(--sidebar-primary-foreground)",
          accent: "var(--sidebar-accent)",
          "accent-foreground": "var(--sidebar-accent-foreground)",
          border: "var(--sidebar-border)",
          ring: "var(--sidebar-ring)",
        },
        "dark-primary": "var(--dark-primary)",
        "dark-secondary": "var(--dark-secondary)",
        "dark-tertiary": "var(--dark-tertiary)",
        "electric-blue": "var(--electric-blue)",
        "deep-purple": "var(--deep-purple)",
        "vibrant-green": "var(--vibrant-green)",
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        serif: ["var(--font-serif)"],
        mono: ["var(--font-mono)"],
        inter: ["Inter", "sans-serif"],
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
        glow: {
          'from': { 'box-shadow': '0 0 10px var(--electric-blue)' },
          'to': { 'box-shadow': '0 0 20px var(--electric-blue), 0 0 30px var(--electric-blue)' }
        },
        'pulse-neon': {
          '0%, 100%': { 'box-shadow': '0 0 5px var(--vibrant-green)' },
          '50%': { 'box-shadow': '0 0 20px var(--vibrant-green), 0 0 30px var(--vibrant-green)' }
        },
        'slide-up': {
          'from': { 'transform': 'translateY(20px)', 'opacity': '0' },
          'to': { 'transform': 'translateY(0)', 'opacity': '1' }
        },
        'task-complete': {
          '0%': { 'transform': 'scale(1)', 'opacity': '1' },
          '50%': { 'transform': 'scale(1.1)', 'box-shadow': '0 0 30px var(--vibrant-green)' },
          '100%': { 'transform': 'scale(0.8)', 'opacity': '0.7' }
        }
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        'glow': 'glow 2s ease-in-out infinite alternate',
        'pulse-neon': 'pulse-neon 1.5s ease-in-out infinite',
        'slide-up': 'slide-up 0.3s ease-out',
        'task-complete': 'task-complete 0.6s ease-out forwards'
      },
    },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
} satisfies Config;
