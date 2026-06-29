/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        // Airbnb-influenced light system, converted from the web app's oklch tokens.
        background: "#ffffff",
        foreground: "#262626", // Hof #222 equivalent
        card: "#ffffff",
        "card-foreground": "#262626",
        popover: "#ffffff",
        "popover-foreground": "#262626",

        // Single lime accent. brand = vivid fill, brand-strong = legible text,
        // brand-foreground = dark ink that sits on the fill.
        brand: "#a2e326",
        "brand-strong": "#447913",
        "brand-foreground": "#1b290e",
        primary: "#a2e326",
        "primary-foreground": "#1b290e",

        secondary: "#f6f6f6",
        "secondary-foreground": "#333333",
        muted: "#f6f6f6",
        "muted-foreground": "#6c6c6c", // Foggy
        accent: "#f4f4f4",
        "accent-foreground": "#333333",

        destructive: "#db3330",
        border: "#d9d9d9", // #DDDDDD
        input: "#bebebe", // #B0B0B0
        ring: "#262626",

        // protein lime ring, carbs amber, fat indigo
        "chart-1": "#6ea518",
        "chart-2": "#e3a348",
        "chart-3": "#6a83c9",

        // story-ring gradient stops
        "amber-400": "#ffac6e",
        "rose-500": "#ff2057",
      },
    },
  },
  plugins: [],
};
