import type { ViewStyle } from "react-native";

/**
 * Soft Airbnb-style elevation so white cards float on the white canvas.
 * NativeWind mis-parses custom boxShadow colors, so cards use this style
 * directly: shadow props on iOS and web (react-native-web), elevation on
 * Android.
 */
export const cardShadow: ViewStyle = {
  shadowColor: "#000000",
  shadowOpacity: 0.06,
  shadowRadius: 18,
  shadowOffset: { width: 0, height: 8 },
  elevation: 3,
};

/** A stronger lift for floating elements (search field, primary CTAs). */
export const floatShadow: ViewStyle = {
  shadowColor: "#000000",
  shadowOpacity: 0.1,
  shadowRadius: 20,
  shadowOffset: { width: 0, height: 10 },
  elevation: 5,
};
