import { useMemo, useRef, useState } from "react";
import { TextInput, View } from "react-native";

import { Emoji } from "@/components/ui/emoji";
import { Text } from "@/components/ui/text";
import { Button } from "@/components/ui/button";
import { Appear } from "@/components/ui/appear";
import { PressableScale } from "@/components/ui/pressable-scale";
import { Segmented, type SegmentOption } from "@/components/ui/segmented";
import { FoodResults } from "@/components/tracker/food-results";
import { PhotoScan } from "@/components/tracker/photo-scan";
import {
  MEALS,
  foodById,
  foods,
  parseMeal,
  type MealKey,
} from "@/lib/tracker-data";
import { useTracker } from "@/lib/tracker-store";
import { colors } from "@/theme/colors";
import { cardShadow } from "@/theme/shadows";

type Mode = "search" | "ai" | "photo";

const POPULAR = [
  "chicken-breast",
  "whey",
  "eggs",
  "greek-yogurt",
  "salmon",
  "cottage-cheese",
  "tuna",
  "turkey-deli",
];

const MODE_OPTIONS: SegmentOption<Mode>[] = [
  { key: "search", label: "Search", emoji: "🔍" },
  { key: "ai", label: "Describe", emoji: "✨" },
  { key: "photo", label: "Photo", emoji: "📷" },
];

const MEAL_OPTIONS: SegmentOption<MealKey>[] = MEALS.map((m) => ({
  key: m.key,
  label: m.label,
}));

export function AddFood() {
  const { target, setTarget, addFood } = useTracker();

  const [mode, setMode] = useState<Mode>("search");
  const [query, setQuery] = useState("");
  const [aiText, setAiText] = useState("");
  const [aiThinking, setAiThinking] = useState(false);
  const [aiMatches, setAiMatches] = useState<string[] | null>(null);
  const aiTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const targetLabel = MEALS.find((m) => m.key === target)?.label ?? "Dinner";

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return POPULAR.filter((id) => foodById.has(id));
    return foods
      .filter(
        (f) =>
          f.name.toLowerCase().includes(q) || f.brand.toLowerCase().includes(q),
      )
      .slice(0, 8)
      .map((f) => f.id);
  }, [query]);

  function runAI() {
    if (!aiText.trim()) return;
    setAiThinking(true);
    setAiMatches(null);
    if (aiTimer.current) clearTimeout(aiTimer.current);
    aiTimer.current = setTimeout(() => {
      setAiMatches(parseMeal(aiText));
      setAiThinking(false);
    }, 750);
  }

  return (
    <View className="gap-4 rounded-3xl bg-card p-5" style={cardShadow}>
      <Text weight="semibold" className="text-base text-foreground">
        Add food
      </Text>

      <Segmented options={MODE_OPTIONS} value={mode} onChange={setMode} />

      <View className="gap-1.5">
        <Text weight="medium" className="px-0.5 text-xs text-muted-foreground">
          Add to
        </Text>
        <Segmented options={MEAL_OPTIONS} value={target} onChange={setTarget} />
      </View>

      {mode === "search" ? (
        <View className="gap-3">
          <View className="relative justify-center">
            <View className="absolute left-4 z-10">
              <Emoji symbol="🔍" style={{ fontSize: 14 }} />
            </View>
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Search chicken, yogurt, oats..."
              placeholderTextColor={colors.mutedForeground}
              className="h-11 rounded-full border border-input bg-background pl-10 pr-4 text-sm text-foreground"
              style={{ fontFamily: "Inter_400Regular" }}
            />
          </View>
          <FoodResults
            label={query.trim() ? "Results" : "Popular"}
            query={query.trim()}
            foodIds={results}
            onAdd={addFood}
          />
        </View>
      ) : mode === "ai" ? (
        <View className="gap-3">
          <TextInput
            value={aiText}
            onChangeText={setAiText}
            multiline
            numberOfLines={2}
            placeholder="Tell Gramo what you ate, like 'grilled chicken with rice and broccoli'"
            placeholderTextColor={colors.mutedForeground}
            className="min-h-[68px] rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground"
            style={{ fontFamily: "Inter_400Regular", textAlignVertical: "top" }}
          />
          <Button
            label={aiThinking ? "Reading your meal" : "Log with AI"}
            leftEmoji={aiThinking ? "⏳" : "✨"}
            loading={aiThinking}
            disabled={!aiText.trim()}
            onPress={runAI}
          />

          {aiMatches !== null && !aiThinking ? (
            aiMatches.length > 0 ? (
              <Appear style={{ gap: 4 }}>
                <View className="flex-row items-center justify-between px-0.5 pb-1">
                  <Text
                    weight="medium"
                    className="text-xs text-muted-foreground"
                  >
                    Gramo found {aiMatches.length}
                  </Text>
                  <PressableScale onPress={() => aiMatches.forEach(addFood)}>
                    <Text
                      weight="semibold"
                      className="text-xs text-brand-strong"
                    >
                      Add all
                    </Text>
                  </PressableScale>
                </View>
                <FoodResults foodIds={aiMatches} onAdd={addFood} />
              </Appear>
            ) : (
              <Text className="px-1 py-3 text-center text-sm text-muted-foreground">
                Could not pick that out. Try the search instead.
              </Text>
            )
          ) : null}
        </View>
      ) : (
        <PhotoScan
          mealLabel={targetLabel}
          onLog={(ids) => ids.forEach(addFood)}
        />
      )}
    </View>
  );
}
