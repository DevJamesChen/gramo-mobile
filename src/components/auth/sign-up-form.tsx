import { useState } from "react";
import { View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";

import { Text } from "@/components/ui/text";
import { Button } from "@/components/ui/button";
import { Segmented, type SegmentOption } from "@/components/ui/segmented";
import { AuthField } from "@/components/auth/auth-field";
import { OAuthButtons, AuthDivider } from "@/components/auth/oauth-buttons";

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

type PlanKey = "free" | "pro" | "coach";
const PLAN_OPTIONS: SegmentOption<PlanKey>[] = [
  { key: "free", label: "Free" },
  { key: "pro", label: "Pro" },
  { key: "coach", label: "Coach" },
];

function normalizePlan(value?: string | string[]): PlanKey {
  const v = Array.isArray(value) ? value[0] : value;
  if (v === "free" || v === "pro" || v === "coach") return v;
  return "pro";
}

export function SignUpForm() {
  const router = useRouter();
  const params = useLocalSearchParams<{ plan?: string }>();

  const [plan, setPlan] = useState<PlanKey>(normalizePlan(params.plan));
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function go() {
    setLoading(true);
    setTimeout(() => router.replace("/home"), 900);
  }

  function onSubmit() {
    if (name.trim().length < 2) return setError("Tell us your name.");
    if (!EMAIL_RE.test(email)) return setError("Enter a valid email address.");
    if (password.length < 8)
      return setError("Use at least 8 characters for your password.");
    setError("");
    go();
  }

  return (
    <View className="gap-5">
      <View className="gap-2">
        <Text weight="medium" className="text-xs text-muted-foreground">
          Choose your plan
        </Text>
        <Segmented options={PLAN_OPTIONS} value={plan} onChange={setPlan} />
      </View>

      <OAuthButtons onProvider={go} disabled={loading} />
      <AuthDivider label="or sign up with email" />

      <AuthField
        label="Full name"
        value={name}
        onChangeText={setName}
        placeholder="Alex Rivera"
        autoCapitalize="words"
      />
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
        placeholder="At least 8 characters"
        secure
      />

      {error ? <Text className="text-xs text-destructive">{error}</Text> : null}

      <Button
        label={loading ? "Creating your account" : "Create account"}
        rightEmoji={loading ? undefined : "→"}
        loading={loading}
        onPress={onSubmit}
      />

      <Text className="text-center text-xs leading-relaxed text-muted-foreground">
        By continuing you agree to Gramo&apos;s Terms and Privacy Policy.
      </Text>
    </View>
  );
}
