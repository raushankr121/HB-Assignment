# HBPLUS — Enterprise Cross-Platform Authentication Application

[![Deployment Status](https://img.shields.io/badge/Deployment-Live%20on%20Netlify-success?style=flat&logo=netlify)](https://hbplus-fit-app.netlify.app/)
[![Expo SDK](https://img.shields.io/badge/Expo-SDK%2058-000020?style=flat&logo=expo)](https://expo.dev/)
[![React Native](https://img.shields.io/badge/React%20Native-0.88.1-61DAFB?style=flat&logo=react)](https://reactnative.dev/)
[![Firebase](https://img.shields.io/badge/Firebase%20Auth-13.4.0-FFCA28?style=flat&logo=firebase)](https://firebase.google.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict%20Mode-3178C6?style=flat&logo=typescript)](https://www.typescriptlang.org/)

An enterprise cross-platform single sign-on (SSO) authentication gateway engineered for **HBPLUS Fitness & Health Corp.** Built with **React Native**, **React Native Web**, **Expo**, **Firebase Authentication**, and **Google OAuth 2.0**.

The application natively supports **Web** and **Android**, with **iOS** compatibility architected across all shared components, navigators, and authentication services.

🌐 **Live Web Application**: [https://hbplus-fit-app.netlify.app/](https://hbplus-fit-app.netlify.app/)

---

## Table of Contents

- [1. Project Overview](#1-project-overview)
- [2. Assignment Requirements & Implemented Features](#2-assignment-requirements--implemented-features)
- [3. Technology Stack](#3-technology-stack)
- [4. Project Structure](#4-project-structure)
- [5. Complete Authentication Flow](#5-complete-authentication-flow)
- [6. Domain Restriction & Security Enforcement](#6-domain-restriction--security-enforcement)
- [7. Environment Setup & Local Installation](#7-environment-setup--local-installation)
- [8. Production Deployment (Netlify)](#8-production-deployment-netlify)
- [9. Testing and Verification](#9-testing-and-verification)
- [10. Security Architecture & Best Practices](#10-security-architecture--best-practices)

---

## 1. Project Overview

The **HBPLUS Authentication Application** is an enterprise identity gateway designed to secure internal corporate systems, fitness portals, and administrative tools. It enforces zero-trust identity verification by combining **Google OAuth 2.0** with **Firebase Authentication**, guaranteeing that only authorized corporate accounts can access protected application screens.

Key capabilities:
- **Cross-Platform Single Codebase**: Runs seamlessly in web browsers (via React Native Web) and natively on mobile devices (Android APK / iOS).
- **Google OAuth 2.0 Integration**: Browser popup authentication for Web (`signInWithPopup`) and RFC 8252 Authorization Code Grant with PKCE (`expo-auth-session`) for native mobile.
- **Strict Corporate Domain Enforcement**: Validates that authenticated Google accounts belong exclusively to the authorized company domain (`@hbplus.fit`).
- **Protected Routing & State Restoration**: Route guards prevent unauthenticated or unauthorized users from reaching the dashboard, with persistent session hydration across page reloads and app restarts.

---

## 2. Assignment Requirements & Implemented Features

The project fulfills all specified assignment requirements:

| # | Requirement | Implemented Feature Description | Status |
| :-: | :--- | :--- | :-: |
| **1** | **Google Sign-In with OAuth** | Full Google OAuth 2.0 integration via Firebase Auth on Web and `expo-auth-session` on Android. | **Implemented** |
| **2** | **Corporate Domain Restriction** | Strict domain validation accepting only official `@hbplus.fit` corporate email accounts. | **Implemented** |
| **3** | **Exact Restriction Error Message** | Unauthorized accounts from non-company domains (e.g., `@gmail.com`, `@yahoo.com`) are rejected with the required message:<br>`"Access restricted. Please login using your official domain email."` | **Implemented** |
| **4** | **Protected Dashboard** | `/dashboard` is inaccessible to unauthenticated or unauthorized visitors, displaying user profile, corporate metrics, and navigation drawers once authenticated. | **Implemented** |
| **5** | **Logout Functionality** | Secure sign-out terminates the Firebase session, clears local storage tokens, and redirects the user back to the login screen. | **Implemented** |
| **6** | **Loading & Error Handling** | Dedicated visual loaders (`Verifying HBPLUS session...`, `Signing in...`), disabled button states, dismissible error banners, and graceful cancellation handling. | **Implemented** |
| **7** | **Responsive Modern UI** | Clean, accessible design adapting across mobile phones, tablets, and desktop displays with responsive container grids and drawer navigation. | **Implemented** |
| **8** | **Protected Navigation & State** | File-based routing via Expo Router with root-level `NavigationGuard` and real-time `onAuthStateChanged` listeners. | **Implemented** |

---

## 3. Technology Stack

The project dependencies and tools are verified directly from [package.json](file:///C:/HB/package.json):

### Core Framework & Runtime
- **React Native** (`0.88.1`): Cross-platform native mobile foundation.
- **React Native Web** (`~0.21.4`): Enables compiling React Native components into standard DOM elements for modern browsers.
- **React** (`19.3.0`) & **React DOM** (`19.3.0`): React 19 core library.
- **Expo SDK** (`~58.1.0`): Application platform, tooling, and build runtime.
- **Expo Router** (`~58.0.26`): File-based, typed routing for universal navigation.
- **TypeScript** (`~6.0.3`): Static typing with strict mode enabled.

### Authentication & Security
- **Firebase JS SDK** (`^13.4.0`): `firebase/app` and `firebase/auth` for user session management, token handling, and provider integration.
- **Expo AuthSession** (`~58.0.20`): Native OAuth 2.0 engine executing Authorization Code Flow with PKCE on Android.
- **Expo Crypto** (`~58.0.9`): Cryptographic random state and challenge generation for OAuth requests.
- **Expo WebBrowser** (`~58.1.0`): Custom Tabs / system browser controller for native OAuth redirection.

### UI, State & Native Storage
- **AsyncStorage** (`@react-native-async-storage/async-storage` `2.2.0`): Secure local persistence for native Android sessions.
- **Safe Area Context** (`~5.11.1`) & **Screens** (`~4.30.1`): Native screen container management and edge-to-edge layout handling.
- **Expo Status Bar** (`~58.0.5`): Adaptive status bar styling.

---

## 4. Project Structure

```text
HBPLUS/
├── app/                                # Expo Router file-based screens & navigators
│   ├── _layout.tsx                     # Root layout, Stack navigator, and NavigationGuard
│   ├── index.tsx                       # Brand landing screen with status badges & sign-in entry
│   ├── login.tsx                       # Corporate login screen with Google OAuth button & banners
│   └── dashboard.tsx                   # Protected dashboard with sidebar, profile card & stats
├── src/                                # Core modular application source code
│   ├── components/                     # Reusable UI component library
│   │   ├── BrandLogo.tsx               # HB+ brand vector badge and typography
│   │   ├── Button.tsx                  # Standard cross-platform touchable button
│   │   ├── Card.tsx                    # Elevated container card with theme shadow tokens
│   │   ├── DashboardHeader.tsx         # Top bar with mobile hamburger toggle and user profile
│   │   ├── GoogleLoginButton.tsx       # Branded Google SSO button with loading spinner
│   │   ├── ResponsiveContainer.tsx     # Adaptive max-width layout container
│   │   ├── Sidebar.tsx                 # Desktop sidebar navigation and mobile drawer
│   │   ├── UserProfileCard.tsx         # User metadata, verified domain tag, and account specs
│   │   └── index.ts                    # Central component exports
│   ├── config/                         # Configurations, theme tokens, and Firebase setup
│   │   ├── firebase.ts                 # Firebase app initialization & auth persistence setup
│   │   ├── theme.ts                    # Color palette, spacing scales, and typography
│   │   ├── mockData.ts                 # Navigation items, metrics, and fallback profile data
│   │   └── index.ts                    # Configuration exports
│   ├── context/                        # React Context state management
│   │   ├── AuthContext.tsx             # AuthProvider, session lifecycle, and auth hooks
│   │   └── index.ts                    # Context exports
│   ├── services/                       # Business logic and external API integrations
│   │   ├── authService.ts              # Google OAuth orchestration, token exchange & sign-out
│   │   └── index.ts                    # Service exports
│   ├── types/                          # TypeScript interfaces and model definitions
│   │   ├── auth.ts                     # User model, AuthContextType, and auth state interfaces
│   │   ├── firebase.d.ts               # Firebase type extensions
│   │   └── index.ts                    # Central type exports
│   └── utils/                          # Validation and platform helpers
│       ├── validation.ts               # Strict isAuthorizedEmail() domain check & error text
│       ├── platform.ts                 # OS and environment detection utilities
│       └── index.ts                    # Utility exports
├── assets/                             # Application icons, favicons, splash screens
├── android/                            # Native Android project configuration
│   ├── app/                            # Android application module
│   │   ├── build.gradle                # Android Gradle build script (SDK 35, Min SDK 24)
│   │   └── src/main/AndroidManifest.xml# Android Manifest with intent-filters for OAuth schemes
│   └── build.gradle                    # Top-level Gradle configuration
├── firestore.rules                     # Cloud Firestore security rules enforcing @hbplus.fit
├── netlify.toml                        # Netlify build configuration & SPA route redirects
├── app.json                            # Expo application manifest, package names & intent filters
├── package.json                        # Project dependencies and build scripts
├── tsconfig.json                       # TypeScript compiler options and path aliases
├── .env.example                        # Safe environment variable template with placeholders
├── google-services.json.example        # Safe Android Firebase configuration template
└── README.md                           # Comprehensive documentation
```

### Important Files & Responsibilities

- **[src/config/firebase.ts](file:///C:/HB/src/config/firebase.ts)**: Singleton Firebase app factory. Configures platform-specific session persistence using `IndexedDB`/`localStorage` on Web and `AsyncStorage` on native Android/iOS.
- **[src/services/authService.ts](file:///C:/HB/src/services/authService.ts)**: Orchestrates the OAuth authentication flow. On Web, triggers Firebase `signInWithPopup`. On Android, triggers `AuthSession.AuthRequest` with PKCE, exchanges the authorization code for an ID token, and authenticates Firebase via `signInWithCredential`.
- **[src/context/AuthContext.tsx](file:///C:/HB/src/context/AuthContext.tsx)**: Subscribes to real-time `onAuthStateChanged` events, exposes global `user`, `isLoading`, `error`, and handles `signInWithGoogle` and `signOut`.
- **[app/_layout.tsx](file:///C:/HB/app/_layout.tsx)**: Hosts `NavigationGuard`, preventing unauthenticated users from accessing `/dashboard` and rendering a loading splash while the session hydrates.
- **[src/utils/validation.ts](file:///C:/HB/src/utils/validation.ts)**: Pure validation function `isAuthorizedEmail` that normalizes email addresses and verifies that the domain matches `@hbplus.fit`.

---

## 5. Complete Authentication Flow

```
[User Action: Click "Sign In with Google"]
                    │
                    ▼
       ┌─────────────────────────┐
       │ Is Platform Web or App? │
       └────────────┬────────────┘
                    │
       ┌────────────┴────────────┐
       ▼                         ▼
   [Web Flow]              [Android Flow]
Firebase Popup           Expo AuthSession (PKCE)
       │                         │
       │                 Google Custom Tab Opens
       │                         │
       │                 User Selects Account
       │                         │
       │                 Redirects to com.hbplus.app:/oauthredirect
       │                         │
       │                 App Exchanges Code for ID Token
       │                         │
       ▼                         ▼
   [Firebase Authenticates User Credential]
                    │
                    ▼
     [Domain Validation Check: isAuthorizedEmail()]
                    │
       ┌────────────┴────────────┐
       ▼                         ▼
[Authorized: @hbplus.fit]    [Unauthorized Domain]
       │                         │
Session Established       Session Terminated (signOut)
       │                         │
Redirected to /dashboard   Exact Error Displayed:
User Profile Displayed     "Access restricted. Please login using
                           your official domain email."
                                 │
                           User Stays on /login
```

### Detailed Lifecycle Steps

1. **User Opens Application**: The user visits the app on Web or launches the Android APK. If a valid, authorized session already exists in storage, `NavigationGuard` auto-routes to `/dashboard`.
2. **User Initiates Sign-In**: The user navigates to `/login` and clicks **"Sign in with Google"**.
3. **Google Account Selection**:
   - **Web**: Firebase opens a secure Google OAuth popup window (`browserPopupRedirectResolver`).
   - **Android**: Expo opens Chrome Custom Tabs via `AuthSession.AuthRequest` targeting Google's OAuth 2.0 authorization endpoint (`https://accounts.google.com/o/oauth2/v2/auth`).
4. **Credential Processing**:
   - **Web**: Google returns the authenticated credential directly to Firebase Auth.
   - **Android**: Google redirects back via `com.hbplus.app:/oauthredirect?code=...`. The Android OS directs the URL into `MainActivity`, and `AuthSession.exchangeCodeAsync` exchanges the authorization code and PKCE `codeVerifier` at Google's token endpoint (`https://oauth2.googleapis.com/token`) for an ID token, which is passed to `GoogleAuthProvider.credential()`.
5. **Corporate Domain Inspection**: The application inspects `firebaseUser.email`.
6. **Access Granted (`@hbplus.fit`)**: If the email strictly ends with `@hbplus.fit` and is verified by Google, the session is approved, mapped to the application user model, and the user is redirected to the protected `/dashboard`.
7. **Access Denied (Unauthorized Domains)**: If the email belongs to any other domain (e.g., `user@gmail.com`, `user@yahoo.com`, or other corporate domains):
   - The session is immediately terminated via `firebaseSignOut(auth)`.
   - The exact restriction error message is raised and displayed in the UI banner:
     > **"Access restricted. Please login using your official domain email."**
8. **User Retained on Login**: The unauthorized user remains on the `/login` screen with the error banner visible.
9. **Secure Logout**: From the dashboard header, sidebar, or profile card, clicking **"Sign Out"** invokes `AuthService.signOut()`, flushing all credentials and redirecting to `/login`.

---

## 6. Domain Restriction & Security Enforcement

Domain restriction is enforced using defense-in-depth across three separate layers:

### 1. Client-Side Authentication Gate
In [src/services/authService.ts](file:///C:/HB/src/services/authService.ts):
```typescript
if (!isAuthorizedEmail(firebaseUser.email)) {
  await firebaseSignOut(auth);
  throw new Error("Access restricted. Please login using your official domain email.");
}
```
Even if a user completes Google authentication in the browser popup or Custom Tab using a personal account (e.g., `personal@gmail.com`), the application detects the non-company domain, aborts session creation, purges cached credentials, and displays the restriction notice.

### 2. Session Hydration Guard
When the application starts up or a web page is refreshed, Firebase re-reads cached tokens from storage. During this restoration, the `onAuthStateChanged` listener in [src/services/authService.ts](file:///C:/HB/src/services/authService.ts) re-validates the restored email against `isAuthorizedEmail()`. If an unauthorized domain is found, it immediately triggers `signOut(auth)`.

### 3. Backend Cloud Firestore Security Rules
Client-side checks are backed up by server-side rules in [firestore.rules](file:///C:/HB/firestore.rules). All read and write operations on user profiles and organizational data require a verified token from the authorized domain:
```javascript
function isAuthorizedStaff() {
  return request.auth != null
    && request.auth.token.email_verified == true
    && request.auth.token.email.matches('^[a-zA-Z0-9._%+-]+@hbplus[.]fit$');
}

match /users/{userId} {
  allow read: if isAuthorizedStaff();
  allow write: if isAuthorizedStaff() && request.auth.uid == userId;
}
```

---

## 7. Environment Setup & Local Installation

Follow these steps to run the project locally.

### Prerequisites
- **Node.js**: `v18.x` or `v20.x` LTS
- **npm** or **npx** (bundled with Node.js)
- **Git**
- **Android Studio & Android SDK** (for local Android builds/emulation)
- A **Google Cloud Console** / **Firebase** project with Google Sign-In enabled

### Step 1: Clone the Repository
```bash
git clone https://github.com/your-username/hbplus.git
cd hbplus
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Configure Environment Variables
Copy [.env.example](file:///C:/HB/.env.example) to `.env`:
```bash
cp .env.example .env
```

Open `.env` and fill in your project credentials:
```env
# Firebase Web Client Configuration (from Firebase Console > Project Settings)
EXPO_PUBLIC_FIREBASE_API_KEY=your_api_key_here
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
EXPO_PUBLIC_FIREBASE_APP_ID=your_app_id
EXPO_PUBLIC_FIREBASE_MEASUREMENT_ID=your_measurement_id

# Google OAuth 2.0 Client IDs (from Google Cloud Console > Credentials)
EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID=your_web_client_id.apps.googleusercontent.com
EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID=your_ios_client_id.apps.googleusercontent.com
EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID=your_android_client_id.apps.googleusercontent.com

# Corporate Domain Access Restriction (defaults to hbplus.fit)
EXPO_PUBLIC_AUTHORIZED_DOMAIN=hbplus.fit

# Optional Local Testing: Firebase Auth Emulator (false for live authentication)
EXPO_PUBLIC_USE_AUTH_EMULATOR=false
```

> [!IMPORTANT]
> The `.env` file is excluded from Git in `.gitignore` to prevent committing local configuration. Use descriptive placeholders when sharing documentation.

### Step 4: Configure Google & Firebase Consoles
1. In the **Firebase Console** under **Authentication > Sign-in method**, enable the **Google** provider.
2. In the **Google Cloud Console Credentials** page:
   - For the **Web Client ID**: Ensure Authorized JavaScript Origins include `http://localhost:8081` and `https://your-app.netlify.app`. Ensure Authorized Redirect URIs include `https://your-project.firebaseapp.com/__/auth/handler`.
   - For the **Android Client ID**: Ensure the package name is set to `com.hbplus.app` and your local debug keystore SHA-1 fingerprint is registered. Under **Advanced Settings**, ensure **"Enable custom URI scheme"** is enabled.

### Step 5: Android Local Configuration (`google-services.json`)
If you intend to run or build the native Android application locally:
1. Download `google-services.json` from the Firebase Console under **Project Settings > Your Apps > Android (`com.hbplus.app`)**.
2. Place `google-services.json` in the project root directory (`C:\HB\google-services.json`).
3. Note that `google-services.json` is already excluded from Git in `.gitignore`. A template file [google-services.json.example](file:///C:/HB/google-services.json.example) is provided for reference.

### Step 6: Running the Application

#### Run on Web (Browser)
```bash
npm run web
```
The application will start on `http://localhost:8081`.

#### Run on Android (Device or Emulator)
Make sure an Android device is connected via ADB or an Android Virtual Device (AVD) is running:
```bash
npm run android
```
*(Or compile natively via Gradle: `cd android && .\gradlew assembleDebug`)*

---

## 8. Production Deployment (Netlify)

The production web build is deployed and live on **Netlify**:

🌐 **Live URL**: [https://hbplus-fit-app.netlify.app/](https://hbplus-fit-app.netlify.app/)

### Build Configuration
The repository includes a root [netlify.toml](file:///C:/HB/netlify.toml) configured for Expo single-page web applications:
```toml
[build]
  command = "npm run build:web"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Netlify Environment Variables
In the Netlify Dashboard (**Site configuration > Environment variables**), configure the required production variables:

- `EXPO_PUBLIC_FIREBASE_API_KEY`
- `EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `EXPO_PUBLIC_FIREBASE_PROJECT_ID`
- `EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `EXPO_PUBLIC_FIREBASE_APP_ID`
- `EXPO_PUBLIC_FIREBASE_MEASUREMENT_ID`
- `EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID`
- `EXPO_PUBLIC_AUTHORIZED_DOMAIN`
- `EXPO_PUBLIC_USE_AUTH_EMULATOR` (set to `false`)

> [!NOTE]
> Expo bundles variables prefixed with `EXPO_PUBLIC_` into static JavaScript bundles at compile time. Whenever you modify environment variables in Netlify, trigger a **fresh deployment ("Clear cache and deploy site")** so the updated values are embedded into the new build artifacts.

---

## 9. Testing and Verification

All verification procedures listed below have been executed and verified in the project environment:

### Verified Test Results

| Verification Suite | Test Command | Result | Notes |
| :--- | :--- | :---: | :--- |
| **TypeScript Typecheck** | `npx tsc --noEmit` | **PASS (0 errors)** | Strict mode pass across all components, hooks, and services. |
| **Expo Public Config** | `npx expo config --type public` | **PASS** | Valid schema, bundle identifiers, and intent-filter declarations. |
| **Production Web Export** | `npm run build:web` | **PASS** | Bundled 850 modules, generated static `dist/` bundle cleanly. |
| **Android Native Build** | `.\gradlew.bat assembleDebug` | **PASS** | BUILD SUCCESSFUL in 42s. Output: `app-debug.apk` (84.6 MB). |
| **Google Sign-In (Web)** | Manual browser verification | **PASS** | Google popup opens, authenticates, and routes to dashboard. |
| **Google Sign-In (Android)** | Android Emulator verification | **PASS** | Chrome Custom Tabs opens, accepts PKCE parameters, redirects. |
| **Domain Enforcement** | Manual verification | **PASS** | Non-corporate accounts rejected with exact error banner. |
| **Netlify Web Deployment** | HTTP status 200 verification | **PASS** | Live and operational at `https://hbplus-fit-app.netlify.app/`. |

*(Note: Native iOS testing has not been performed, as it requires macOS and Xcode.)*

### Authentication Test Matrix

| Test Account Scenario | Email Domain | Expected Outcome | Actual Verified Behavior |
| :--- | :--- | :---: | :--- |
| **Authorized Corporate Staff** | `@hbplus.fit` | **Access Granted** | Authenticates, sets persistent session, navigates to `/dashboard`. |
| **Personal Google Account** | `@gmail.com` | **Access Denied** | Session rejected immediately; displays *"Access restricted. Please login using your official domain email."* |
| **Third-Party Email Account** | `@zohomail.in` | **Access Denied** | Session rejected immediately; displays *"Access restricted. Please login using your official domain email."* |
| **User Cancels Sign-In** | Any | **Handled Cleanly** | Catches cancellation gracefully; displays *"Sign-in was cancelled."* without crashing. |
| **Page Refresh on Dashboard** | `@hbplus.fit` | **Session Retained** | Restores user session from storage; renders dashboard without re-prompting. |

---

## 10. Security Architecture & Best Practices

1. **Authentication Handled by Firebase**: User credential storage, hashing, token issuance, and session refreshes are delegated entirely to Google's Firebase Authentication infrastructure.
2. **Corporate Domain Enforcement**: Verified on initial sign-in and re-verified on every session restore from persistent storage.
3. **Secret & Key Isolation**:
   - `.env` and `google-services.json` are excluded from Git in [.gitignore](file:///C:/HB/.gitignore).
   - [.env.example](file:///C:/HB/.env.example) and [google-services.json.example](file:///C:/HB/google-services.json.example) contain non-sensitive placeholder templates.
   - No private keys, service account credentials (`service_account`), passwords, or OAuth client secrets are stored in the codebase or Git history.
4. **Nature of `EXPO_PUBLIC_` Identifiers**:
   Firebase Web API keys and Google OAuth Client IDs are **public client configuration values** required by client devices to identify the project to Google. They are not private secrets. Security is maintained through Google Cloud HTTP referrer restrictions, Android package SHA-1 certificate binding, and Cloud Firestore security rules.

---

## 11. Screenshots

The application user interface is modern, clean, and responsive:

### 1. Corporate Login Screen (`/login`)
- Features branded HB+ typography and logo.
- Official branded Google SSO button with dynamic loading spinner.
- Clear domain restriction policy notices and enterprise identity protection labels.
- Dismissible error banners displaying the exact restriction error upon unauthorized domain attempts.

### 2. Protected Dashboard (`/dashboard`)
- Accessible only after successful Google authentication with an authorized corporate account.
- Displays live Google profile photo, display name, verified corporate domain tag, and account UID.
- Multi-viewport responsive navigation: full persistent sidebar on desktop displays, and collapsible drawer menu with top navigation bar on mobile/tablet viewports.
- One-click **Sign Out** button in header, sidebar, and profile card to instantly clear credentials.

---

## 12. License & Attribution

Developed for **HBPLUS Fitness & Health Corp.** All rights reserved.
For internal corporate evaluation and assignment review.
