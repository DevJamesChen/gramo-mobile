import { View } from "react-native";

import { Text } from "@/components/ui/text";
import { colors } from "@/theme/colors";
import type { Macros } from "@/lib/tracker-data";
import { useAnimatedNumber } from "@/components/tracker/use-animated-number";

type Row = {
  key: "calories" | "carbs" | "fat";
  label: string;
  unit: string;
  color: string;
};

/**
 * The supporting stats beneath protein. Protein is intentionally absent here
 * because it is the ring, so nothing is shown twice.
 */
const ROWS: Row[] = [
  {
    key: "calories",
    label: "Calories",
    unit: "",
    color: colors.mutedForeground,
  },
  { key: "carbs", label: "Carbs", unit: "g", color: colors.carbs },
  { key: "fat", label: "Fat", unit: "g", color: colors.fat },
];

function NutrientRow({
  row,
  value,
  target,
}: {
  row: Row;
  value: number;
  target: number;
}) {
  const live = useAnimatedNumber(value);
  const pct = target > 0 ? Math.min((live / target) * 100, 100) : 0;

  return (
    <View>
      <View className="mb-2 flex-row items-baseline justify-between">
        <Text weight="medium" className="text-sm text-foreground">
          {row.label}
        </Text>
        <Text className="text-sm text-muted-foreground">
          <Text weight="medium" className="text-foreground">
            {Math.round(live).toLocaleString()}
          </Text>{" "}
          / {target.toLocaleString()}
          {row.unit}
        </Text>
      </View>
      <View className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
        <View
          className="h-full rounded-full"
          style={{ width: `${pct}%`, backgroundColor: row.color }}
        />
      </View>
    </View>
  );
}

export function NutrientBars({
  consumed,
  goals,
}: {
  consumed: Macros;
  goals: Macros;
}) {
  return (
    <View className="gap-5">
      {ROWS.map((row) => (
        <NutrientRow
          key={row.key}
          row={row}
          value={consumed[row.key]}
          target={goals[row.key]}
        />
      ))}
    </View>
  );
}
