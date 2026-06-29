import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { cn } from "@/lib/utils";

/** A scrollable screen body with top safe-area inset and room above the tab bar. */
export function Screen({
  children,
  contentClassName,
}: {
  children: React.ReactNode;
  contentClassName?: string;
}) {
  const insets = useSafeAreaInsets();
  return (
    <View className="flex-1 bg-background">
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          paddingTop: insets.top + 16,
          // clear the floating tab bar (bottom: insets.bottom + 14, height 70)
          paddingBottom: insets.bottom + 104,
        }}
      >
        <View className={cn("px-5", contentClassName)}>{children}</View>
      </ScrollView>
    </View>
  );
}
