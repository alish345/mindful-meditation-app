# Mindful – User Stories

Mindful is a meditation app built with React Native and Expo. It helps users find short guided meditations, save favorites, get daily inspiration and set reminders to meditate.

Each story follows the format **As a … I want … so that …** and has acceptance criteria that can be checked in the app.

| # | User story | Screen | Priority |
|---|------------|--------|----------|
| 1 | Account registration and login | Sign Up, Login | High |
| 2 | Home screen | Home | High |
| 3 | Detail screen | Meditation details | High |
| 4 | Favorites and profile | Favorites | Medium |
| 5 | Persistent data | Local storage | High |
| 6 | External API integration | Daily Inspiration | Medium |
| 7 | Settings menu | Settings | Medium |
| 8 | Settings screen | Account & preferences | Medium |
| 9 | Notifications | Notifications | Medium |

---

## 1. Login / Registration

**As a** new user, **I want** to create an account with a username, email and password and then log in, **so that** my progress and favorites belong to me.

**Acceptance criteria**
- The Sign Up screen has three fields: username, email and password, a **Sign Up** button and a link to the Login screen.
- Username must be at least 3 characters, the email must be valid and the password at least 6 characters.
- An error message is shown if a field is empty, the email is invalid or the email/username is already registered.
- The Login screen has two fields: email and password, a **Log In** button and a link to the Sign Up screen.
- Wrong email or password shows the error "Invalid email or password. Please try again."
- After a successful sign up or login the user goes to the Home screen and stays logged in after the app restarts.

## 2. Home Screen

**As a** logged-in user, **I want** a home screen with a personal greeting and a list of meditations, **so that** I can quickly choose what to practice.

**Acceptance criteria**
- The header shows the app logo and name, a Favorites icon and a Settings menu icon.
- A personalised welcome message shows the username ("Good morning, alisher").
- Stats show the number of completed sessions, minutes meditated and favorites.
- A "Recommended for you" horizontal list and an "All meditations" vertical list are shown.
- Category chips (All, Calm, Sleep, Focus, Energy) filter the list.
- Each meditation card has a navigation arrow icon that opens the Detail screen.

## 3. Detail Screen

**As a** user, **I want** to see details about a meditation, **so that** I know what it is and how to do it before I start.

**Acceptance criteria**
- The screen shows the title, duration, category, level and rating.
- Two tabs are available: **About** and **Instructions** (numbered steps).
- A timer with **Start session / Pause** buttons runs the meditation; a finished session is saved.
- A heart button adds or removes the meditation from favorites.
- A **Share** button opens the device share options.
- A back button returns to the previous screen.

## 4. Favorites / Profile

**As a** user, **I want** to keep a list of my favorite meditations and see my profile, **so that** I can come back to the sessions I like.

**Acceptance criteria**
- The Favorites screen lists every meditation marked with a heart.
- A loading indicator is shown while favorites load.
- If there are no favorites, the text "No favorites found" is displayed.
- The favorites list refreshes every time the screen comes into focus.
- The profile card in Settings shows the username and email.

## 5. Persistent Data

**As a** user, **I want** my data to be saved on my device, **so that** nothing is lost when I close the app.

**Acceptance criteria**
- Accounts, the logged-in user, favorites, completed sessions, settings, theme and reminders are saved with AsyncStorage.
- Data is loaded again when the app starts or a screen is focused.
- Logging out removes only the logged-in user, not the other saved data.
- A "Stored data" screen shows the saved keys and values (passwords are hidden).

## 6. External API Integration

**As a** user, **I want** to read motivational quotes, **so that** I feel inspired to keep practicing.

**Acceptance criteria**
- The app calls the DummyJSON Quotes API (`https://dummyjson.com/quotes`) with `fetch`, `async` and `await`.
- The Home screen shows a "Quote of the day" with a refresh button.
- The Daily Inspiration screen shows a list of quotes with author names and a **Load more** button.
- A loading indicator is shown while data loads.
- If the request fails, an error message and a **Try again** button are shown, and the error is logged to the console.

## 7. Settings Menu

**As a** user, **I want** a settings menu, **so that** I can reach all app options from one place.

**Acceptance criteria**
- A settings (gear) icon in the Home header opens the menu.
- The menu shows the profile card and these items: Account & preferences, Notifications & reminders, Favorites, Daily inspiration, Stored data, About Mindful.
- Each item is clickable and opens its screen.
- A **Log out** button clears the session and returns to the Login screen.

## 8. Settings Screen

**As a** user, **I want** to change my profile and app preferences, **so that** the app fits my needs.

**Acceptance criteria**
- The user can edit the username and save it; the email is shown read-only.
- A **Dark mode** switch changes the app theme immediately and the choice is remembered.
- Switches turn notifications and the bell sound on or off.
- The default session length can be chosen (5, 10, 15 or 20 minutes).
- All changes are saved locally.

## 9. Notifications

**As a** user, **I want** reminders to meditate, **so that** I build a daily habit.

**Acceptance criteria**
- A switch enables or disables all notifications for the app.
- The app asks for notification permission and shows the permission status.
- The user can write a reminder message, pick when to be reminded (1 min, 15 min, 1 hour, tomorrow) and add the reminder.
- Scheduled reminders are listed with their date and time and can be deleted.
- A **Send test notification** button shows a notification after 3 seconds.
- Reminders are saved, so they are still listed after the app restarts.
