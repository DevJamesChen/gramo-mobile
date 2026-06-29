import { Text as RNText, type StyleProp, type TextStyle } from "react-native";

/**
 * Emojis are used as icons throughout Gramo. They render in the system emoji
 * font (not Inter), and expose an accessibility label when they carry meaning.
 */
export function Emoji({
  symbol,
  label,
  className,
  style,
}: {
  symbol: string;
  label?: string;
  className?: string;
  style?: StyleProp<TextStyle>;
}) {
  return (
    <RNText
      accessibilityLabel={label}
      accessibilityElementsHidden={!label}
      importantForAccessibility={label ? "yes" : "no-hide-descendants"}
      className={className}
      style={style}
      allowFontScaling={false}
    >
      {symbol}
    </RNText>
  );
}
