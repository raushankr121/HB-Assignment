# HBPLUS Authentication Application

A modern, cross-platform enterprise authentication application built with **React Native**, **Expo SDK 58**, **Expo Router**, **TypeScript**, and **Firebase Authentication**.

---

## 📌 Project Overview

The **HBPLUS Authentication Application** is an enterprise identity gateway engineered exclusively for authorized **@zohomail.in** corporate accounts. It provides a single codebase targeting **Web**, **Android**, and **iOS** with native performance, responsive UI layouts, and strict domain-level access enforcement.

> **Project Phase: Phase 3 — Firebase Google Authentication**  
> Complete live authentication with Google OAuth 2.0 and Firebase:
> - **Firebase Integration**: Web popup sign-in (`signInWithPopup`) and Native Google OAuth (`expo-auth-session` + `signInWithCredential`).
> - **Strict Domain Enforcement**: Validates that only `@zohomail.in` verified accounts can access the application. Non-company domains (e.g. `@gmail.com`, `@yahoo.com`) are immediately terminated with:  
>   `"Access restricted. Please login using your official @zohomail.in account."`
> - **Route Protection**: Expo Router `NavigationGuard` and screen-level route checks ensure unauthenticated users cannot access `/dashboard`.
> - **Platform Persistence**: Persistent authentication state via `browserLocalPersistence` (Web) and `AsyncStorage` (iOS & Android).

---

## 🛠️ Technology Stack

