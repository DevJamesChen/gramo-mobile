import { useState } from "react";
import { View } from "react-native";

import { Screen } from "@/components/ui/screen";
import { Appear } from "@/components/ui/appear";
import { Text } from "@/components/ui/text";
import { Emoji } from "@/components/ui/emoji";
import { Segmented, type SegmentOption } from "@/components/ui/segmented";
import { ProteinChart } from "@/components/trends/protein-chart";
import { ConsistencyDots } from "@/components/trends/consistency-dots";
import { plan, rangeStats } from "@/lib/progress-data";
import { colors, brandTint } from "@/theme/colors";
import { cardShadow } from "@/theme/shadows";

type RangeKey = "7" | "14" | "30";
const RANGE_OPTIONS: SegmentOption<RangeKey>[] = [
  { key: "7", label: "7 days" },
  { key: "14", label: "14 days" },
  { key: "30", label: "30 days" },
];

function StatCard({
  emoji,
  label,
  value,
  sub,
}: {
  emoji: string;
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <View className="flex-1 rounded-3xl bg-card p-4" style={cardShadow}>
      <View className="flex-row items-center gap-1.5">
        <Emoji symbol={emoji} style={{ fontSize: 12 }} />
        <Text weight="medium" className="text-xs text-muted-foreground">
          {label}
        </Text>
      </View>
      <Text
        weight="bold"
        className="mt-1.5 text-[26px] leading-7 text-foreground"
      >
        {value}
      </Text>
      <Text className="text-xs text-muted-foreground">{sub}</Text>
    </View>
  );
}

export default function Trends() {
  const [range, setRange] = useState<RangeKey>("7");
  const days = parseInt(range, 10);
  const stats = rangeStats(days);
  const onTrack = stats.adherence >= 70;

  const statCards = [
    {
      emoji: "🎯",
      label: "Days on goal",
      value: `${stats.hit} / ${stats.total}`,
      sub: `${stats.adherence}% of days`,
    },
    {
      emoji: "💪",
      label: "Avg protein",
      value: `${stats.avgProtein}g`,
      sub: "per day",
    },
    {
      emoji: "🏅",
      label: "Best day",
      value: `${stats.best}g`,
      sub: "protein logged",
    },
    {
      emoji: "🔥",
      label: "Current streak",
      value: `${stats.streak} days`,
      sub: "goal hit in a row",
    },
  ];

  return (
    <Screen contentClassName="gap-6">
      <Appear>
        <View className="gap-4">
          <View>
            <Text
              weight="bold"
              className="text-[30px] leading-9 tracking-tight text-foreground"
            >
              Trends
            </Text>
            <Text className="mt-1.5 text-base text-muted-foreground">
              Your protein intake against your {plan.name} plan.
            </Text>
          </View>
          <Segmented
            options={RANGE_OPTIONS}
            value={range}
            onChange={setRange}
          />
        </View>
      </Appear>

      <Appear delay={60}>
        <View className="rounded-3xl bg-card p-5" style={cardShadow}>
          <View className="mb-5 flex-row flex-wrap items-center justify-between gap-2">
            <Text weight="semibold" className="text-sm text-foreground">
              Protein intake · last {days} days
            </Text>
            <View className="flex-row items-center gap-3">
              <View className="flex-row items-center gap-1.5">
                <View
                  className="size-2.5 rounded-sm"
                  style={{ backgroundColor: colors.brand }}
                />
                <Text className="text-xs text-muted-foreground">Goal hit</Text>
              </View>
              <View className="flex-row items-center gap-1.5">
                <View
                  className="size-2.5 rounded-sm"
                  style={{ backgroundColor: "rgba(38,38,38,0.14)" }}
                />
                <Text className="text-xs text-muted-foreground">
                  Under goal
                </Text>
              </View>
            </View>
          </View>
          <ProteinChart
            key={range}
            data={stats.slice}
            goal={plan.proteinTarget}
          />
        </View>
      </Appear>

      <Appear delay={100}>
        <ConsistencyDots />
      </Appear>

      <Appear delay={140}>
        <View className="gap-4">
          <View className="flex-row gap-4">
            <StatCard {...statCards[0]} />
            <StatCard {...statCards[1]} />
          </View>
          <View className="flex-row gap-4">
            <StatCard {...statCards[2]} />
            <StatCard {...statCards[3]} />
          </View>
        </View>
      </Appear>

      <Appear delay={180}>
        <View className="gap-4 rounded-3xl bg-card p-5" style={cardShadow}>
          <View className="flex-row items-center gap-2.5">
            <View
              className="size-10 items-center justify-center rounded-xl"
              style={{ backgroundColor: brandTint }}
            >
              <Emoji symbol="🏋️" style={{ fontSize: 18 }} />
            </View>
            <View className="flex-1">
              <Text weight="semibold" className="text-sm text-foreground">
                {plan.name} · {plan.focus}
              </Text>
              <Text className="text-xs text-muted-foreground">
                Training {plan.trainingDays}
              </Text>
            </View>
          </View>

          <View className="flex-row flex-wrap gap-x-5 gap-y-1">
            <Text className="text-xs text-muted-foreground">
              <Text weight="semibold" className="text-foreground">
                {plan.proteinTarget}g
              </Text>{" "}
              protein / day
            </Text>
            <Text className="text-xs text-muted-foreground">
              <Text weight="semibold" className="text-foreground">
                {plan.proteinPerKg}g
              </Text>{" "}
              / kg bodyweight
            </Text>
            <Text className="text-xs text-muted-foreground">
              <Text weight="semibold" className="text-foreground">
                {plan.calorieTarget}
              </Text>{" "}
              kcal / day
            </Text>
          </View>

          <View
            className="flex-row items-center gap-2 self-start rounded-xl px-3.5 py-2.5"
            style={{ backgroundColor: onTrack ? brandTint : colors.muted }}
          >
            <Emoji symbol={onTrack ? "✅" : "⚠️"} style={{ fontSize: 14 }} />
            <Text
              weight="semibold"
              className="text-sm"
              style={{
                color: onTrack ? colors.brandStrong : colors.foreground,
              }}
            >
              {onTrack
                ? `On track — ${stats.hit} of ${stats.total} days hit`
                : `${stats.adherence}% — keep pushing`}
            </Text>
          </View>
        </View>
      </Appear>
    </Screen>
  );
}
