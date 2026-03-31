import type { Config } from "tailwindcss";
import baseConfig from "@platform/tailwind-config";

export default {
  ...baseConfig,
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "../../packages/ui/src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      ...baseConfig.theme?.extend,
    },
  },
} satisfies Config;
