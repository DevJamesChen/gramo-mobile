import { useEffect, useState } from "react";
import { Platform, Pressable, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
  Easing,
} from "react-native-reanimated";

import { Text } from "@/components/ui/text";
import { Emoji } from "@/components/ui/emoji";
import { colors } from "@/theme/colors";
import type { DayPoint } from "@/lib/progress-data";

const ANIMATE = Platform.OS !== "web";

const CHART_H = 210;
const UNDER_BAR = "rgba(38, 38, 38, 0.14)";

function Bar({
  point,
  maxY,
  index,
  dense,
  selected,
  onSelect,
}: {
  point: DayPoint;
  maxY: number;
  index: number;
  dense: boolean;
  selected: boolean;
  onSelect: () => void;
}) {
  const targetPx = (point.protein / maxY) * CHART_H;
  const reduce = useReducedMotion();
  const animate = ANIMATE && !reduce;
  const grow = useSharedValue(animate ? 0 : 1);

  useEffect(() => {
    grow.value = !animate
      ? 1
      : withDelay(
          index * (dense ? 10 : 30),
          withTiming(1, { duration: 520, easing: Easing.out(Easing.cubic) }),
        );
  }, [grow, index, dense, animate]);

  const barStyle = useAnimatedStyle(() => ({
    height: grow.value * targetPx,
  }));

  return (
    <Pressable onPress={onSelect} className="h-full flex-1 justify-end">
      {selected ? (
        <View className="absolute inset-x-0 top-0 items-center">
          <View
            className="size-1.5 rounded-full"
            style={{ backgroundColor: colors.foreground }}
          />
        </View>
      ) : null}
      <Animated.View
        style={[
          barStyle,
          {
            width: "100%",
            borderTopLeftRadius: 3,
            borderTopRightRadius: 3,
            backgroundColor: point.goalHit ? colors.brand : UNDER_BAR,
            opacity: selected || point.goalHit ? 1 : 0.85,
          },
        ]}
      />
    </Pressable>
  );
}

export function ProteinChart({
  data,
  goal,
}: {
  data: DayPoint[];
  goal: number;
}) {
  const [selected, setSelected] = useState(data.length - 1);
  const sel = data[Math.min(selected, data.length - 1)];

  const maxY =
    Math.ceil(Math.max(goal * 1.12, ...data.map((d) => d.protein)) / 25) * 25;
  const goalPx = (goal / maxY) * CHART_H;
  const dense = data.length > 10;
  const labelEvery = Math.max(1, Math.ceil(data.length / 6));

  return (
    <View>
      <View style={{ height: CHART_H }} className="relative">
        {/* goal line */}
        <View
          pointerEvents="none"
          className="absolute inset-x-0 z-10"
          style={{ bottom: goalPx }}
        >
          <View
            style={{
              borderTopWidth: 1,
              borderColor: "rgba(38,38,38,0.4)",
              borderStyle: "dashed",
            }}
          />
          <View
            className="absolute -top-2.5 right-0 rounded px-1.5 py-0.5"
            style={{ backgroundColor: colors.foreground }}
          >
            <Text weight="semibold" className="text-[10px] text-white">
              Goal {goal}g
            </Text>
          </View>
        </View>

        {/* bars */}
        <View style={{ gap: 3 }} className="h-full flex-row items-end">
          {data.map((d, idx) => (
            <Bar
              key={d.i}
              point={d}
              maxY={maxY}
              index={idx}
              dense={dense}
              selected={idx === selected}
              onSelect={() => setSelected(idx)}
            />
          ))}
        </View>
      </View>

      {/* x-axis labels */}
      <View
        style={{ gap: 3 }}
        className="mt-2 flex-row border-t border-border pt-2"
      >
        {data.map((d, idx) => (
          <View key={d.i} className="flex-1 items-center">
            {!dense ? (
              <Text className="text-[10px] text-muted-foreground">
                {d.weekday[0]}
              </Text>
            ) : idx % labelEvery === 0 ? (
              <Text
                className="text-[9px] text-muted-foreground"
                numberOfLines={1}
              >
                {d.dateLabel}
              </Text>
            ) : null}
          </View>
        ))}
      </View>

      {/* tapped-day detail */}
      <View className="mt-4 flex-row items-center justify-between rounded-2xl border border-border bg-muted/40 px-4 py-3">
        <View>
          <Text weight="semibold" className="text-sm text-foreground">
            {sel.weekday}, {sel.dateLabel}
          </Text>
          <Text className="text-xs text-muted-foreground">
            {sel.calories.toLocaleString()} kcal
          </Text>
        </View>
        <View className="flex-row items-center gap-2">
          <View className="items-end">
            <Text weight="bold" className="text-lg text-foreground">
              {sel.protein}g
            </Text>
            <Text className="text-xs text-muted-foreground">protein</Text>
          </View>
          <Emoji symbol={sel.goalHit ? "✅" : "⚠️"} style={{ fontSize: 16 }} />
        </View>
      </View>
    </View>
  );
}
