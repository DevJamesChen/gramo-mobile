import { useState } from "react";
import { Switch, TextInput, View } from "react-native";

import { Screen } from "@/components/ui/screen";
import { Appear } from "@/components/ui/appear";
import { Text } from "@/components/ui/text";
import { Emoji } from "@/components/ui/emoji";
import { Button } from "@/components/ui/button";
import { Segmented, type SegmentOption } from "@/components/ui/segmented";
import { colors, brandTint } from "@/theme/colors";
import { cardShadow } from "@/theme/shadows";
import { goals, profile } from "@/lib/tracker-data";

type TabKey = "goals" | "profile" | "notifications" | "billing";
const TAB_OPTIONS: SegmentOption<TabKey>[] = [
  { key: "goals", label: "Goals" },
  { key: "profile", label: "Profile" },
  { key: "notifications", label: "Notifs" },
  { key: "billing", label: "Billing" },
];

const notifications = [
  {
    title: "Daily logging reminder",
    desc: "A nudge at 8pm if you have not logged dinner yet.",
    on: true,
  },
  {
    title: "Streak at risk",
    desc: "Tell me when I am close to losing my streak.",
    on: true,
  },
  {
    title: "Goal reached",
    desc: "Celebrate the moment I hit my protein target.",
    on: true,
  },
  {
    title: "Weekly summary",
    desc: "A Sunday recap of my protein and macro averages.",
    on: false,
  },
];

function Card({
  title,
  description,
  children,
  footer,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <View className="overflow-hidden rounded-3xl bg-card" style={cardShadow}>
      <View className="border-b border-border px-5 py-4">
        <Text weight="semibold" className="text-base text-foreground">
          {title}
        </Text>
        <Text className="mt-1 text-sm text-muted-foreground">
          {description}
        </Text>
      </View>
      <View className="px-5 py-5">{children}</View>
      {footer ? (
        <View className="flex-row justify-end border-t border-border px-5 py-4">
          {footer}
        </View>
      ) : null}
    </View>
  );
}

function Field({
  label,
  defaultValue,
  suffix,
  keyboardType,
}: {
  label: string;
  defaultValue: string;
  suffix?: string;
  keyboardType?: "default" | "numeric" | "email-address";
}) {
  return (
    <View className="flex-1 gap-2">
      <Text weight="medium" className="text-sm text-foreground">
        {label}
      </Text>
      <View className="relative justify-center">
        <TextInput
          defaultValue={defaultValue}
          keyboardType={keyboardType ?? "default"}
          placeholderTextColor={colors.mutedForeground}
          className="h-10 rounded-lg border border-input bg-background px-3 pr-12 text-sm text-foreground"
          style={{ fontFamily: "Inter_400Regular" }}
        />
        {suffix ? (
          <Text className="absolute right-3 text-xs text-muted-foreground">
            {suffix}
          </Text>
        ) : null}
      </View>
    </View>
  );
}

function ToggleRow({
  title,
  desc,
  on,
  last,
}: {
  title: string;
  desc: string;
  on?: boolean;
  last?: boolean;
}) {
  const [value, setValue] = useState(!!on);
  return (
    <View className={cnRow(last)}>
      <View className="flex-1 pr-3">
        <Text weight="medium" className="text-sm text-foreground">
          {title}
        </Text>
        <Text className="text-xs text-muted-foreground">{desc}</Text>
      </View>
      <Switch
        value={value}
        onValueChange={setValue}
        trackColor={{ false: "#d9d9d9", true: colors.foreground }}
        thumbColor="#ffffff"
        ios_backgroundColor="#d9d9d9"
      />
    </View>
  );
}

function cnRow(last?: boolean) {
  return `flex-row items-center justify-between gap-4 px-4 py-3.5${last ? "" : " border-b border-border"}`;
}

function StatBox({ label, value }: { label: string; value: string }) {
  return (
    <View className="flex-1 rounded-lg border border-border bg-muted/40 p-4">
      <Text className="text-xs text-muted-foreground">{label}</Text>
      <Text weight="semibold" className="mt-1 text-lg text-foreground">
        {value}
      </Text>
    </View>
  );
}

