import type { Config } from "tailwindcss";
import baseConfig from "@platform/tailwind-config";

export default {
  ...baseConfig,
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "../../packages/ui/src/**/*.{js,jsx,ts,tsx}",
    "../../packages/auth/src/**/*.{js,jsx,ts,tsx}",
    "../../packages/community/src/**/*.{js,jsx,ts,tsx}",
    "../../packages/circles/src/**/*.{js,jsx,ts,tsx}",
    "../../packages/llm/src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      ...baseConfig.theme?.extend,
      colors: {
        ...(baseConfig.theme?.extend as any)?.colors,
        // SaSarjan-specific colors
        "journey-1": "#0F172A",
        "journey-1-alt": "#1E293B",
        "journey-2": "#F8FAFC",
        "journey-3": "#FFFBEB",
        "journey-teal": "#134E4A",
        "journey-accent": "#5FA3D0",
        "text-on-dark": "#F1F5F9",
        "text-on-light": "#2D3748",
        "heading-on-dark": "#FFFFFF",
        "heading-on-light": "#1A4D6F",
        "ss-primary": "#1A4D6F",
        "ss-primary-hover": "#153E5A",
        "ss-secondary": "#4B5563",
        "ss-muted": "#9CA3AF",
      },
      fontFamily: {
        ...(baseConfig.theme?.extend as any)?.fontFamily,
        heading: ["'Merriweather'", "serif"],
        body: ["'Inter'", "sans-serif"],
      },
      keyframes: {
        ...(baseConfig.theme?.extend as any)?.keyframes,
        "gradient-shift": {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
        "slow-glow": {
          "0%, 100%": { opacity: "0.3", transform: "scale(1)" },
          "50%": { opacity: "0.6", transform: "scale(1.1)" },
        },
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
        "gradient-slow": "gradient-shift 15s ease infinite",
        "slow-glow": "slow-glow 4s ease-in-out infinite",
        fadeIn: "fadeIn 0.5s ease-out",
        float: "float 3s ease-in-out infinite",
      },
    },
  },
} satisfies Config;
