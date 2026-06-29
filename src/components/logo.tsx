import { View } from "react-native";
import Svg, { Circle } from "react-native-svg";

import { Text } from "@/components/ui/text";
import { colors } from "@/theme/colors";

/** A progress-ring mark, echoing the daily protein ring at the heart of Gramo. */
export function LogoMark({ size = 28 }: { size?: number }) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      style={{ transform: [{ rotate: "-90deg" }] }}
    >
      <Circle
        cx={12}
        cy={12}
        r={9}
        stroke={colors.border}
        strokeWidth={2.4}
        fill="none"
      />
      <Circle
        cx={12}
        cy={12}
        r={9}
        stroke={colors.brand}
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeDasharray={56.5}
        strokeDashoffset={17}
        fill="none"
      />
      <Circle cx={12} cy={12} r={2.4} fill={colors.brand} />
    </Svg>
  );
}

export function Logo() {
  return (
    <View className="flex-row items-center gap-2">
      <LogoMark size={26} />
      <Text weight="semibold" className="text-[15px] text-foreground">
        Gramo
      </Text>
    </View>
  );
}
