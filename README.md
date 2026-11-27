# HBPLUS Authentication Application

A modern, cross-platform enterprise authentication application built with **React Native**, **Expo SDK 58**, **Expo Router**, and **TypeScript**.

---

## 📌 Project Overview

The **HBPLUS Authentication Application** is engineered as a secure identity gateway for HBPLUS services and applications. It provides a unified codebase targeting **Web**, **Android**, and **iOS** with native performance, responsive UI layouts, and scalable architecture.

> **Project Phase: Phase 2 — Frontend UI**  
> Complete corporate frontend UI design:
> - **Login Screen**: Corporate Google Sign-In with authentic Google branding, domain restrictions notice (`@hbplus.fit`), and responsive layouts.
> - **Dashboard Screen**: Responsive desktop sidebar, mobile drawer menu, user profile section with avatar, email, role badge (`Admin`/`User`), and account details card.
> - **Navigation**: Seamless flow between Landing (`/`), Login (`/login`), and Dashboard (`/dashboard`) with logout redirect.
>
> *Note: Google OAuth and Firebase Authentication live integration are scheduled for Phase 3.*

---

## 🛠️ Technology Stack

- **Framework**: [React Native](https://reactnative.dev/) (v0.88.1)
- **Tooling & Platform**: [Expo SDK 58](https://expo.dev/)
- **Navigation**: [Expo Router](https://docs.expo.dev/router/introduction/) (File-based routing)
- **Language**: [TypeScript](https://www.typescriptlang.org/) (Strict mode enabled)
- **Web Support**: `react-native-web` & `react-dom`
- **Future Integration (Phase 3)**: Firebase Authentication & Google OAuth

---

## 📂 Project Architecture

```text
HBPLUS/
├── app/                        # Expo Router screen routes
│   ├── _layout.tsx             # Root layout, Stack navigator, and Providers
│   ├── index.tsx               # Brand landing screen
│   ├── login.tsx               # Corporate login screen with Google SSO button
│   └── dashboard.tsx           # Authenticated user dashboard with sidebar
├── src/                        # Modular application source code
│   ├── components/             # Reusable UI components
│   │   ├── BrandLogo.tsx       # HB+ vector badge and typography
│   │   ├── Button.tsx          # Cross-platform styled touchable button
│   │   ├── Card.tsx            # Shadowed card container
│   │   ├── DashboardHeader.tsx # Top bar with mobile hamburger and user pill
│   │   ├── GoogleLoginButton.tsx # Official Google SSO button with brand icon
│   │   ├── ResponsiveContainer.tsx # Mobile, tablet, desktop container
│   │   ├── Sidebar.tsx         # Desktop sidebar and mobile navigation drawer
│   │   ├── UserProfileCard.tsx # User profile, status, and account info card
│   │   └── index.ts            # Central component export
│   ├── config/                 # Design tokens, theme colors, and mock data
│   │   ├── theme.ts            # Color palette and spacing
│   │   ├── mockData.ts         # User, navigation items, and account specs
│   │   └── index.ts            # App constants
│   ├── context/                # Application state management (AuthContext)
│   ├── services/               # API and service abstractions (Phase 3 ready)
│   ├── types/                  # Shared TypeScript models and interfaces
│   └── utils/                  # Cross-platform utilities and helper functions
├── assets/                     # Icons, favicons, splash screens, google-icon.png
├── app.json                    # Expo project configuration
├── package.json                # Project dependencies and npm scripts
├── tsconfig.json               # TypeScript configuration with path aliases
└── README.md                   # Documentation
```

---

## 🚀 Getting Started

### 1. Installation

```bash
npm install
```

---

## 💻 Commands to Run on Each Platform

### Run on Web (Browser)
Starts the local development server and launches the application in your default web browser:
```bash
npm run web
```
*(Or alternatively: `npx expo start --web`)*

---

### Start Expo Interactive CLI
```bash
npx expo start
```
From the interactive terminal:
- Press `w` to open in Web browser
- Press `a` to open on connected Android device / emulator
- Press `i` to open on iOS simulator (macOS)
- Scan the displayed QR code with the Expo Go app on your physical phone

---

### Run directly on Android
```bash
npx expo start --android
```

---

### Run directly on iOS
```bash
npx expo start --ios
```

---

## 🧪 Quality Assurance & Type Checking

To verify TypeScript types across all files:
```bash
npx tsc --noEmit
```

To export/verify the web bundle:
```bash
npx expo export -p web
```
