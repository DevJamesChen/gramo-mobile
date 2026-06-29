/* eslint-disable react-hooks/immutability -- Reanimated shared values are mutated via `.value` by design; the React Compiler immutability rule does not model them. */
import { Platform, Pressable, type PressableProps } from "react-native";
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { cssInterop } from "nativewind";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

// NativeWind does not register reanimated-wrapped components, so without this
// the `className` on AnimatedPressable (button background, padding, radius) is
// silently dropped. Register it once so Tailwind classes resolve to styles.
cssInterop(AnimatedPressable, { className: "style" });

const ANIMATE = Platform.OS !== "web";

/** A Pressable that springs down slightly on press, the app-wide tap feel. */
export function PressableScale({
  children,
  to = 0.97,
  className,
  style,
  ...rest
}: PressableProps & { to?: number; className?: string }) {
  const scale = useSharedValue(1);
  const reduce = useReducedMotion();
  const animate = ANIMATE && !reduce;

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  function pressIn() {
    if (animate) scale.value = withTiming(to, { duration: 90 });
  }
  function pressOut() {
    if (animate) scale.value = withTiming(1, { duration: 130 });
  }

  return (
    <AnimatedPressable
      className={className}
      onPressIn={pressIn}
      onPressOut={pressOut}
      style={[animatedStyle, style]}
      {...rest}
    >
      {children}
    </AnimatedPressable>
  );
}
