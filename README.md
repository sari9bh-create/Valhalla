# Valhalla — Social Games MVP

Arabic-first responsive web/PWA starter based on the visual patterns in the 61 supplied WePlay reference screenshots. It uses original Valhalla branding and UI assets.

## Run without installing packages

Requires Node.js 18+:

```bash
npm run dev
```

Open `http://localhost:4173`.

## Build the web app

```bash
npm run build
```

Deploy the `dist/` folder to any HTTPS static host. It includes a PWA manifest and service worker.

## Android wrapper (requires internet, Android Studio and Android SDK)

Install the optional Capacitor packages, then:

```bash
npm install
npx cap add android
npm run build
npx cap sync android
npx cap open android
```

Build a signed APK/AAB from Android Studio. This project includes the Capacitor configuration, but the Android native project and APK have not yet been generated in this environment.

## MVP features

- Responsive Arabic RTL interface with five navigation areas
- Home dashboard, games catalog, rooms, messages, profile and wallet
- Create/join room flows, room seats and microphone UI toggle
- Mini quiz and dice interaction
- Demo wallet and gift purchases
- Searchable chats and local message flow
- Local persistence in browser storage
- PWA install metadata and service worker

## Not yet production-connected

This is a working client-side MVP, not a live multiplayer service. Accounts, server-synced wallets, live voice/WebRTC, real-time cross-device chat, authoritative multiplayer sessions, moderation, payments, and admin backend still need hosted services, credentials, and server-side implementation. Current demo users, rooms, messages and balances are local to the browser/device.

## Build an Android APK using only your phone

This project includes a GitHub Actions workflow at `.github/workflows/android-apk.yml`.
You can use it to build a **debug APK** in GitHub's cloud without installing Android Studio or the Android SDK on your phone.

1. Sign in to GitHub in your phone browser and create a new repository (for example, `Valhalla`).
2. Upload the contents of this ZIP to the repository. Make sure the `.github/workflows/android-apk.yml` file is included and the repository root contains `package.json`.
3. Open the repository's **Actions** tab and select **Build Valhalla Android APK**.
4. Tap **Run workflow** (if it has not started automatically after pushing to `main`).
5. Wait for the workflow to finish successfully, open that run, and download the **Valhalla-debug-apk** artifact.
6. Extract the downloaded artifact ZIP on your phone, then tap `app-debug.apk` to install it. Android may ask you to allow installs from that browser or file manager.

This workflow produces a test/debug APK, not a Play Store release. The current app is still an early prototype with local demo behavior; real accounts, cloud synchronization, live voice rooms, multiplayer services, payments, and production security are not implemented yet.
