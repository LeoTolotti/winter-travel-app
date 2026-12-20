# ❄️ Winter Travel

A mobile app to discover and book winter holiday trips, built with **React Native**, **Expo** and **TypeScript**. It started as a weekend UI study and has since been brought up to date: Expo SDK 58, a theme with design tokens, virtualized lists, saved favorites and a booking flow.

[![CI](https://github.com/LeoTolotti/winter-travel-app/actions/workflows/ci.yml/badge.svg)](https://github.com/LeoTolotti/winter-travel-app/actions/workflows/ci.yml)
![React Native](https://img.shields.io/badge/React_Native_0.88-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo_SDK_58-000020?style=flat-square&logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat-square&logo=typescript&logoColor=white)
![Reanimated](https://img.shields.io/badge/Reanimated_4-6E44FF?style=flat-square)

## 📱 Preview

<p align="center">
  <img src="docs/demo.gif" width="280" alt="Walkthrough: welcome, browsing destinations, booking for two travelers, searching and favorites" />
</p>

<p align="center">
  <img src="docs/screenshots/01-welcome.jpg" width="160" alt="Welcome screen" />
  <img src="docs/screenshots/02-home.jpg" width="160" alt="Home with destination cards and category chips" />
  <img src="docs/screenshots/03-details.jpg" width="160" alt="Destination details with travelers and total price" />
  <img src="docs/screenshots/04-search.jpg" width="160" alt="Search results for Switzerland" />
  <img src="docs/screenshots/05-favorites.jpg" width="160" alt="Favorites screen" />
</p>

## ✨ Features

- 🗺️ 20 winter destinations with photos, descriptions, ratings and prices
- 🏷️ Category chips built from the data (Skiing, Romantic, Luxury, Family and more)
- 🎫 Booking flow: pick the number of travelers, see the total, confirm the booking
- 🔍 Search by place, country or category, with an empty state
- ❤️ Favorites saved on the device and listed in their own screen
- 📅 Calendar to pick travel dates
- 🧭 Tabs with Expo Router: Home, Calendar, Search, Profile

## 🛠 Tech stack

| Area      | Libraries                                                                                 |
| --------- | ----------------------------------------------------------------------------------------- |
| Framework | React Native 0.88, React 19, Expo SDK 58, Expo Router (typed routes)                      |
| Language  | TypeScript 6                                                                              |
| UI        | Theme tokens, expo-image with blurhash placeholders, React Native Calendars, Merriweather |
| State     | React context for favorites, AsyncStorage for persistence                                 |
| Animation | React Native Reanimated 4, Animated API                                                   |
| Tests     | Jest 30, React Native Testing Library 14                                                  |
| CI        | GitHub Actions: lint, format, typecheck and tests on every push                           |

## 🧱 Project structure

```
src/
├─ app/             # Screens (Expo Router)
│  ├─ (tabs)/       # Home, Calendar, Search, Profile
│  ├─ favorites.tsx # Pushed from the Profile
│  ├─ welcome.tsx
│  └─ _layout.tsx   # Fonts, splash and the favorites provider
├─ components/      # Cards, lists, grid, modal, rating, counter
├─ hooks/           # useFavorites: provider, persistence and toggle
├─ theme/           # Colors, typography, spacing and radius tokens
├─ database/        # Static destination data and UI texts
├─ types/           # Shared types (Destination)
├─ utils/           # Search, filters, prices, booking summary, routes
└─ __tests__/       # Unit and component tests
```

## 🚀 Getting started

```bash
git clone https://github.com/LeoTolotti/winter-travel-app.git
cd winter-travel-app
npm install
npx expo start
```

The app uses native modules (Google Mobile Ads), so it runs in a development build, not in Expo Go:

```bash
npx expo run:ios      # or: npx expo run:android
```

```bash
npm test              # unit and component tests
npm run lint          # ESLint (Expo config)
npm run format:check  # Prettier
npm run typecheck
```

## 🧠 Technical decisions

- **Design tokens in `src/theme`**: screens use names like `colors.primary` and `spacing.lg`, never raw values, so a visual change happens in one file.
- **Virtualized lists**: the Home carousel is a horizontal `FlatList` with snapping and `getItemLayout`; Search and Favorites share a two-column grid. Cards are memoized and the favorite toggle keeps a stable identity, so a tap re-renders one card.
- **Blurhash placeholders**: each destination stores a 28-character blurhash, so the card shows a blurred preview while the photo loads, with no extra request. A test fails if a destination is missing one.
- **One favorites state**: a provider at the root owns the favorites, loads them from AsyncStorage and saves after each change, so the Home hearts and the Favorites screen always agree.
- **Typed static data** with pure helpers for search, filters, prices and the booking summary, which keeps the screens thin and the logic unit-tested.
- **Accessibility labels** on interactive elements, which also make the component tests read like user actions.

## ⚠️ Known limitations

- **No backend**: destinations and prices are mock data, and a confirmed booking is not stored anywhere.
- **The calendar is not connected to bookings**; Travel History and Settings show a "coming soon" notice.
- **Ads**: there is an interstitial example (`ModalAd`) with Google's test IDs in development, but no screen shows it.
- **Android** has not been checked on a device since the SDK 58 upgrade.

## 🔮 Roadmap

- Travel History with the confirmed bookings
- Connect the calendar to the booking flow
- A small API for destinations and bookings

## 📷 Photo credits

Destination photos come from [Pexels](https://www.pexels.com) and [Unsplash](https://unsplash.com) under their free licenses, each checked against the place it shows. Unsplash photos by:

| Destination | Photographer                                                 |
| ----------- | ------------------------------------------------------------ |
| Zermatt     | [Franck Ridel](https://unsplash.com/photos/VXZy1mljRfk)      |
| Niseko      | [Catriona Palo](https://unsplash.com/photos/z3vZramK67A)     |
| Aspen       | [Chase Baker](https://unsplash.com/photos/7k2C3Ad7bFU)       |
| Bariloche   | [Delfina Iacub](https://unsplash.com/photos/zsgJdHDP4IE)     |
| Queenstown  | [Stephen Gong](https://unsplash.com/photos/mgook43bEVw)      |
| Whistler    | [Axel García](https://unsplash.com/photos/80XO2RGg3-o)       |
| Sapporo     | [@20chenglm4](https://unsplash.com/photos/YGYfZyGnrJ8)       |
| Gstaad      | [Ronnie Schmutz](https://unsplash.com/photos/a89K4YbINP8)    |
| Ruka        | [Henniina Salomäki](https://unsplash.com/photos/HceE_AJ7GoE) |

## 📄 License

MIT. See [LICENSE](LICENSE).

---

Built by [Leonardo Tolotti](https://www.linkedin.com/in/leonardotolotti).
