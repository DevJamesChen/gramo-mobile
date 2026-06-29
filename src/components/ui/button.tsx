import { ActivityIndicator, View } from "react-native";

import { Emoji } from "@/components/ui/emoji";
import { Text } from "@/components/ui/text";
import { PressableScale } from "@/components/ui/pressable-scale";
import { cn } from "@/lib/utils";

type Variant = "default" | "outline";

/** Primary lime CTA and the dark-bordered outline button, matching the web set. */
export function Button({
  label,
  onPress,
  variant = "default",
  disabled,
  loading,
  leftEmoji,
  rightEmoji,
  className,
}: {
  label: string;
  onPress?: () => void;
  variant?: Variant;
  disabled?: boolean;
  loading?: boolean;
  leftEmoji?: string;
  rightEmoji?: string;
  className?: string;
}) {
  const isDefault = variant === "default";
  const textColor = isDefault ? "text-brand-foreground" : "text-foreground";

  return (
    <PressableScale
      onPress={onPress}
      disabled={disabled || loading}
      className={cn(
        "h-11 flex-row items-center justify-center gap-2 rounded-lg px-4",
        isDefault ? "bg-primary" : "border border-foreground bg-card",
        (disabled || loading) && "opacity-50",
        className,
      )}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={isDefault ? "#1b290e" : "#262626"}
        />
      ) : (
        <View className="flex-row items-center gap-2">
          {leftEmoji ? (
            <Emoji symbol={leftEmoji} style={{ fontSize: 14 }} />
          ) : null}
          <Text weight="semibold" className={cn("text-sm", textColor)}>
            {label}
          </Text>
          {rightEmoji ? (
            <Emoji symbol={rightEmoji} style={{ fontSize: 16 }} />
          ) : null}
        </View>
      )}
    </PressableScale>
  );
}
