import { View } from "react-native";
import Svg, { Circle } from "react-native-svg";

import { Text } from "@/components/ui/text";
import { colors, brandTint } from "@/theme/colors";
import { useAnimatedNumber } from "@/components/tracker/use-animated-number";
import { cn } from "@/lib/utils";

/**
 * The daily protein ring. The number and the arc are both driven by a single
 * animated value, so they fill together as you log food.
 */
export function ProteinRing({
  value,
  goal,
  size = 196,
  stroke = 12,
}: {
  value: number;
  goal: number;
  size?: number;
  stroke?: number;
}) {
  const animated = useAnimatedNumber(value);
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const pct = goal > 0 ? Math.min(animated / goal, 1) : 0;
  const offset = circumference * (1 - pct);
  const remaining = Math.max(0, Math.round(goal - animated));
  const hit = value >= goal;
  const compact = size < 160;

  return (
    <View
      style={{ width: size, height: size }}
      className="items-center justify-center"
    >
      <Svg
        width={size}
        height={size}
        style={{ transform: [{ rotate: "-90deg" }] }}
      >
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={colors.muted}
          strokeWidth={stroke}
        />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={colors.brand}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </Svg>

      <View className="absolute inset-0 items-center justify-center">
        <Text
          weight="medium"
          className={cn(
            "uppercase tracking-wider text-muted-foreground",
            compact ? "text-[9px]" : "text-[11px]",
          )}
        >
          Protein
        </Text>
        <View className="mt-1 flex-row items-baseline">
          <Text
            weight="semibold"
            className={cn(
              "tracking-tight text-foreground",
              compact ? "text-2xl" : "text-[42px]",
            )}
          >
            {Math.round(animated)}
          </Text>
          <Text
            weight="medium"
            className={cn(
              "text-muted-foreground",
              compact ? "text-sm" : "text-xl",
            )}
          >
            g
          </Text>
        </View>

        {hit ? (
          <View
            className={cn(
              "mt-2 rounded-full",
              compact ? "px-2 py-0.5" : "px-2.5 py-1",
            )}
            style={{ backgroundColor: brandTint }}
          >
            <Text
              weight="medium"
              className={cn(
                "text-brand-strong",
                compact ? "text-[10px]" : "text-xs",
              )}
            >
              Goal hit
            </Text>
          </View>
        ) : (
          <Text
            className={cn(
              "text-muted-foreground",
              compact ? "mt-1 text-[10px]" : "mt-2 text-xs",
            )}
          >
            <Text weight="medium" className="text-foreground">
              {remaining}g
            </Text>{" "}
            to go
          </Text>
        )}
      </View>
    </View>
  );
}
