import { useState } from "react";
import { View } from "react-native";
import { useRouter } from "expo-router";

import { Text } from "@/components/ui/text";
import { Button } from "@/components/ui/button";
import { PressableScale } from "@/components/ui/pressable-scale";
import { AuthField } from "@/components/auth/auth-field";
import { OAuthButtons, AuthDivider } from "@/components/auth/oauth-buttons";

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export function SignInForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function go() {
    setLoading(true);
    setTimeout(() => router.replace("/home"), 900);
  }

  function onSubmit() {
    if (!EMAIL_RE.test(email)) return setError("Enter a valid email address.");
    if (!password) return setError("Enter your password.");
    setError("");
    go();
  }

  return (
    <View className="gap-5">
      <OAuthButtons onProvider={go} disabled={loading} />
      <AuthDivider label="or continue with email" />

      <AuthField
        label="Email"
        value={email}
        onChangeText={setEmail}
        placeholder="you@email.com"
        keyboardType="email-address"
      />
      <AuthField
        label="Password"
        value={password}
        onChangeText={setPassword}
        placeholder="••••••••"
        secure
        rightLabel={
          <PressableScale>
            <Text className="text-xs text-muted-foreground">
              Forgot password?
            </Text>
          </PressableScale>
        }
      />

      {error ? <Text className="text-xs text-destructive">{error}</Text> : null}

      <Button
        label={loading ? "Signing in" : "Sign in"}
        rightEmoji={loading ? undefined : "→"}
        loading={loading}
        onPress={onSubmit}
      />
    </View>
  );
}
