import { View } from "react-native";

import { Emoji } from "@/components/ui/emoji";
import { Text } from "@/components/ui/text";
import { PressableScale } from "@/components/ui/pressable-scale";
import { proteinCombos } from "@/lib/tracker-data";
import { colors, brandTint } from "@/theme/colors";

const COACH_BG = "rgba(162, 227, 38, 0.10)";
const COACH_BORDER = "rgba(162, 227, 38, 0.35)";

/** The Gramo AI coach: reads the day and suggests quick ways to hit protein. */
export function AICoach({
  consumedProtein,
  goalProtein,
  onAdd,
}: {
  consumedProtein: number;
  goalProtein: number;
  onAdd: (foodIds: string[]) => void;
}) {
  const gap = Math.round(goalProtein - consumedProtein);
  const hit = gap <= 0;
  const combos = proteinCombos(gap);

  return (
    <View
      className="overflow-hidden rounded-2xl p-5"
      style={{
        backgroundColor: COACH_BG,
        borderWidth: 1,
        borderColor: COACH_BORDER,
      }}
    >
      <View className="flex-row items-center gap-2.5">
        <View
          className="size-8 items-center justify-center rounded-full"
          style={{ backgroundColor: colors.brand }}
        >
          <Emoji symbol="✨" style={{ fontSize: 14 }} />
        </View>
        <View className="flex-row items-center gap-2">
          <Text weight="semibold" className="text-sm text-foreground">
            Gramo AI
          </Text>
          <View className="rounded-full bg-foreground/5 px-2 py-0.5">
            <Text
              weight="semibold"
              className="text-[10px] uppercase tracking-wide text-muted-foreground"
            >
              Coach
            </Text>
          </View>
        </View>
      </View>

      {hit ? (
        <View className="mt-3 flex-row items-center gap-2">
          <Emoji symbol="🎉" style={{ fontSize: 14 }} />
          <Text className="flex-1 text-sm text-foreground">
            Goal crushed, {Math.round(consumedProtein)}g logged. You are
            building a serious streak.
          </Text>
        </View>
      ) : (
        <>
          <Text className="mt-3 text-sm leading-relaxed text-foreground">
            You are <Text weight="semibold">{gap}g of protein</Text> from today
            goal. Tap one to log it instantly:
          </Text>

          <View className="mt-4 flex-row flex-wrap gap-2">
            {combos.map((combo) => (
              <PressableScale
                key={combo.id}
                onPress={() => onAdd(combo.foodIds)}
                className="flex-row items-center gap-2 rounded-full border border-border bg-card py-1.5 pl-3 pr-2"
              >
                <Text weight="medium" className="text-sm text-foreground">
                  {combo.label}
                </Text>
                <View
                  className="flex-row items-center gap-0.5 rounded-full px-1.5 py-0.5"
                  style={{ backgroundColor: brandTint }}
                >
                  <Emoji symbol="➕" style={{ fontSize: 9 }} />
                  <Text weight="semibold" className="text-xs text-brand-strong">
                    {combo.protein}g
                  </Text>
                </View>
              </PressableScale>
            ))}
          </View>
        </>
      )}
    </View>
  );
}
