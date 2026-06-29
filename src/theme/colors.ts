/**
 * The design tokens as raw hex, for the places className cannot reach: SVG
 * strokes, the tab bar, chart fills, and reanimated interpolations. Kept in
 * lockstep with tailwind.config.js.
 */
export const colors = {
  background: "#ffffff",
  foreground: "#262626",
  card: "#ffffff",
  brand: "#a2e326",
  brandStrong: "#447913",
  brandForeground: "#1b290e",
  secondary: "#f6f6f6",
  muted: "#f6f6f6",
  mutedForeground: "#6c6c6c",
  border: "#d9d9d9",
  input: "#bebebe",
  destructive: "#db3330",
  carbs: "#e3a348", // chart-2
  fat: "#6a83c9", // chart-3
  proteinBar: "#6ea518", // chart-1
} as const;

/** brand at 15% alpha over white, the recurring lime tint used for chips/badges. */
export const brandTint = "rgba(162, 227, 38, 0.15)";
