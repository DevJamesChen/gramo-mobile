import { useEffect } from "react";
import { Platform, type StyleProp, type ViewStyle } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
} from "react-native-reanimated";

// react-native-web's animation loop is unreliable (it can stall mid-tween), so
// entrance animations settle instantly there. Native keeps the motion.
const ANIMATE = Platform.OS !== "web";

/**
 * A mount fade-and-rise. Driven by useAnimatedStyle (not a layout `entering`
 * animation) so it always settles fully visible, including on react-native-web
 * where layout animations are unreliable. Snaps when reduced motion is on.
 */
export function Appear({
  children,
  delay = 0,
  distance = 12,
  style,
}: {
  children: React.ReactNode;
  delay?: number;
  distance?: number;
  style?: StyleProp<ViewStyle>;
}) {
  const reduce = useReducedMotion();
  const animate = ANIMATE && !reduce;
  const p = useSharedValue(animate ? 0 : 1);

  useEffect(() => {
    if (!animate) {
      p.value = 1;
      return;
    }
    p.value = withDelay(
      delay,
      withTiming(1, { duration: 460, easing: Easing.out(Easing.cubic) }),
    );
  }, [p, delay, animate]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: p.value,
    transform: [{ translateY: (1 - p.value) * distance }],
  }));

  return (
    <Animated.View style={[animatedStyle, style]}>{children}</Animated.View>
  );
}
