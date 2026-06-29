import { View } from "react-native";

import { Text } from "@/components/ui/text";
import { colors } from "@/theme/colors";
import { cardShadow } from "@/theme/shadows";
import { dailyHistory } from "@/lib/progress-data";

const MISS = "rgba(38, 38, 38, 0.10)";

/**
 * A contribution-style dot grid: one dot per day over the last 30 days, lime
 * when the protein goal was hit. A glanceable read on consistency.
 */
export function ConsistencyDots() {
  const hit = dailyHistory.filter((d) => d.goalHit).length;

  return (
    <View className="rounded-3xl bg-card p-5" style={cardShadow}>
      <View className="mb-3.5 flex-row items-center justify-between">
        <Text weight="semibold" className="text-sm text-foreground">
          Consistency · last 30 days
        </Text>
        <Text className="text-xs text-muted-foreground">
          <Text weight="semibold" className="text-foreground">
            {hit}
          </Text>{" "}
          / {dailyHistory.length} hit
        </Text>
      </View>
      <View className="flex-row flex-wrap gap-2">
        {dailyHistory.map((d) => (
          <View
            key={d.i}
            style={{
              width: 13,
              height: 13,
              borderRadius: 4,
              backgroundColor: d.goalHit ? colors.brand : MISS,
            }}
          />
        ))}
      </View>
    </View>
  );
}
