import type { Config } from "tailwindcss";
import baseConfig from "@platform/tailwind-config";

export default {
  ...baseConfig,
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "../../packages/ui/src/**/*.{js,jsx,ts,tsx}",
    "../../packages/auth/src/**/*.{js,jsx,ts,tsx}",
    "../../packages/circles/src/**/*.{js,jsx,ts,tsx}",
    "../../packages/community/src/**/*.{js,jsx,ts,tsx}",
    "../../packages/interviews/src/**/*.{js,jsx,ts,tsx}",
    "../../packages/llm/src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      ...baseConfig.theme?.extend,
      colors: {
        ...(baseConfig.theme?.extend as any)?.colors,
        // SevaPremi-specific colors (legacy, kept for compat)
        "seva-primary": "#E85D26",
        "seva-primary-hover": "#D14E1C",
        "seva-secondary": "#0D7377",
        "seva-secondary-hover": "#0A5C5F",
        "seva-accent": "#F4A261",
        "seva-warm": "#FFF7ED",
        "seva-dark": "#1A1A2E",
        "seva-dark-alt": "#2D2D44",
        "text-on-dark": "#F1F5F9",
        "text-on-light": "#1A1A2E",
        "heading-on-dark": "#FFFFFF",
        "heading-on-light": "#0D7377",
        // New design system — logo-derived
        "seva-cream": "#FAFAF8",
        "seva-charcoal": "#2F3136",
        "seva-charcoal-soft": "#4F545C",
        "seva-mandala": "#D87E8C",
        // 6 Leaf colors (one per cause category)
        "leaf-blue": "#0056D6",     // Governance & Trust → rural_development
        "leaf-green": "#007D4F",    // Environment & Sustainability → environment
        "leaf-crimson": "#D87E8C",  // Health & Compassion → health
        "leaf-yellow": "#C8A020",   // Education & Enlightenment → education (warm amber-gold)
        "leaf-purple": "#7B4E8E",   // Human Dignity & Spirituality → womens_empowerment (richer purple)
        "leaf-teal": "#38768B",     // Livelihood & Economy → sanitation
      },
      fontFamily: {
        ...(baseConfig.theme?.extend as any)?.fontFamily,
        serif: ["'Playfair Display'", "serif"],
        heading: ["'Poppins'", "sans-serif"],
        display: ["'Outfit'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
      },
      keyframes: {
        ...(baseConfig.theme?.extend as any)?.keyframes,
        fadeIn: {
          from: { opacity: "0", transform: "translateY(10px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0) scale(1)" },
          "50%": { transform: "translateY(-5px) scale(1.02)" },
        },
      },
      animation: {
        ...(baseConfig.theme?.extend as any)?.animation,
        fadeIn: "fadeIn 0.5s ease-out",
        float: "float 3s ease-in-out infinite",
      },
    },
  },
} satisfies Config;
