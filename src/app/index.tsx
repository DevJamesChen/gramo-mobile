import { Redirect } from "expo-router";

// The app opens at the sign-in screen; auth lives outside the tab navigator.
export default function Index() {
  return <Redirect href="/(auth)/sign-in" />;
}
