import { useEffect, useRef, useState } from "react";
import { AccessibilityInfo, Platform } from "react-native";

// react-native-web throttles its animation frames when the tab is idle, which
// can freeze a tween partway. Snap to the target there so values stay accurate.
const ANIMATE = Platform.OS !== "web";

/**
 * Eases a number toward `target` with an ease-out curve, counting up from 0 on
 * first mount and tweening on every change. Snaps instantly when the user
 * prefers reduced motion. Interruptible: a new target animates from wherever
 * the value currently is.
 */
export function useAnimatedNumber(target: number, duration = 650) {
  const [display, setDisplay] = useState(ANIMATE ? 0 : target);
  const currentRef = useRef(0);
  const rafRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (!ANIMATE) {
      currentRef.current = target;
      const id = requestAnimationFrame(() => setDisplay(target));
      return () => cancelAnimationFrame(id);
    }

    let cancelled = false;

    AccessibilityInfo.isReduceMotionEnabled().then((reduce) => {
      if (cancelled) return;
      if (reduce) {
        currentRef.current = target;
        setDisplay(target);
        return;
      }

      const from = currentRef.current;
      const start = Date.now();

      const tick = () => {
        const t = Math.min(1, (Date.now() - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const value = from + (target - from) * eased;
        currentRef.current = value;
        setDisplay(value);
        if (t < 1) rafRef.current = requestAnimationFrame(tick);
      };

      rafRef.current = requestAnimationFrame(tick);
    });

    return () => {
      cancelled = true;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [target, duration]);

  return display;
}
