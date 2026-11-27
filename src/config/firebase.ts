import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import {
  getAuth,
  initializeAuth,
  getReactNativePersistence,
  browserLocalPersistence,
  GoogleAuthProvider,
  Auth,
} from 'firebase/auth';
import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Read configuration from environment variables with fallback
export const firebaseConfig = {
  apiKey:
    process.env.EXPO_PUBLIC_FIREBASE_API_KEY ||
    'AIzaSyCG5ptoEzxTq4bkV6DlMcihMnicsgT1m-g',
  authDomain:
    process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN ||
    'hb-plus-auth-b8fad.firebaseapp.com',
  projectId:
    process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID || 'hb-plus-auth-b8fad',
  storageBucket:
    process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET ||
    'hb-plus-auth-b8fad.firebasestorage.app',
  messagingSenderId:
    process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '921445174550',
  appId:
    process.env.EXPO_PUBLIC_FIREBASE_APP_ID ||
    '1:921445174550:web:23b10a624c52ba39b69437',
  measurementId:
    process.env.EXPO_PUBLIC_FIREBASE_MEASUREMENT_ID || 'G-RSCT6D5R8F',
};

// Initialize Firebase only once
export const app: FirebaseApp =
  getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Configure platform-specific authentication persistence
let firebaseAuth: Auth;

if (Platform.OS === 'web') {
  try {
    firebaseAuth = initializeAuth(app, {
      persistence: browserLocalPersistence,
    });
  } catch {
    firebaseAuth = getAuth(app);
  }
} else {
  try {
    firebaseAuth = initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage),
    });
  } catch {
    firebaseAuth = getAuth(app);
  }
}

export const auth: Auth = firebaseAuth;

// Configure Google Auth Provider
export const googleAuthProvider = new GoogleAuthProvider();
googleAuthProvider.setCustomParameters({
  hd: 'hbplus.fit', // Pre-select and hint corporate domain in Google accounts dialog
  prompt: 'select_account',
});

export const GOOGLE_OAUTH_CONFIG = {
  webClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID || '',
  iosClientId: process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID || '',
  androidClientId: process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID || '',
};
