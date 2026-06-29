import { Link } from "expo-router";

import { Text } from "@/components/ui/text";
import { AuthScaffold } from "@/components/auth/auth-scaffold";
import { SignUpForm } from "@/components/auth/sign-up-form";

export default function SignUp() {
  return (
    <AuthScaffold
      title="Create your account"
      subtitle="Set your protein goal and start a streak today."
      footer={
        <Text className="text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link href="/sign-in">
            <Text weight="semibold" className="text-sm text-brand-strong">
              Sign in
            </Text>
          </Link>
        </Text>
      }
    >
      <SignUpForm />
    </AuthScaffold>
  );
}
