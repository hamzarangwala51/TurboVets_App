# TurboVets Messaging + Internal Tools

This repository contains a Flutter messaging experience and an Angular + Tailwind internal dashboard that is intended to be loaded inside the Flutter app via WebView.

```
/flutter_app/   # Flutter project
/webpage/       # Angular dashboard
```
/ TurboVets_App (Assumed Folder name, replace wherver necessary)

## Prerequisites
- Flutter SDK
- Node.js 18+

## Running the Angular dashboard
1. Install dependencies and start the dev server:
   ```bash
   open folder in cmd  /TurboVets_App
   cd webpage
   npm install
   npm run start
   ```
   The dev server listens on `http://0.0.0.0:4200`.

After the server is successfully setup, leave it in the background running.

## Running the Flutter app
Open the folder inside Andorid Studio App
Setup Emulator or Device to create an APK on, run that device. After successful conncection leave the device in the background and install flutter dependencies. 

1. Install dependencies:
   ```bash
   cd flutter_app  to open the app folder (supports ios/android/web) /TurboVets_App/flutter_app
   flutter pub get
   ```
2. Run the app:
   ```bash
   flutter run
   ```
   - The WebView automatically uses `http://10.0.2.2:4200` on Android emulators and `http://localhost:4200` elsewhere.
   - Enjoy the App.

## Features
- Native Flutter messaging UI with chat bubbles, timestamps, auto-scroll, and simulated agent replies.
- Embedded WebView that loads the locally served Angular dashboard.
- Angular dashboard includes ticket viewer, markdown-like knowledgebase editor with preview, and live log stream.

## Notes
- The Angular project uses Tailwind via `@tailwind` directives in `src/styles.css`.
- No backend persistence is implemented; the goal is to show the integration points.
