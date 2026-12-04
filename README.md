# Mindful – Meditation App

Mindful is a mobile meditation app built with **React Native**, **Expo SDK 58** and **Expo Router**. It is the final project for the mobile app development course.

**Live web demo:** https://alish345.github.io/mindful-meditation-app/

## Features

- Sign up and log in with validation and error messages
- Home screen with logo, personal greeting, stats, quote of the day, recommended and filtered meditations
- Detail screen with About / Instructions tabs, session timer, favorites and sharing
- Favorites list saved on the device
- Daily inspiration quotes from an external REST API
- Settings menu, settings screen with dark mode and preferences
- Notifications: permission request, reminders, test notification
- All data saved locally with AsyncStorage

## Project structure

| Feature | File |
|---------|------|
| Sign up (registration) | [app/signup.js](app/signup.js), [src/auth.js](src/auth.js) |
| Login | [app/login.js](app/login.js), [src/auth.js](src/auth.js) |
| Home screen | [app/home.js](app/home.js) |
| Detail screen | [app/meditation/[id].js](app/meditation/%5Bid%5D.js) |
| Favorites | [app/favorites.js](app/favorites.js) |
| Local storage | [src/storage.js](src/storage.js), [app/settings/storage.js](app/settings/storage.js) |
| External API | [src/api.js](src/api.js), [app/inspiration.js](app/inspiration.js), [src/components/DailyQuote.js](src/components/DailyQuote.js) |
| Settings menu | [app/settings/index.js](app/settings/index.js) |
| Settings screen | [app/settings/preferences.js](app/settings/preferences.js), [src/ThemeContext.js](src/ThemeContext.js) |
| Notifications | [app/notifications.js](app/notifications.js), [src/notifications.js](src/notifications.js) |
| Theme constants | [src/theme.js](src/theme.js) |
| User stories | [mindful_user_stories.md](mindful_user_stories.md) |

## External API

Quotes come from the free [DummyJSON Quotes API](https://dummyjson.com/docs/quotes):

- `GET https://dummyjson.com/quotes/random` – quote of the day
- `GET https://dummyjson.com/quotes?limit=10&skip=0` – list with paging

## Run the app

```bash
npm install
npx expo start
```

Then scan the QR code with Expo Go (Android/iOS) or press `w` to open the web version.

## Notifications

On Android and iOS reminders are scheduled with `expo-notifications`. In the web version the app uses the browser Notification API and also shows an in-app banner, so notifications can be tested in any browser.

## Publishing

`app.json` contains a unique `android.package` / `ios.bundleIdentifier` (`com.alish345.mindful`) and `versionCode` / `buildNumber`, ready for `eas build` and `eas submit`.

## Author

Alisher Shaikenov (GitHub: [alish345](https://github.com/alish345))
