import { useEffect, useState } from "react";
import {
  Platform,
  Pressable,
  View,
  type LayoutChangeEvent,
} from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

import { Emoji } from "@/components/ui/emoji";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";

const ANIMATE = Platform.OS !== "web";

export type SegmentOption<T extends string> = {
  key: T;
  label: string;
  emoji?: string;
};

/**
 * A sliding segmented control. The white indicator tweens between segments,
 * mirroring the web app's translateX segmented toggles.
 */
export function Segmented<T extends string>({
  options,
  value,
  onChange,
  className,
}: {
  options: SegmentOption<T>[];
  value: T;
  onChange: (key: T) => void;
  className?: string;
}) {
  const idx = Math.max(
    0,
    options.findIndex((o) => o.key === value),
  );
  const [width, setWidth] = useState(0);
  const reduce = useReducedMotion();
  const tx = useSharedValue(0);

  const segW = width > 0 ? (width - 8) / options.length : 0;

  useEffect(() => {
    const next = idx * segW;
    tx.value =
      reduce || !ANIMATE
        ? next
        : withTiming(next, { duration: 300, easing: Easing.out(Easing.cubic) });
  }, [idx, segW, reduce, tx]);

  const indicatorStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: tx.value }],
  }));

  function onLayout(e: LayoutChangeEvent) {
    setWidth(e.nativeEvent.layout.width);
  }

  return (
    <View
      onLayout={onLayout}
      className={cn(
        "relative h-10 flex-row rounded-xl bg-muted p-1",
        className,
      )}
    >
      {segW > 0 ? (
        <Animated.View
          pointerEvents="none"
          style={[
            {
              position: "absolute",
              left: 4,
              top: 4,
              bottom: 4,
              width: segW,
              borderRadius: 8,
              backgroundColor: "#ffffff",
              shadowColor: "#000",
              shadowOpacity: 0.08,
              shadowRadius: 4,
              shadowOffset: { width: 0, height: 1 },
              elevation: 1,
            },
            indicatorStyle,
          ]}
        />
      ) : null}

      {options.map((o) => {
        const active = o.key === value;
        return (
          <Pressable
            key={o.key}
            onPress={() => onChange(o.key)}
            className="z-10 flex-1 flex-row items-center justify-center gap-1"
          >
            {o.emoji ? (
              <Emoji symbol={o.emoji} style={{ fontSize: 13 }} />
            ) : null}
            <Text
              weight={active ? "semibold" : "medium"}
              className={cn(
                "text-xs",
                active ? "text-foreground" : "text-muted-foreground",
              )}
            >
              {o.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
