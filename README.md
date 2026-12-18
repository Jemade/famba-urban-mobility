# Famba passenger app (Devhunt concept)

React Native app built with Expo for passengers on Famba Urban Mobility's Madokero ↔ Harare CBD buses.
Not an official Famba app. Prices, stops, times and collection points in `src/data.ts` are demo data.

## Screens
Sign in (Google or guest) · Home (next bus countdown, balance) · Routes & fares · Route details (map, stops, departures, reminder)
· My tap card (balance, activity, link a card, report lost) · Buy a tap card (type, starting balance, collection point)
· Top up (amount, EcoCash / OneMoney / InnBucks / Visa) · Review payment · Done (collection code, receipt, share) · Account.

## Run it on your phone in 2 minutes (no build needed)
1. Install **Expo Go** from the Play Store / App Store.
2. On your laptop (Node 20+): `npm install` then `npx expo start`.
3. Scan the QR code with Expo Go (Android) or the Camera app (iPhone). Use "Continue as guest".

## Build an installable Android APK
1. Create a free account at https://expo.dev.
2. `npm install -g eas-cli` then `eas login`.
3. `eas build -p android --profile preview`
4. When it finishes (about 10–15 min), open the link on your phone and install the APK
   (allow "Install unknown apps" for your browser if Android asks).

## Instant updates (no reinstall)
The app uses EAS Update. Every push to `main` runs `.github/workflows/eas-update.yml`, which publishes the new
JavaScript, styling and images to the `preview` channel. Installed APKs check for an update every time the app is
opened or brought back to the screen, download it and restart into it.

- Needs a repo secret named `EXPO_TOKEN` (GitHub → Settings → Secrets and variables → Actions).
- Publish by hand: `eas update --channel preview --environment preview --message "what changed"`.
- Changes to native parts (new native libraries, app icon, splash, package name, permissions, `version` in app.json)
  still need a new APK: `eas build -p android --profile preview`.

## Turn on Google sign-in
1. https://console.cloud.google.com → create a project → APIs & Services → OAuth consent screen (External, add your email as a test user).
2. Credentials → Create OAuth client ID:
   - **Android**: package `com.devhunt.famba`, SHA-1 from `eas credentials -p android` (Keystore → SHA1 fingerprint).
   - **Web application**: for the web version and Expo Go testing.
   - **iOS** (optional): bundle ID `com.devhunt.famba`.
3. Copy `.env.example` to `.env` and paste the client IDs. For EAS builds, add them as EAS environment
   variables (`eas env:create`) with the same names, then rebuild.

Until the IDs are set, the Google button explains that sign-in isn't configured and guests can still use everything.

## Next steps for a real launch
- Replace the simulated payment in `src/screens/Review.tsx` with Famba's payment provider (e.g. Paynow for EcoCash/OneMoney).
- Connect card balance, linking and top-ups to Famba's tap-card system API.
- Load routes, departures and service updates from a small dispatch dashboard instead of `src/data.ts`.
