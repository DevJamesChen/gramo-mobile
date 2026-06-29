import { useState } from "react";
import {
  Pressable,
  TextInput,
  View,
  type KeyboardTypeOptions,
} from "react-native";

import { Text } from "@/components/ui/text";
import { Emoji } from "@/components/ui/emoji";
import { colors } from "@/theme/colors";

export function AuthField({
  label,
  value,
  onChangeText,
  placeholder,
  secure,
  keyboardType,
  autoCapitalize = "none",
  editable = true,
  rightLabel,
}: {
  label: string;
  value: string;
  onChangeText: (t: string) => void;
  placeholder?: string;
  secure?: boolean;
  keyboardType?: KeyboardTypeOptions;
  autoCapitalize?: "none" | "words" | "sentences";
  editable?: boolean;
  rightLabel?: React.ReactNode;
}) {
  const [show, setShow] = useState(false);

  return (
    <View className="gap-2">
      <View className="flex-row items-center justify-between">
        <Text weight="medium" className="text-sm text-foreground">
          {label}
        </Text>
        {rightLabel}
      </View>
      <View className="relative justify-center">
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.mutedForeground}
          secureTextEntry={secure && !show}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          editable={editable}
          autoCorrect={false}
          className="h-11 rounded-lg border border-input bg-background px-3 text-sm text-foreground"
          style={{
            fontFamily: "Inter_400Regular",
            paddingRight: secure ? 40 : 12,
          }}
        />
        {secure ? (
          <Pressable
            onPress={() => setShow((v) => !v)}
            accessibilityLabel={show ? "Hide password" : "Show password"}
            className="absolute right-2 size-8 items-center justify-center"
          >
            <Emoji symbol={show ? "🙈" : "👁️"} style={{ fontSize: 14 }} />
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}