- **Framework**: [React Native](https://reactnative.dev/) (v0.88.1)
- **Tooling & Platform**: [Expo SDK 58](https://expo.dev/)
- **Navigation**: [Expo Router](https://docs.expo.dev/router/introduction/) (File-based routing)
- **Language**: [TypeScript](https://www.typescriptlang.org/) (Strict mode enabled)
- **Authentication**: [Firebase JS SDK](https://firebase.google.com/docs/auth) (v13.4) & Google OAuth 2.0
- **Native OAuth Engine**: `expo-auth-session`, `expo-crypto`, `expo-web-browser`
- **Native Storage**: `@react-native-async-storage/async-storage`
- **Web Support**: `react-native-web` & `react-dom`

---

## 📂 Project Architecture

```text
HBPLUS/
├── app/                        # Expo Router screen routes
│   ├── _layout.tsx             # Root layout, Stack navigator, NavigationGuard, and AuthProvider
│   ├── index.tsx               # Brand landing screen with status indicators
│   ├── login.tsx               # Corporate login screen with live Google SSO button
│   └── dashboard.tsx           # Protected user dashboard with sidebar & profile card
├── src/                        # Modular application source code
│   ├── components/             # Reusable UI components
│   │   ├── BrandLogo.tsx       # HB+ vector badge and typography
│   │   ├── Button.tsx          # Cross-platform styled touchable button
│   │   ├── Card.tsx            # Shadowed card container
│   │   ├── DashboardHeader.tsx # Top bar with mobile hamburger and live user profile
│   │   ├── GoogleLoginButton.tsx # Official Google SSO button with brand icon & loader
│   │   ├── ResponsiveContainer.tsx # Mobile, tablet, desktop container
│   │   ├── Sidebar.tsx         # Desktop sidebar and mobile navigation drawer
│   │   ├── UserProfileCard.tsx # Live user profile, status, and account specs
│   │   └── index.ts            # Central component barrel export
│   ├── config/                 # Configurations, theme tokens, and Firebase setup
│   │   ├── firebase.ts         # Singleton Firebase app, auth instance & OAuth setup
│   │   ├── theme.ts            # Color palette, spacing, and typography
│   │   ├── mockData.ts         # Navigation items and fallback data structures
│   │   └── index.ts            # App constants
│   ├── context/                # Application state management (AuthContext)
│   ├── services/               # API and service layer (authService.ts)
│   ├── types/                  # Shared TypeScript models and interfaces
│   └── utils/                  # Utility helpers and domain validation logic
│       ├── validation.ts       # isAuthorizedEmail() exact @zohomail.in validator
│       ├── platform.ts         # Platform detection utilities
│       └── index.ts            # Central utils export
├── assets/                     # Icons, favicons, splash screens, google-icon.png
├── firestore.rules             # Backend Firestore security rules enforcing @zohomail.in
├── .env                        # Active environment variables
├── .env.example                # Template for environment configuration
├── app.json                    # Expo project configuration
├── package.json                # Project dependencies and npm scripts
├── tsconfig.json               # TypeScript configuration with path aliases
└── README.md                   # Documentation
```

---

## ⚙️ Environment Configuration

Copy `.env.example` to `.env` and provide your credentials:

```bash
# Firebase Web Client Configuration (from Firebase Console > Project Settings)
EXPO_PUBLIC_FIREBASE_API_KEY=your_api_key_here
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
EXPO_PUBLIC_FIREBASE_APP_ID=your_app_id
EXPO_PUBLIC_FIREBASE_MEASUREMENT_ID=your_measurement_id

# Google OAuth 2.0 Client IDs (from Google Cloud Console > APIs & Services > Credentials)
EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID=your_web_client_id.apps.googleusercontent.com
EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID=your_ios_client_id.apps.googleusercontent.com
EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID=your_android_client_id.apps.googleusercontent.com

# Local Development Only: Firebase Auth Emulator (never enable in production)
EXPO_PUBLIC_USE_AUTH_EMULATOR=false
```

---

## 🚀 How to Run the Application

### Run on Web (Browser)
```bash
npm run web
```
*(Or `npx expo start --web`)*  
Starts the local development server at `http://localhost:8081`.

### Run on Android
```bash
npx expo start --android
```

### Run on iOS (macOS required)
```bash
npx expo start --ios
```

---

## 🧪 Testing Scenarios & Verification

### Scenario 1: Unauthenticated Access Protection
1. Open your browser directly to `http://localhost:8081/dashboard`.
2. Notice that the `NavigationGuard` instantly redirects unauthenticated traffic to `/login`.

### Scenario 2: Authorized Account (`*@zohomail.in`)
1. Navigate to `/login` and click **"Sign in with Google"**.
2. Complete Google authentication with an authorized account (e.g., `employee@zohomail.in`).
3. Google signs in, verifies domain, and forwards to `/dashboard`.
4. The dashboard displays the user's live Google profile photo, display name, and email address.

### Scenario 3: Unauthorized Domain Rejection (`@gmail.com`, `@yahoo.com`)
1. Click **"Sign in with Google"** and choose a personal Google account (e.g., `user@gmail.com`).
2. `AuthService` detects that the domain does not strictly match `@zohomail.in`.
3. Firebase session is **immediately terminated** via `signOut()`.
4. The user remains on `/login` and sees the error banner:  
   **"Access restricted. Please login using your official @zohomail.in account."**

### Scenario 4: User Cancels Google Popup
1. Click **"Sign in with Google"** and close the popup window before finishing.
2. The UI catches `auth/popup-closed-by-user` and displays: **"Sign-in was cancelled."** without crashing.

### Scenario 5: Session Persistence Across Page Refresh
1. While logged in on `/dashboard`, press `F5` / Refresh in your browser.
2. The initial loading state displays *"Verifying HBPLUS session..."* while Firebase restores credentials from storage.
3. Once verified, the dashboard stays loaded without requiring re-login.

### Scenario 6: Sign Out
1. In `/dashboard`, click **"Sign Out"** (in header, sidebar, or profile card).
2. Firebase session is cleared and the user is redirected to `/login`.
3. Attempting to navigate back to `/dashboard` immediately redirects to `/login`.

---

## 🧪 Local Development with Firebase Auth Emulator

If you do not own an `@zohomail.in` Google Workspace account, you can test both authorized and unauthorized flows locally using the **Firebase Authentication Emulator**:

1. **Install Firebase CLI** (if not already installed):
   ```bash
   npm install -g firebase-tools
   ```
2. **Start the Auth Emulator** (in a separate terminal):
   ```bash
   firebase emulators:start --only auth --project hb-plus-auth-b8fad
   ```
   The emulator will start on `localhost:9099`.
3. **Enable Emulator Mode in `.env`**:
   ```env
   EXPO_PUBLIC_USE_AUTH_EMULATOR=true
   ```
4. **Restart Expo** (`npm run web`) and open `/login`.
   A **DEVELOPMENT TESTING** panel will appear (only in `__DEV__` mode when `EXPO_PUBLIC_USE_AUTH_EMULATOR=true`) with two buttons:
   - **Test Authorized: `employee@zohomail.in`** — creates a genuine Firebase Emulator session, passes `isAuthorizedEmail()`, and navigates to `/dashboard`.
   - **Test Unauthorized: `employee@gmail.com`** — creates a genuine Firebase Emulator session, fails `isAuthorizedEmail()`, immediately signs out, and displays `"Access restricted. Please login using your official @zohomail.in account."`.

---

## 🛡️ Security Model & Backend Rules

- **Client-Side Authorization**: Validates email format, domain `@zohomail.in`, and Google verification status (`emailVerified: true`).
- **Backend Firestore Enforcement**: Client-side route protection alone does not secure data. In [firestore.rules](file:///e:/HB+/firestore.rules), all read and write requests require a verified token ending in `@zohomail.in`:
  ```javascript
  function isAuthorizedStaff() {
    return request.auth != null
      && request.auth.token.email_verified == true
      && request.auth.token.email.matches('^[a-zA-Z0-9._%+-]+@hbplus[.]fit$');
  }
  ```
- **Zero Frontend Admin Credentials**: No Firebase Admin SDK or service accounts are exposed on the client.
- **Client Role Non-Escalation**: All client roles default to `User` unless set via Firebase Custom Claims on the backend.
