import { useRef, useState } from "react";
import { Pressable, ScrollView, TextInput, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSequence,
  withTiming,
  type SharedValue,
} from "react-native-reanimated";

import { Emoji } from "@/components/ui/emoji";
import { Text } from "@/components/ui/text";
import { Appear } from "@/components/ui/appear";
import { PressableScale } from "@/components/ui/pressable-scale";
import { cn } from "@/lib/utils";
import { colors, brandTint } from "@/theme/colors";
import {
  feedPosts,
  stories,
  suggested,
  avatarColor,
  type FeedPost,
  type PostType,
} from "@/lib/feed-data";
import { profile } from "@/lib/tracker-data";
import { cardShadow } from "@/theme/shadows";

const REACTIONS = ["🔥", "💪", "👏", "🎉", "🙌"];

const MEDIA_TINT: Record<PostType, string> = {
  achievement: "rgba(162, 227, 38, 0.24)",
  milestone: "rgba(255, 172, 110, 0.34)",
  meal: "rgba(63, 190, 144, 0.22)",
  update: "transparent",
};

function Avatar({
  initials,
  color,
  size = 40,
  fontSize = 14,
}: {
  initials: string;
  color: string;
  size?: number;
  fontSize?: number;
}) {
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: color,
      }}
      className="items-center justify-center"
    >
      <Text weight="semibold" style={{ color: "#fff", fontSize }}>
        {initials}
      </Text>
    </View>
  );
}

