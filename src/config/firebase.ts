import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import {
  getAuth,
  initializeAuth,
  getReactNativePersistence,
  browserPopupRedirectResolver,
  browserLocalPersistence,
  indexedDBLocalPersistence,
  connectAuthEmulator,
  GoogleAuthProvider,
  Auth,
} from 'firebase/auth';
import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Read configuration strictly from environment variables without hardcoded fallbacks
export const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY || '',
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN || '',
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID || '',
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID || '',
  measurementId: process.env.EXPO_PUBLIC_FIREBASE_MEASUREMENT_ID || '',
};

// Validate that required Firebase configuration is present
if (!firebaseConfig.apiKey || !firebaseConfig.projectId) {
  console.warn(
    '[Firebase Configuration Warning] EXPO_PUBLIC_FIREBASE_API_KEY or EXPO_PUBLIC_FIREBASE_PROJECT_ID is missing. ' +
      'Please verify that your .env file is properly configured.'
  );
}

// Initialize Firebase only once
export const app: FirebaseApp =
  getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Configure platform-specific authentication persistence and resolvers
let firebaseAuth: Auth;

if (Platform.OS === 'web') {
  // On Web, initialize with browser persistence and popup resolver
  try {
    firebaseAuth = initializeAuth(app, {
      persistence: [indexedDBLocalPersistence, browserLocalPersistence],
      popupRedirectResolver: browserPopupRedirectResolver,
    });
  } catch {
    firebaseAuth = getAuth(app);
  }
} else {
  // On React Native (iOS / Android), initialize with AsyncStorage persistence.
  try {
    firebaseAuth = initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage),
    });
  } catch {
    firebaseAuth = getAuth(app);
  }
}

export const auth: Auth = firebaseAuth;

// Enable Firebase Auth Emulator strictly in development when explicitly configured
export const IS_AUTH_EMULATOR_ENABLED =
  typeof __DEV__ !== 'undefined' &&
  __DEV__ &&
  process.env.EXPO_PUBLIC_USE_AUTH_EMULATOR === 'true';

if (IS_AUTH_EMULATOR_ENABLED) {
  const emulatorHost =
    Platform.OS === 'android' ? 'http://10.0.2.2:9099' : 'http://localhost:9099';
  const authInternal = auth as unknown as { emulatorConfig?: unknown };
  if (!authInternal.emulatorConfig) {
    connectAuthEmulator(auth, emulatorHost, { disableWarnings: true });
  }
}

// Configure Google Auth Provider
export const googleAuthProvider = new GoogleAuthProvider();
googleAuthProvider.setCustomParameters({
  prompt: 'select_account',
});

export const GOOGLE_OAUTH_CONFIG = {
  webClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID || '',
  iosClientId: process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID || '',
  androidClientId: process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID || '',
};

export { browserPopupRedirectResolver };
