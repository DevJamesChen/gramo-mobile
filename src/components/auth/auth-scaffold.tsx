import { KeyboardAvoidingView, Platform, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Logo } from "@/components/logo";
import { Text } from "@/components/ui/text";
import { Emoji } from "@/components/ui/emoji";
import { ProteinRing } from "@/components/tracker/protein-ring";
import { NutrientBars } from "@/components/tracker/nutrient-bars";
import { brandTint } from "@/theme/colors";

const BRAND_POINTS = [
  "Log a meal in under five seconds",
  "See protein, carbs, and fat at a glance",
  "Build a streak that actually sticks",
];

/**
 * The web app's split auth layout, restacked for a phone: the brand panel
 * (logo, a live "Today" card, and the value props) sits above the form.
 */
export function AuthScaffold({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer: React.ReactNode;
}) {
  const insets = useSafeAreaInsets();
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      className="flex-1 bg-background"
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          paddingTop: insets.top + 18,
          paddingBottom: insets.bottom + 28,
        }}
      >
        <View className="gap-9 px-6">
          {/* brand panel */}
          <View className="gap-6">
            <Logo />

            <View
              className="w-full max-w-xs items-center gap-6 self-center rounded-3xl bg-card p-6"
              style={{
                shadowColor: "#000",
                shadowOpacity: 0.08,
                shadowRadius: 16,
                shadowOffset: { width: 0, height: 8 },
                elevation: 4,
              }}
            >
              <Text
                weight="medium"
                className="self-start text-xs text-muted-foreground"
              >
                Today
              </Text>
              <ProteinRing value={128} goal={150} size={148} stroke={11} />
              <View className="w-full">
                <NutrientBars
                  consumed={{
                    protein: 128,
                    carbs: 164,
                    fat: 51,
                    calories: 1740,
                  }}
                  goals={{ protein: 150, carbs: 215, fat: 72, calories: 2200 }}
                />
              </View>
            </View>

            <View>
              <Text
                weight="semibold"
                className="text-xl leading-tight tracking-tight text-foreground"
              >
                Hit your protein goal every single day.
              </Text>
              <View className="mt-5 gap-3.5">
                {BRAND_POINTS.map((p) => (
                  <View key={p} className="flex-row items-start gap-3">
                    <View
                      className="mt-0.5 size-5 items-center justify-center rounded-full"
                      style={{ backgroundColor: brandTint }}
                    >
                      <Emoji symbol="✅" style={{ fontSize: 11 }} />
                    </View>
                    <Text className="flex-1 text-sm text-foreground/80">
                      {p}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          </View>

          {/* form */}
          <View>
            <Text
              weight="semibold"
              className="text-2xl tracking-tight text-foreground"
            >
              {title}
            </Text>
            <Text className="mt-2 text-sm text-muted-foreground">
              {subtitle}
            </Text>
            <View className="mt-7">{children}</View>
            <View className="mt-7 items-center">{footer}</View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