function StoriesRow() {
  const userColor = avatarColor(profile.name);
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ gap: 16, paddingHorizontal: 2 }}
    >
      <Pressable className="w-16 items-center gap-1.5">
        <View className="size-16 items-center justify-center rounded-full border-2 border-dashed border-input">
          <Avatar initials={profile.initials} color={userColor} size={50} />
          <View
            className="absolute -bottom-0.5 -right-0.5 size-5 items-center justify-center rounded-full"
            style={{
              backgroundColor: colors.brand,
              borderWidth: 2,
              borderColor: "#fff",
            }}
          >
            <Emoji symbol="➕" style={{ fontSize: 8 }} />
          </View>
        </View>
        <Text weight="medium" className="text-[11px] text-foreground">
          Your story
        </Text>
      </Pressable>

      {stories.map((s) => (
        <View key={s.name} className="w-16 items-center gap-1.5">
          <LinearGradient
            colors={["#a2e326", "#ffac6e", "#ff2057"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{ borderRadius: 999, padding: 2.5 }}
          >
            <View
              style={{
                borderRadius: 999,
                backgroundColor: "#fff",
                padding: 2.5,
              }}
            >
              <Avatar initials={s.initials} color={s.color} size={50} />
            </View>
          </LinearGradient>
          <View className="w-full flex-row items-center justify-center gap-1">
            {s.live ? (
              <View
                className="size-1.5 rounded-full"
                style={{ backgroundColor: "#ff2057" }}
              />
            ) : null}
            <Text
              numberOfLines={1}
              className="text-[11px] text-muted-foreground"
            >
              {s.name}
            </Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

function Composer({ onShare }: { onShare: (text: string) => void }) {
  const [draft, setDraft] = useState("");
  const userColor = avatarColor(profile.name);

  const actions = [
    { emoji: "📷", label: "Photo", prefill: "📷 Today's plate: " },
    { emoji: "🏅", label: "Win", prefill: "Just hit " },
    { emoji: "📊", label: "Progress", prefill: "This week I " },
  ];

  function share() {
    const text = draft.trim();
    if (!text) return;
    onShare(text);
    setDraft("");
  }

  return (
    <View className="rounded-3xl bg-card p-4" style={cardShadow}>
      <View className="flex-row items-start gap-3">
        <Avatar initials={profile.initials} color={userColor} size={44} />
        <View className="min-w-0 flex-1">
          <TextInput
            value={draft}
            onChangeText={setDraft}
            multiline
            placeholder="Share a win from today..."
            placeholderTextColor={colors.mutedForeground}
            className="min-h-[60px] rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground"
            style={{ fontFamily: "Inter_400Regular", textAlignVertical: "top" }}
          />
          <View className="mt-3 flex-row flex-wrap items-center gap-1.5">
            {actions.map((a) => (
              <PressableScale
                key={a.label}
                onPress={() => setDraft((d) => (d ? d : a.prefill))}
                className="flex-row items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-1"
              >
                <Emoji symbol={a.emoji} style={{ fontSize: 12 }} />
                <Text weight="medium" className="text-xs text-muted-foreground">
                  {a.label}
                </Text>
              </PressableScale>
            ))}
            <PressableScale
              onPress={share}
              disabled={!draft.trim()}
              className={cn(
                "ml-auto h-9 flex-row items-center gap-1.5 rounded-full px-4",
                draft.trim() ? "bg-primary" : "bg-primary opacity-50",
              )}
            >
              <Emoji symbol="📤" style={{ fontSize: 12 }} />
              <Text weight="semibold" className="text-sm text-brand-foreground">
                Share
              </Text>
            </PressableScale>
          </View>
        </View>
      </View>
    </View>
  );
}

function PostMedia({
  post,
  onDoubleLike,
  burst,
}: {
  post: FeedPost;
  onDoubleLike: () => void;
  burst: SharedValue<number>;
}) {
  const lastTap = useRef(0);
  function onPress() {
    const now = Date.now();
    if (now - lastTap.current < 280) onDoubleLike();
    lastTap.current = now;
  }

  const burstStyle = useAnimatedStyle(() => ({
    opacity: burst.value,
    transform: [{ scale: 0.6 + burst.value * 0.7 }],
  }));

  return (
    <Pressable onPress={onPress}>
      <LinearGradient
        colors={[MEDIA_TINT[post.type], "rgba(255,255,255,0)"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{
          marginTop: 12,
          height: 208,
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          borderRadius: 16,
          borderWidth: 1,
          borderColor: colors.border,
        }}
      >
        {post.badge ? (
          <View className="absolute left-3 top-3 flex-row items-center gap-1.5 rounded-full border border-border bg-card/90 px-2.5 py-1">
            <Emoji symbol="🏅" style={{ fontSize: 12 }} />
            <Text weight="semibold" className="text-xs text-foreground">
              {post.badge}
            </Text>
          </View>
        ) : null}

        <View className="items-center">
          <Emoji symbol={post.emoji ?? "🍽️"} style={{ fontSize: 48 }} />
          {post.stat ? (
            <>
              <Text
                weight="bold"
                className="mt-2 text-4xl tracking-tight text-foreground"
              >
                {post.stat}
              </Text>
              <Text className="text-sm text-muted-foreground">
                {post.statLabel}
              </Text>
            </>
          ) : null}
          {post.mealName ? (
            <>
              <Text
                weight="semibold"
                className="mt-2 max-w-[14rem] text-center text-base text-foreground"
              >
                {post.mealName}
              </Text>
              {post.macros ? (
                <View className="mt-2 flex-row items-center gap-1.5">
                  {[
                    { k: "P", v: post.macros.p, c: colors.proteinBar },
                    { k: "C", v: post.macros.c, c: colors.carbs },
                    { k: "F", v: post.macros.f, c: colors.fat },
                  ].map((mm) => (
                    <View
                      key={mm.k}
                      className="flex-row items-center gap-1 rounded-full bg-card/80 px-2 py-0.5"
                    >
                      <Text
                        weight="semibold"
                        className="text-xs"
                        style={{ color: mm.c }}
                      >
                        {mm.k}
                      </Text>
                      <Text weight="medium" className="text-xs text-foreground">
                        {mm.v}g
                      </Text>
                    </View>
                  ))}
                </View>
              ) : null}
            </>
          ) : null}
        </View>

        <Animated.Text
          pointerEvents="none"
          style={[{ position: "absolute", fontSize: 80 }, burstStyle]}
        >
          🔥
        </Animated.Text>
      </LinearGradient>
    </Pressable>
  );
}

function Post({ post }: { post: FeedPost }) {
  const [reaction, setReaction] = useState<string | null>(null);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [saved, setSaved] = useState(false);
  const [commentCount, setCommentCount] = useState(post.comments);
  const [myComment, setMyComment] = useState<string | null>(null);
  const [commentText, setCommentText] = useState("");

  const reduce = useReducedMotion();
  const burst = useSharedValue(0);

  const baseTotal = post.reactions.reduce((s, r) => s + r.count, 0);
  const total = baseTotal + (reaction ? 1 : 0);
  const emojiSet = [
    ...new Set([
      ...post.reactions.map((r) => r.emoji),
      ...(reaction ? [reaction] : []),
    ]),
  ].slice(0, 3);

  function react(e: string) {
    setReaction((cur) => (cur === e ? null : e));
    setPickerOpen(false);
  }

  function doubleLike() {
    if (!reaction) setReaction("🔥");
    if (reduce) return;
    burst.value = 0;
    burst.value = withSequence(
      withTiming(1, { duration: 220 }),
      withTiming(0, { duration: 380 }),
    );
  }

  function postComment() {
    const text = commentText.trim();
    if (!text) return;
    setMyComment(text);
    setCommentCount((c) => c + 1);
    setCommentText("");
  }

  return (
    <Appear>
      <View className="rounded-3xl bg-card p-4" style={cardShadow}>
        {/* header */}
        <View className="flex-row items-center gap-3">
          <Avatar initials={post.initials} color={post.color} size={44} />
          <View className="min-w-0 flex-1">
            <View className="flex-row items-center gap-1">
              <Text weight="semibold" className="text-sm text-foreground">
                {post.name}
              </Text>
              {post.verified ? (
                <Emoji symbol="✅" style={{ fontSize: 11 }} />
              ) : null}
              <Text className="text-sm text-muted-foreground">
                · {post.time}
              </Text>
            </View>
            <Text className="text-xs text-muted-foreground">{post.handle}</Text>
          </View>
          <Emoji
            symbol="···"
            style={{ fontSize: 16, color: colors.mutedForeground }}
          />
        </View>

        {/* caption */}
        <Text className="mt-3 text-sm leading-relaxed text-foreground">
          {post.text}
        </Text>

        {/* media */}
        {post.type !== "update" ? (
          <PostMedia post={post} onDoubleLike={doubleLike} burst={burst} />
        ) : null}

        {/* reactions summary */}
        <View className="mt-3 flex-row items-center gap-1.5">
          <View className="flex-row">
            {emojiSet.map((e, i) => (
              <View
                key={e}
                style={{ marginLeft: i === 0 ? 0 : -6 }}
                className="size-5 items-center justify-center rounded-full bg-secondary"
              >
                <Emoji symbol={e} style={{ fontSize: 10 }} />
              </View>
            ))}
          </View>
          <Text className="text-xs text-muted-foreground">
            Liked by{" "}
            <Text weight="medium" className="text-foreground">
              {post.likedBy[0]}
            </Text>{" "}
            and {total - 1} others
          </Text>
        </View>

        {/* engagement bar */}
        <View className="relative mt-2 flex-row items-center gap-1 border-t border-border pt-2">
          {pickerOpen ? (
            <View
              style={{
                position: "absolute",
                top: -36,
                left: 0,
                zIndex: 20,
                shadowColor: "#000",
                shadowOpacity: 0.1,
                shadowRadius: 8,
                shadowOffset: { width: 0, height: 2 },
                elevation: 3,
              }}
            >
              <View className="flex-row gap-0.5 rounded-full border border-border bg-card px-1 py-1">
                {REACTIONS.map((e) => (
                  <Pressable
                    key={e}
                    onPress={() => react(e)}
                    className="size-8 items-center justify-center rounded-full"
                  >
                    <Emoji symbol={e} style={{ fontSize: 18 }} />
                  </Pressable>
                ))}
              </View>
            </View>
          ) : null}

          <Pressable
            onPress={() => react("🔥")}
            onLongPress={() => setPickerOpen((v) => !v)}
            className={cn(
              "flex-row items-center gap-1.5 rounded-full px-3 py-1.5",
              reaction ? "" : "",
            )}
            style={reaction ? { backgroundColor: brandTint } : undefined}
          >
            <Emoji symbol={reaction ?? "🔥"} style={{ fontSize: 14 }} />
            <Text
              weight="semibold"
              className="text-sm"
              style={{
                color: reaction ? colors.brandStrong : colors.mutedForeground,
              }}
            >
              React
            </Text>
          </Pressable>

          <View className="flex-row items-center gap-1.5 rounded-full px-3 py-1.5">
            <Emoji symbol="💬" style={{ fontSize: 14 }} />
            <Text weight="medium" className="text-sm text-muted-foreground">
              {commentCount}
            </Text>
          </View>
          <View className="flex-row items-center gap-1.5 rounded-full px-3 py-1.5">
            <Emoji symbol="📤" style={{ fontSize: 14 }} />
            <Text weight="medium" className="text-sm text-muted-foreground">
              Share
            </Text>
          </View>
          <Pressable
            onPress={() => setSaved((v) => !v)}
            accessibilityLabel="Save"
            className="ml-auto size-8 items-center justify-center rounded-full"
          >
            <Emoji symbol={saved ? "🔖" : "🏷️"} style={{ fontSize: 14 }} />
          </Pressable>
        </View>

        {/* comments */}
        <View className="mt-2 gap-1.5">
          {commentCount > 0 ? (
            <Text className="text-xs text-muted-foreground">
              View all {commentCount} comments
            </Text>
          ) : null}
          {post.topComment ? (
            <Text className="text-sm text-foreground">
              <Text weight="semibold">{post.topComment.name}</Text>{" "}
              {post.topComment.text}
            </Text>
          ) : null}
          {myComment ? (
            <Text className="text-sm text-foreground">
              <Text weight="semibold">You</Text> {myComment}
            </Text>
          ) : null}

          <View className="mt-1 flex-row items-center gap-2">
            <Avatar
              initials={profile.initials}
              color={avatarColor(profile.name)}
              size={28}
              fontSize={11}
            />
            <TextInput
              value={commentText}
              onChangeText={setCommentText}
              onSubmitEditing={postComment}
              returnKeyType="send"
              placeholder="Add a comment..."
              placeholderTextColor={colors.mutedForeground}
              className="h-9 flex-1 rounded-full border border-input bg-background px-3.5 text-sm text-foreground"
              style={{ fontFamily: "Inter_400Regular" }}
            />
            <Pressable onPress={postComment} disabled={!commentText.trim()}>
              <Text
                weight="semibold"
                className="text-sm"
                style={{
                  color: colors.brandStrong,
                  opacity: commentText.trim() ? 1 : 0.4,
                }}
              >
                Post
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Appear>
  );
}

function SuggestedCard() {
  const [followed, setFollowed] = useState<Record<string, boolean>>({});
  return (
    <View className="rounded-3xl bg-card p-4" style={cardShadow}>
      <View className="mb-3 flex-row items-center justify-between">
        <Text weight="semibold" className="text-sm text-foreground">
          Suggested for you
        </Text>
        <Text weight="medium" className="text-xs text-muted-foreground">
          See all
        </Text>
      </View>
      <View className="gap-3">
        {suggested.map((s) => {
          const isFollowing = followed[s.handle];
          return (
            <View key={s.handle} className="flex-row items-center gap-3">
              <Avatar initials={s.initials} color={s.color} size={40} />
              <View className="min-w-0 flex-1">
                <Text
                  weight="semibold"
                  numberOfLines={1}
                  className="text-sm text-foreground"
                >
                  {s.name}
                </Text>
                <Text
                  numberOfLines={1}
                  className="text-xs text-muted-foreground"
                >
                  {s.handle} · {s.mutual} mutual
                </Text>
              </View>
              <PressableScale
                onPress={() =>
                  setFollowed((f) => ({ ...f, [s.handle]: !f[s.handle] }))
                }
                className={cn(
                  "h-8 items-center justify-center rounded-full px-4",
                  isFollowing ? "border border-border bg-card" : "bg-primary",
                )}
              >
                <Text
                  weight="semibold"
                  className="text-xs"
                  style={{
                    color: isFollowing
                      ? colors.foreground
                      : colors.brandForeground,
                  }}
                >
                  {isFollowing ? "Following" : "Follow"}
                </Text>
              </PressableScale>
            </View>
          );
        })}
      </View>
    </View>
  );
}

export function FeedClient() {
  const [posts, setPosts] = useState<FeedPost[]>(feedPosts);
  const idRef = useRef(0);

  function share(text: string) {
    idRef.current += 1;
    setPosts((prev) => [
      {
        id: `me-${idRef.current}`,
        name: profile.name,
        initials: profile.initials,
        color: avatarColor(profile.name),
        handle: "@you",
        time: "now",
        type: "update",
        text,
        likes: 0,
        likedBy: ["you"],
        reactions: [],
        comments: 0,
      },
      ...prev,
    ]);
  }

  return (
    <View className="gap-5">
      <View>
        <Text
          weight="bold"
          className="text-[30px] leading-9 tracking-tight text-foreground"
        >
          Community
        </Text>
        <Text className="mt-1.5 text-base text-muted-foreground">
          See what your friends are hitting and cheer them on.
        </Text>
      </View>

      <View className="rounded-3xl bg-card p-4" style={cardShadow}>
        <StoriesRow />
      </View>

      <Composer onShare={share} />

      <View className="gap-5">
        {posts.map((post, i) => (
          <View key={post.id} className="gap-5">
            <Post post={post} />
            {i === 1 ? <SuggestedCard /> : null}
          </View>
        ))}
      </View>
    </View>
  );
}
