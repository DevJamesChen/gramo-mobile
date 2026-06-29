import { useEffect, useState } from "react";
import { Image, View } from "react-native";
import * as ImagePicker from "expo-image-picker";
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

import { Emoji } from "@/components/ui/emoji";
import { Text } from "@/components/ui/text";
import { Button } from "@/components/ui/button";
import { Appear } from "@/components/ui/appear";
import { PressableScale } from "@/components/ui/pressable-scale";
import { foodById, recognizePhoto, type Recognition } from "@/lib/tracker-data";
import { colors, brandTint } from "@/theme/colors";

const PREVIEW_H = 176;

/**
 * Gramo Vision: the user snaps or uploads a meal photo, the AI "recognizes"
 * the dish and estimates calories and protein from the foods it sees.
 */
export function PhotoScan({
  mealLabel,
  onLog,
}: {
  mealLabel: string;
  onLog: (foodIds: string[]) => void;
}) {
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<Recognition | null>(null);
  const [logged, setLogged] = useState(false);

  const reduce = useReducedMotion();
  const scan = useSharedValue(0);

  useEffect(() => {
    if (scanning && !reduce) {
      scan.value = 0;
      scan.value = withRepeat(
        withTiming(1, { duration: 1400, easing: Easing.inOut(Easing.ease) }),
        -1,
        false,
      );
    } else {
      cancelAnimation(scan);
    }
    return () => cancelAnimation(scan);
  }, [scanning, reduce, scan]);

  const scanLineStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: scan.value * (PREVIEW_H - 2) }],
    opacity: scan.value < 0.1 || scan.value > 0.9 ? 0 : 1,
  }));

  async function handleAsset(asset: ImagePicker.ImagePickerAsset) {
    setPhotoUri(asset.uri);
    setResult(null);
    setLogged(false);
    setScanning(true);
    const seed =
      (asset.fileName?.length ?? asset.uri.length) +
      Math.round(asset.fileSize ?? asset.width ?? 0);
    setTimeout(() => {
      setResult(recognizePhoto(seed));
      setScanning(false);
    }, 1500);
  }

  async function pickFromLibrary() {
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      quality: 0.7,
    });
    if (!res.canceled && res.assets[0]) handleAsset(res.assets[0]);
  }

  async function takePhoto() {
    const perm = await ImagePicker.requestCameraPermissionsAsync();
    if (!perm.granted) return;
    const res = await ImagePicker.launchCameraAsync({ quality: 0.7 });
    if (!res.canceled && res.assets[0]) handleAsset(res.assets[0]);
  }

  function reset() {
    setPhotoUri(null);
    setResult(null);
    setScanning(false);
    setLogged(false);
  }

  if (!photoUri) {
    return (
      <View className="gap-3">
        <PressableScale
          to={0.99}
          onPress={pickFromLibrary}
          className="items-center justify-center gap-1.5 rounded-xl border border-dashed border-input bg-muted/40 px-4 py-9"
        >
          <Emoji symbol="📷" style={{ fontSize: 30 }} />
          <Text weight="semibold" className="text-sm text-foreground">
            Snap or upload a meal photo
          </Text>
          <Text className="text-center text-xs text-muted-foreground">
            Gramo AI reads the plate and estimates the calories
          </Text>
        </PressableScale>
        <PressableScale
          onPress={takePhoto}
          className="flex-row items-center justify-center gap-1.5 py-1"
        >
          <Emoji symbol="📸" style={{ fontSize: 13 }} />
          <Text weight="medium" className="text-xs text-muted-foreground">
            Use camera instead
          </Text>
        </PressableScale>
      </View>
    );
  }

  return (
    <View className="gap-3">
      <View
        className="overflow-hidden rounded-xl border border-border"
        style={{ height: PREVIEW_H }}
      >
        <Image
          source={{ uri: photoUri }}
          style={{ width: "100%", height: PREVIEW_H }}
          resizeMode="cover"
        />
        {scanning ? (
          <>
            <View
              className="absolute inset-0"
              style={{ backgroundColor: "rgba(38,38,38,0.15)" }}
            />
            <Animated.View
              style={[
                {
                  position: "absolute",
                  left: 0,
                  right: 0,
                  height: 2,
                  backgroundColor: colors.brand,
                  shadowColor: colors.brand,
                  shadowOpacity: 0.9,
                  shadowRadius: 8,
                },
                scanLineStyle,
              ]}
            />
            <View
              className="absolute inset-x-0 bottom-0 flex-row items-center gap-2 px-3 py-2"
              style={{ backgroundColor: "rgba(38,38,38,0.75)" }}
            >
              <Emoji symbol="✨" style={{ fontSize: 12 }} />
              <Text weight="medium" className="text-xs text-white">
                Looking at your plate...
              </Text>
            </View>
          </>
        ) : null}
      </View>

      {result && !scanning ? (
        <Appear style={{ gap: 12 }}>
          <View className="rounded-xl bg-secondary p-3.5">
            <View className="flex-row items-center justify-between gap-2">
              <Text
                weight="semibold"
                className="flex-1 text-sm text-foreground"
              >
                {result.name}
              </Text>
              <View
                className="rounded-full px-2 py-0.5"
                style={{ backgroundColor: brandTint }}
              >
                <Text
                  weight="semibold"
                  className="text-[11px] text-brand-strong"
                >
                  {result.confidence}% match
                </Text>
              </View>
            </View>

            <View className="mt-2 flex-row items-baseline gap-3">
              <View className="flex-row items-baseline">
                <Text weight="bold" className="text-2xl text-foreground">
                  {Math.round(result.calories)}
                </Text>
                <Text className="ml-1 text-xs text-muted-foreground">kcal</Text>
              </View>
              <Text className="text-sm text-muted-foreground">
                <Text weight="semibold" className="text-foreground">
                  {Math.round(result.protein)}g
                </Text>{" "}
                protein
              </Text>
            </View>

            <View className="mt-3 gap-1.5 border-t border-border pt-2.5">
              {result.foodIds.map((id) => {
                const f = foodById.get(id);
                if (!f) return null;
                return (
                  <View
                    key={id}
                    className="flex-row items-center justify-between gap-2"
                  >
                    <Text
                      numberOfLines={1}
                      className="flex-1 text-xs text-foreground"
                    >
                      {f.name}
                    </Text>
                    <Text className="text-xs text-muted-foreground">
                      {f.protein}g · {f.calories} kcal
                    </Text>
                  </View>
                );
              })}
            </View>
          </View>

          {logged ? (
            <View
              className="flex-row items-center justify-center gap-2 rounded-lg py-2.5"
              style={{ backgroundColor: brandTint }}
            >
              <Emoji symbol="✅" style={{ fontSize: 14 }} />
              <Text weight="semibold" className="text-sm text-brand-strong">
                Added to {mealLabel}
              </Text>
            </View>
          ) : (
            <Button
              label={`Log to ${mealLabel}`}
              leftEmoji="➕"
              onPress={() => {
                onLog(result.foodIds);
                setLogged(true);
              }}
            />
          )}

          <PressableScale onPress={reset} className="items-center py-1">
            <Text weight="medium" className="text-xs text-muted-foreground">
              Try another photo
            </Text>
          </PressableScale>
        </Appear>
      ) : null}
    </View>
  );
}