export default function Settings() {
  const [tab, setTab] = useState<TabKey>("goals");

  return (
    <Screen contentClassName="gap-6">
      <View>
        <Text
          weight="bold"
          className="text-[30px] leading-9 tracking-tight text-foreground"
        >
          Settings
        </Text>
        <Text className="mt-1.5 text-base text-muted-foreground">
          Manage your goals, profile, and notifications.
        </Text>
      </View>

      <Segmented options={TAB_OPTIONS} value={tab} onChange={setTab} />

      <Appear key={tab}>
        {tab === "goals" ? (
          <Card
            title="Daily targets"
            description="Protein is the number Gramo helps you hit every day."
            footer={<Button label="Save changes" className="h-9 px-4" />}
          >
            <View className="gap-5">
              <View className="flex-row gap-4">
                <Field
                  label="Protein goal"
                  defaultValue={String(goals.protein)}
                  suffix="g"
                  keyboardType="numeric"
                />
                <Field
                  label="Calorie goal"
                  defaultValue={String(goals.calories)}
                  suffix="kcal"
                  keyboardType="numeric"
                />
              </View>
              <View className="flex-row gap-4">
                <Field
                  label="Carb goal"
                  defaultValue={String(goals.carbs)}
                  suffix="g"
                  keyboardType="numeric"
                />
                <Field
                  label="Fat goal"
                  defaultValue={String(goals.fat)}
                  suffix="g"
                  keyboardType="numeric"
                />
              </View>
            </View>
            <View className="mt-4 rounded-lg bg-muted px-3 py-2.5">
              <Text className="text-xs leading-relaxed text-muted-foreground">
                Tip: most people building muscle aim for 1.6 to 2.2g of protein
                per kg of bodyweight. We will help you dial this in.
              </Text>
            </View>
            <View className="mt-6 overflow-hidden rounded-lg border border-border">
              <ToggleRow
                title="Add protein on workout days"
                desc="Bump the goal by 15g on days you log a workout."
                on
              />
              <ToggleRow
                title="Roll over unused calories"
                desc="Carry yesterday's remaining calories into today."
                last
              />
            </View>
          </Card>
        ) : null}

        {tab === "profile" ? (
          <Card
            title="Profile"
            description="Used to personalize your targets and recommendations."
            footer={<Button label="Save changes" className="h-9 px-4" />}
          >
            <View className="flex-row items-center gap-4 pb-6">
              <View
                className="size-16 items-center justify-center rounded-full"
                style={{ backgroundColor: colors.foreground }}
              >
                <Text
                  weight="semibold"
                  className="text-lg"
                  style={{ color: "#fff" }}
                >
                  {profile.initials}
                </Text>
              </View>
              <View>
                <Button
                  label="Upload photo"
                  variant="outline"
                  className="h-9 px-3"
                />
                <Text className="mt-2 text-xs text-muted-foreground">
                  PNG or JPG, up to 2MB.
                </Text>
              </View>
            </View>
            <View className="gap-5">
              <View className="flex-row gap-4">
                <Field label="Full name" defaultValue={profile.name} />
                <Field
                  label="Email"
                  defaultValue={profile.email}
                  keyboardType="email-address"
                />
              </View>
              <View className="flex-row gap-4">
                <Field
                  label="Weight"
                  defaultValue="72"
                  suffix="kg"
                  keyboardType="numeric"
                />
                <Field
                  label="Height"
                  defaultValue="171"
                  suffix="cm"
                  keyboardType="numeric"
                />
              </View>
              <View className="flex-row gap-4">
                <Field
                  label="Age"
                  defaultValue="29"
                  suffix="yrs"
                  keyboardType="numeric"
                />
                <Field
                  label="Activity level"
                  defaultValue="Moderately active"
                />
              </View>
            </View>
          </Card>
        ) : null}

        {tab === "notifications" ? (
          <Card
            title="Notifications"
            description="Choose what Gramo reminds you about."
            footer={<Button label="Save changes" className="h-9 px-4" />}
          >
            <View className="overflow-hidden rounded-lg border border-border">
              {notifications.map((n, i) => (
                <ToggleRow
                  key={n.title}
                  title={n.title}
                  desc={n.desc}
                  on={n.on}
                  last={i === notifications.length - 1}
                />
              ))}
            </View>
          </Card>
        ) : null}

        {tab === "billing" ? (
          <View className="gap-6">
            <Card
              title="Plan"
              description="You are on Gramo Pro, billed annually."
            >
              <View className="gap-5">
                <View className="flex-row items-baseline gap-2">
                  <Text weight="semibold" className="text-3xl text-foreground">
                    $9
                  </Text>
                  <Text className="text-sm text-muted-foreground">/ month</Text>
                </View>
                <View className="flex-row gap-2">
                  <Button
                    label="Change plan"
                    variant="outline"
                    className="h-9 flex-1 px-4"
                  />
                  <Button label="Manage billing" className="h-9 flex-1 px-4" />
                </View>
                <View className="flex-row gap-3">
                  <StatBox label="Member since" value="Jan 2026" />
                  <StatBox label="Foods logged" value="1,284" />
                </View>
                <StatBox label="Current streak" value="12 days" />
              </View>
            </Card>

            <Card
              title="Payment method"
              description="Used for your annual subscription."
              footer={
                <Button
                  label="Update card"
                  variant="outline"
                  className="h-9 px-4"
                />
              }
            >
              <View className="flex-row items-center gap-3">
                <View className="h-9 w-12 items-center justify-center rounded-md border border-border bg-muted">
                  <Text weight="semibold" className="text-xs text-foreground">
                    VISA
                  </Text>
                </View>
                <View className="flex-1">
                  <Text weight="medium" className="text-sm text-foreground">
                    Visa ending in 4242
                  </Text>
                  <Text className="text-xs text-muted-foreground">
                    Expires 08/27
                  </Text>
                </View>
                <View
                  className="flex-row items-center gap-1 rounded-full px-2 py-0.5"
                  style={{ backgroundColor: brandTint }}
                >
                  <Emoji symbol="✅" style={{ fontSize: 10 }} />
                  <Text
                    weight="medium"
                    className="text-[11px] text-brand-strong"
                  >
                    Active
                  </Text>
                </View>
              </View>
            </Card>
          </View>
        ) : null}
      </Appear>
    </Screen>
  );
}
