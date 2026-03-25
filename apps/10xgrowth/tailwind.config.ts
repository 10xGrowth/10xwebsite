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
} satisfies Config;
