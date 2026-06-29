import { Text as RNText, type TextProps } from "react-native";

export type FontWeight =
  "regular" | "medium" | "semibold" | "bold" | "extrabold";

// @expo-google-fonts/inter ships one PostScript family per weight, so we pick
// the family by weight rather than relying on the `fontWeight` style (which
// does not switch static font files on Android).
const FAMILY: Record<FontWeight, string> = {
  regular: "Inter_400Regular",
  medium: "Inter_500Medium",
  semibold: "Inter_600SemiBold",
  bold: "Inter_700Bold",
  extrabold: "Inter_800ExtraBold",
};

export function Text({
  weight = "regular",
  className,
  style,
  ...rest
}: TextProps & { weight?: FontWeight; className?: string }) {
  return (
    <RNText
      className={className}
      style={[{ fontFamily: FAMILY[weight] }, style]}
      {...rest}
    />
  );
}
