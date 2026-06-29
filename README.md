<div align="center">

# Gramo Mobile

### AI protein and nutrition coach, for iOS and Android

Describe a meal, snap a photo, or search the database, and your AI coach logs the calories and keeps you on track. The React Native build of [Gramo](https://github.com), matched to the web design system.

![Expo](https://img.shields.io/badge/Expo-SDK%2056-000020?logo=expo&logoColor=white)
![React Native](https://img.shields.io/badge/React%20Native-0.85-149ECA?logo=react&logoColor=white)
![NativeWind](https://img.shields.io/badge/NativeWind-4-38BDF8?logo=tailwindcss&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)

</div>

<p align="center">
  <img src="docs/screenshots/home.png" alt="Gramo Mobile home screen" width="300" />
</p>

<table>
  <tr>
    <td width="25%" valign="top"><img src="docs/screenshots/sign-in.png" alt="Sign in" /></td>
    <td width="25%" valign="top"><img src="docs/screenshots/trends.png" alt="Trends" /></td>
    <td width="25%" valign="top"><img src="docs/screenshots/feed.png" alt="Community feed" /></td>
    <td width="25%" valign="top"><img src="docs/screenshots/settings.png" alt="Settings" /></td>
  </tr>
  <tr>
    <td align="center"><sub><b>Sign in</b></sub></td>
    <td align="center"><sub><b>Trends</b></sub></td>
    <td align="center"><sub><b>Community</b></sub></td>
    <td align="center"><sub><b>Settings</b></sub></td>
  </tr>
</table>

## Overview

Gramo Mobile is a complete product surface built with Expo Router: a daily tracker, a trends dashboard, a community feed, settings, and authentication. It is light themed, uses a single lime accent, Inter for type, Lucide line icons for navigation, and emoji as expressive icons. The whole experience runs on realistic mock data, so the flow is clickable end to end. There is no Lorem Ipsum anywhere.

Navigation is a bottom tab bar with four tabs (Home, Trends, Feed, Settings). Auth lives outside the tab navigator.

## Screens

- **Auth.** Sign in and sign up with a brand panel above the form, Google and Apple buttons (mocked), inline validation, and plan aware deep linking (`gramo://sign-up?plan=pro`).
- **Home, the daily tracker.** An animated protein ring as the headline metric, calorie and macro bars that update live, a meal grouped diary with add and remove, and three ways to log food.
- **Trends.** A protein intake bar chart over 7, 14, and 30 days with a goal line from your muscle gain plan, per day hit or miss coloring, tap a bar for that day's detail, and summary stats (days on goal, average, best day, streak).
- **Community feed.** Story rings with live dots, achievement and milestone and meal posts, a multi emoji reaction bar, double tap to react, inline comments, a post composer, and suggested users to follow.
- **Settings.** Tabbed Goals, Profile, Notifications, and Billing.

## AI features

All three logging paths and the coach share the same state, so the ring, macros, and diary react the moment you log. Every AI feature is simulated against the local food database.

- **Gramo Coach.** Reads your live protein gap and suggests the best high protein combos to close it, each tappable to log instantly. The suggestions adapt as the gap shrinks.
- **Describe your meal.** Type what you ate in plain language and Gramo extracts the foods.
- **Gramo Vision.** Snap or upload a meal photo (via the camera or library), and the AI recognizes the dish and estimates calories and protein.

## Microinteractions

Animated protein ring and macro counters, bar growth on the trends chart, sliding segmented controls, mount transitions, diary entry and exit, and a double tap reaction burst. All motion respects the system reduce motion setting.

## Tech stack

- [Expo SDK 56](https://expo.dev) with Expo Router and the New Architecture
- React Native 0.85, React 19, TypeScript 5
- [NativeWind 4](https://www.nativewind.dev) (Tailwind for React Native)
- [react-native-reanimated 4](https://docs.swmansion.com/react-native-reanimated/) for animation
- react-native-svg for the ring and brand marks, expo-image-picker for Gramo Vision
- [Lucide](https://lucide.dev) (`lucide-react-native`) for navigation and chrome icons
- [Inter](https://rsms.me/inter/) via `@expo-google-fonts/inter`

## Getting started

```bash
npm install
npx expo start          # then press i (iOS), a (Android), or w (web)
```

Other scripts:

```bash
npx expo start --web --port 4323   # run in the browser
npx tsc --noEmit                   # type check
npx expo lint                      # eslint
npx expo export --platform ios     # production bundle
```

## Project structure

```
src/
  app/
    _layout.tsx              # fonts, providers, root stack
    index.tsx                # redirect to sign-in
    (auth)/                  # sign-in, sign-up (outside the tabs)
    (tabs)/                  # home, trends, feed, settings + tab bar
    (tabs)/_layout.tsx       # custom floating tab bar (Lucide icons + labels)
  components/
    ui/                      # Text, Emoji, Button, Segmented, Appear, Screen, Card shadow, PressableScale
    tracker/                 # ring, macro bars, AI coach, photo scan, add food, diary
    trends/                  # protein chart, consistency dot grid
    feed/                    # social feed
    auth/                    # auth scaffold, forms, brand icons
  lib/
    tracker-data.ts          # foods, goals, AI parsing and recognition
    tracker-store.tsx        # shared today's-log state
    feed-data.ts             # stories, posts, suggestions
    progress-data.ts         # plan and daily history
  theme/                     # colors + card/float shadows
tailwind.config.js           # the design tokens as Tailwind colors
```

## Notes

- All data is mock and nothing calls a backend. Auth always routes into the app.
- The AI features are simulated. The UI and data flow are built so a real model drops in cleanly.
- react-native-web stalls its animation loop when idle, so reanimated driven entrances and counters settle to their final state on web (guarded by `Platform.OS`). Native keeps the full motion.

## License

[MIT](LICENSE)
