import { View } from "react-native";
import { useRouter } from "expo-router";
import { Bell } from "lucide-react-native";

import { Screen } from "@/components/ui/screen";
import { Appear } from "@/components/ui/appear";
import { Text } from "@/components/ui/text";
import { Emoji } from "@/components/ui/emoji";
import { PressableScale } from "@/components/ui/pressable-scale";
import { ProteinRing } from "@/components/tracker/protein-ring";
import { NutrientBars } from "@/components/tracker/nutrient-bars";
import { AICoach } from "@/components/tracker/ai-coach";
import { AddFood } from "@/components/tracker/add-food";
import { Diary } from "@/components/tracker/diary";
import { useTracker } from "@/lib/tracker-store";
import { goals, profile } from "@/lib/tracker-data";
import { colors } from "@/theme/colors";
import { cardShadow } from "@/theme/shadows";

/** A glanceable bento stat tile: a big number with a small label, card-elevated. */
function StatTile({
  emoji,
  value,
  label,
}: {
  emoji: string;
  value: string;
  label: string;
}) {
  return (
    <View className="flex-1 rounded-3xl bg-card p-5" style={cardShadow}>
      <Emoji symbol={emoji} style={{ fontSize: 20 }} />
      <Text
        weight="bold"
        className="mt-3 text-[28px] leading-8 text-foreground"
      >
        {value}
      </Text>
      <Text className="text-xs text-muted-foreground">{label}</Text>
    </View>
  );
}

export default function Home() {
  const router = useRouter();
  const { totals, addFood } = useTracker();

  return (
    <Screen contentClassName="gap-7">
      <Appear>
        <View>
          <View className="flex-row items-center justify-between">
            <Text
              weight="bold"
              className="text-[32px] leading-[38px] tracking-tight text-foreground"
            >
              Hey, {profile.name.split(" ")[0]}
            </Text>
            <View className="flex-row gap-2.5">
              <PressableScale
                onPress={() => router.navigate("/feed")}
                accessibilityLabel="Activity"
                className="size-11 items-center justify-center rounded-full bg-secondary"
              >
                <Bell color={colors.foreground} size={18} strokeWidth={2} />
                <View
                  className="absolute right-2.5 top-2.5 size-2 rounded-full"
                  style={{ backgroundColor: colors.brand }}
                />
              </PressableScale>
              <PressableScale
                onPress={() => router.navigate("/settings")}
                accessibilityLabel="Profile and settings"
                className="size-11 items-center justify-center rounded-full"
                style={{ backgroundColor: colors.foreground }}
              >
                <Text
                  weight="semibold"
                  className="text-sm"
                  style={{ color: "#fff" }}
                >
                  {profile.initials}
                </Text>
              </PressableScale>
            </View>
          </View>

          <Text className="mt-2 text-base leading-relaxed text-muted-foreground">
            Search it, describe it, or snap a photo. Gramo AI logs the calories
            for you.
          </Text>

          <View className="mt-5 flex-row gap-4">
            <StatTile emoji="🔥" value="12" label="Day streak" />
            <StatTile emoji="📈" value="142g" label="Avg protein · 7 days" />
          </View>
        </View>
      </Appear>

      <Appear delay={40}>
        <View className="rounded-3xl bg-card p-7" style={cardShadow}>
          <View className="items-center">
            <ProteinRing value={totals.protein} goal={goals.protein} />
          </View>
          <View className="mt-8">
            <NutrientBars consumed={totals} goals={goals} />
          </View>
        </View>
      </Appear>

      <Appear delay={80}>
        <AICoach
          consumedProtein={totals.protein}
          goalProtein={goals.protein}
          onAdd={(ids) => ids.forEach(addFood)}
        />
      </Appear>

      <Appear delay={120}>
        <AddFood />
      </Appear>

      <Appear delay={160}>
        <Diary />
      </Appear>
    </Screen>
  );
}
