import { View } from "react-native";

import { Emoji } from "@/components/ui/emoji";
import { Text } from "@/components/ui/text";
import { PressableScale } from "@/components/ui/pressable-scale";
import { foodById } from "@/lib/tracker-data";
import { useTracker } from "@/lib/tracker-store";
import { colors } from "@/theme/colors";

export function FoodResults({
  label,
  query,
  foodIds,
  onAdd,
}: {
  label?: string;
  query?: string;
  foodIds: string[];
  onAdd: (foodId: string) => void;
}) {
  const { justAdded } = useTracker();

  return (
    <View className="gap-0.5">
      {label ? (
        <Text
          weight="medium"
          className="px-0.5 pb-1 text-xs text-muted-foreground"
        >
          {label}
        </Text>
      ) : null}

      {foodIds.length === 0 && query ? (
        <Text className="px-1 py-6 text-center text-sm text-muted-foreground">
          No foods match &ldquo;{query}&rdquo;.
        </Text>
      ) : (
        foodIds.map((id) => {
          const food = foodById.get(id);
          if (!food) return null;
          const added = justAdded === id;
          return (
            <PressableScale
              key={id}
              to={0.99}
              onPress={() => onAdd(id)}
              className="flex-row items-center justify-between gap-3 rounded-lg px-2 py-2"
            >
              <View className="min-w-0 flex-1">
                <Text
                  weight="medium"
                  numberOfLines={1}
                  className="text-sm text-foreground"
                >
                  {food.name}
                </Text>
                <Text
                  numberOfLines={1}
                  className="text-xs text-muted-foreground"
                >
                  {food.serving}
                </Text>
              </View>
              <View className="flex-row items-center gap-2.5">
                <Text weight="medium" className="text-sm text-foreground">
                  {food.protein}g
                </Text>
                <View
                  className="size-6 items-center justify-center rounded-md border"
                  style={{
                    backgroundColor: added ? colors.brand : colors.background,
                    borderColor: added ? colors.brand : colors.border,
                  }}
                >
                  <Emoji
                    symbol={added ? "✅" : "➕"}
                    style={{ fontSize: 11 }}
                  />
                </View>
              </View>
            </PressableScale>
          );
        })
      )}
    </View>
  );
}
