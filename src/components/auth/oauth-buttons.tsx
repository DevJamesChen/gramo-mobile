import { View } from "react-native";

import { Text } from "@/components/ui/text";
import { PressableScale } from "@/components/ui/pressable-scale";
import { GoogleIcon, AppleIcon } from "@/components/auth/brand-icons";

export function OAuthButtons({
  onProvider,
  disabled,
}: {
  onProvider: (provider: "Google" | "Apple") => void;
  disabled?: boolean;
}) {
  return (
    <View className="flex-row gap-3">
      <PressableScale
        disabled={disabled}
        onPress={() => onProvider("Google")}
        className="h-11 flex-1 flex-row items-center justify-center gap-2 rounded-lg border border-foreground bg-card"
      >
        <GoogleIcon />
        <Text weight="semibold" className="text-sm text-foreground">
          Google
        </Text>
      </PressableScale>
      <PressableScale
        disabled={disabled}
        onPress={() => onProvider("Apple")}
        className="h-11 flex-1 flex-row items-center justify-center gap-2 rounded-lg border border-foreground bg-card"
      >
        <AppleIcon />
        <Text weight="semibold" className="text-sm text-foreground">
          Apple
        </Text>
      </PressableScale>
    </View>
  );
}

export function AuthDivider({ label }: { label: string }) {
  return (
    <View className="flex-row items-center gap-3">
      <View className="h-px flex-1 bg-border" />
      <Text className="text-xs text-muted-foreground">{label}</Text>
      <View className="h-px flex-1 bg-border" />
    </View>
  );
}
