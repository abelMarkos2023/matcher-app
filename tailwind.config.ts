import {heroui} from "@heroui/theme";

const tailwindConfig = {
  darkMode: 'class', // use class strategy so next-themes' html.dark toggles work with `dark:` utilities
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/@heroui/**/*.{js,ts,jsx,tsx,css}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "var(--heroui-colors-primary)", // reads HeroUI CSS var
      }
    }
  },
  plugins: [heroui()],
}

export default tailwindConfig;