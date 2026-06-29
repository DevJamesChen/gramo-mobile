import { useEffect } from "react";
import { Platform, View } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

import { Emoji } from "@/components/ui/emoji";
import { Text } from "@/components/ui/text";
import { PressableScale } from "@/components/ui/pressable-scale";
import {
  MEALS,
  foodById,
  macrosForEntry,
  sumMacros,
  type Entry,
  type MealKey,
} from "@/lib/tracker-data";
import { useTracker, SEED_IDS } from "@/lib/tracker-store";
import { cardShadow } from "@/theme/shadows";

const ANIMATE = Platform.OS !== "web";

const MEAL_EMOJI: Record<MealKey, string> = {
  breakfast: "🌅",
  lunch: "☀️",
  dinner: "🌙",
  snack: "🍪",
};

function DiaryRow({
  entry,
  isRemoving,
  isNew,
  onRemove,
}: {
  entry: Entry;
  isRemoving: boolean;
  isNew: boolean;
  onRemove: () => void;
}) {
  const food = foodById.get(entry.foodId);
  const reduce = useReducedMotion();
  const animate = ANIMATE && !reduce;
  const out = useSharedValue(0);
  const appear = useSharedValue(isNew && animate ? 0 : 1);

  useEffect(() => {
    if (isNew && animate) {
      appear.value = withTiming(1, {
        duration: 300,
        easing: Easing.out(Easing.cubic),
      });
    }
  }, [appear, isNew, animate]);

  useEffect(() => {
    if (isRemoving) out.value = animate ? withTiming(1, { duration: 200 }) : 1;
  }, [isRemoving, animate, out]);

  const style = useAnimatedStyle(() => ({
    opacity: appear.value * (1 - out.value),
    transform: [
      { translateX: -12 * out.value },
      { translateY: (1 - appear.value) * 8 },
    ],
  }));

  if (!food) return null;
  const m = macrosForEntry(entry);

  return (
    <Animated.View style={style}>
      <View className="flex-row items-center justify-between gap-3 border-t border-border/60 px-5 py-3">
        <View className="min-w-0 flex-1">
          <View className="flex-row items-center gap-1.5">
            <Text
              weight="medium"
              numberOfLines={1}
              className="text-sm text-foreground"
            >
              {food.name}
            </Text>
            {entry.servings > 1 ? (
              <View className="rounded bg-muted px-1.5">
                <Text className="text-xs text-muted-foreground">
                  x{entry.servings}
                </Text>
              </View>
            ) : null}
          </View>
          <Text numberOfLines={1} className="text-xs text-muted-foreground">
            {food.serving}
          </Text>
        </View>
        <View className="flex-row items-center gap-3">
          <View className="items-end">
            <Text weight="medium" className="text-sm text-foreground">
              {Math.round(m.protein)}g
            </Text>
            <Text className="text-xs text-muted-foreground">
              {Math.round(m.calories)} kcal
            </Text>
          </View>
          <PressableScale
            to={0.9}
            onPress={onRemove}
            accessibilityLabel={`Remove ${food.name}`}
            className="size-7 items-center justify-center rounded-md"
          >
            <Emoji symbol="✕" style={{ fontSize: 13, color: "#6c6c6c" }} />
          </PressableScale>
        </View>
      </View>
    </Animated.View>
  );
}

export function Diary() {
  const { entries, removing, setTarget, removeEntry } = useTracker();

  return (
    <View>
      <Text weight="semibold" className="mb-3 px-0.5 text-base text-foreground">
        Today&apos;s diary
      </Text>
      <View className="overflow-hidden rounded-3xl bg-card" style={cardShadow}>
        {MEALS.map((meal, idx) => {
          const mealEntries = entries.filter((e) => e.meal === meal.key);
          const mealTotals = sumMacros(
            mealEntries.filter((e) => !removing.has(e.id)),
          );
          const hasVisible = mealEntries.some((e) => !removing.has(e.id));

          return (
            <View
              key={meal.key}
              className={idx > 0 ? "border-t border-border" : ""}
            >
              <View className="flex-row items-center justify-between px-5 py-3.5">
                <View className="flex-row items-center gap-2.5">
                  <Emoji
                    symbol={MEAL_EMOJI[meal.key]}
                    style={{ fontSize: 13 }}
                  />
                  <Text weight="semibold" className="text-sm text-foreground">
                    {meal.label}
                  </Text>
                </View>
                {hasVisible ? (
                  <Text className="text-xs text-muted-foreground">
                    <Text className="text-foreground">
                      {Math.round(mealTotals.protein)}g
                    </Text>{" "}
                    · {Math.round(mealTotals.calories)} kcal
                  </Text>
                ) : null}
              </View>

              {mealEntries.length === 0 ? (
                <PressableScale
                  to={0.99}
                  onPress={() => setTarget(meal.key)}
                  className="flex-row items-center gap-2 border-t border-border/60 px-5 py-3"
                >
                  <Emoji symbol="➕" style={{ fontSize: 11 }} />
                  <Text className="text-sm text-muted-foreground">
                    Add to {meal.label.toLowerCase()}
                  </Text>
                </PressableScale>
              ) : (
                mealEntries.map((entry) => (
                  <DiaryRow
                    key={entry.id}
                    entry={entry}
                    isRemoving={removing.has(entry.id)}
                    isNew={!SEED_IDS.has(entry.id)}
                    onRemove={() => removeEntry(entry.id)}
                  />
                ))
              )}
            </View>
          );
        })}
      </View>
    </View>
  );
}
