# Financial Sanctuary — Mobile App

React Native / Expo app. Same Firebase backend as the web app.

## Setup

```bash
cd mobile
npm install
npx expo start
```

Scan the QR code with **Expo Go** on your phone (iOS or Android).

## Notes
- Auth uses email/password (Firebase Auth). Sign up with any email on first launch.
- All transactions sync with the same Firestore database as the web app.
- No extra `.env` needed — Firebase config is baked in from `firebase-applet-config.json`.
