import { Link } from "expo-router";

import { Text } from "@/components/ui/text";
import { AuthScaffold } from "@/components/auth/auth-scaffold";
import { SignInForm } from "@/components/auth/sign-in-form";

export default function SignIn() {
  return (
    <AuthScaffold
      title="Welcome back"
      subtitle="Log your first meal in seconds and pick up your streak."
      footer={
        <Text className="text-sm text-muted-foreground">
          New to Gramo?{" "}
          <Link href="/sign-up">
            <Text weight="semibold" className="text-sm text-brand-strong">
              Create an account
            </Text>
          </Link>
        </Text>
      }
    >
      <SignInForm />
    </AuthScaffold>
  );
}
