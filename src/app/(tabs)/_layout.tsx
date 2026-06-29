import { type ComponentProps } from "react";
import { Pressable, View } from "react-native";
import { Tabs } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  House,
  TrendingUp,
  Users,
  Settings,
  type LucideIcon,
} from "lucide-react-native";

import { Text } from "@/components/ui/text";
import { colors, brandTint } from "@/theme/colors";
import { floatShadow } from "@/theme/shadows";

const TABS: { name: string; label: string; Icon: LucideIcon }[] = [
  { name: "home", label: "Home", Icon: House },
  { name: "trends", label: "Trends", Icon: TrendingUp },
  { name: "feed", label: "Feed", Icon: Users },
  { name: "settings", label: "Settings", Icon: Settings },
];

// the exact props expo-router hands a custom tab bar, without importing the
// vendored react-navigation package directly
type TabBarProps = Parameters<
  NonNullable<ComponentProps<typeof Tabs>["tabBar"]>
>[0];

/**
 * A custom floating tab bar. Built by hand (rather than the default bar) so the
 * icon-over-label layout has room and never clips, with a lime-tinted chip
 * behind the active icon.
 */
function FloatingTabBar({ state, navigation }: TabBarProps) {
  const insets = useSafeAreaInsets();
  return (
    <View
      style={{
        position: "absolute",
        left: 16,
        right: 16,
        bottom: insets.bottom + 12,
        height: 70,
        borderRadius: 26,
        backgroundColor: "#ffffff",
        flexDirection: "row",
        alignItems: "center",
        ...floatShadow,
      }}
    >
      {state.routes.map((route, idx) => {
        const tab = TABS.find((t) => t.name === route.name);
        if (!tab) return null;
        const focused = state.index === idx;
        const tint = focused ? colors.brandStrong : colors.mutedForeground;

        function onPress() {
          const event = navigation.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          });
          if (!focused && !event.defaultPrevented) {
            navigation.navigate(route.name as never);
          }
        }

        return (
          <Pressable
            key={route.key}
            onPress={onPress}
            accessibilityRole="button"
            accessibilityState={focused ? { selected: true } : {}}
            accessibilityLabel={tab.label}
            style={({ pressed }) => ({
              flex: 1,
              alignItems: "center",
              justifyContent: "center",
              gap: 3,
              opacity: pressed ? 0.6 : 1,
            })}
          >
            <View
              style={{
                paddingHorizontal: 18,
                paddingVertical: 5,
                borderRadius: 13,
                backgroundColor: focused ? brandTint : "transparent",
              }}
            >
              <tab.Icon color={tint} size={22} strokeWidth={2.1} />
            </View>
            <Text weight="medium" style={{ color: tint, fontSize: 11 }}>
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      tabBar={(props) => <FloatingTabBar {...props} />}
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: colors.background },
      }}
    >
      {TABS.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{ title: tab.label }}
        />
      ))}
    </Tabs>
  );
}
