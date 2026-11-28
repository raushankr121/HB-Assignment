import {
  signInWithPopup,
  signInWithCredential,
  signOut as firebaseSignOut,
  onAuthStateChanged as firebaseOnAuthStateChanged,
  User as FirebaseUser,
  GoogleAuthProvider,
} from 'firebase/auth';
import { Platform } from 'react-native';
import * as WebBrowser from 'expo-web-browser';
import * as AuthSession from 'expo-auth-session';
import * as Crypto from 'expo-crypto';
import {
  auth,
  googleAuthProvider,
  browserPopupRedirectResolver,
  GOOGLE_OAUTH_CONFIG,
  IS_AUTH_EMULATOR_ENABLED,
} from '../config/firebase';
import { isAuthorizedEmail, UNAUTHORIZED_DOMAIN_ERROR, AUTHORIZED_DOMAIN } from '../utils/validation';
import { User } from '../types';

// Ensure WebBrowser finishes redirect on web/native
WebBrowser.maybeCompleteAuthSession();

// Google OAuth Discovery Endpoints
const googleDiscovery: AuthSession.DiscoveryDocument = {
  authorizationEndpoint: 'https://accounts.google.com/o/oauth2/v2/auth',
  tokenEndpoint: 'https://oauth2.googleapis.com/token',
  revocationEndpoint: 'https://oauth2.googleapis.com/revoke',
};

/**
 * Maps a validated Firebase user to the application's User model.
 */
export const mapFirebaseUser = (firebaseUser: FirebaseUser): User => {
  return {
    id: firebaseUser.uid,
    email: firebaseUser.email || '',
    displayName:
      firebaseUser.displayName ||
      firebaseUser.email?.split('@')[0] ||
      'HBPLUS Staff Member',
    photoURL: firebaseUser.photoURL || undefined,
    role: 'User', // Client-side role defaults to standard User; never trusts client escalation
    organization: 'HBPLUS Fitness & Health Corp.',
    domain: AUTHORIZED_DOMAIN,
    department: 'Authorized Staff',
    lastLogin: new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    }),
    accountCreated: firebaseUser.metadata.creationTime
      ? new Date(firebaseUser.metadata.creationTime).toLocaleDateString()
      : undefined,
  };
};

/**
 * Validates post-authentication user requirements:
 * 1. Email must exist.
 * 2. Email must be verified by Google.
 * 3. Email domain must strictly match the authorized domain.
 *
 * If any check fails, immediately signs out of Firebase and throws an appropriate error.
 */
const validateAndEnforceUser = async (
  firebaseUser: FirebaseUser
): Promise<User> => {
  if (typeof __DEV__ !== 'undefined' && __DEV__) {
    console.log('[Auth Debug] Authenticated Firebase User Email:', firebaseUser.email);
    console.log('[Auth Debug] Firebase emailVerified:', firebaseUser.emailVerified);
    console.log('[Auth Debug] Domain Validation Result:', isAuthorizedEmail(firebaseUser.email));
  }

  if (!firebaseUser.email) {
    if (typeof __DEV__ !== 'undefined' && __DEV__) {
      console.warn('[Auth Debug] Rejection reason: Missing email in Firebase user');
    }
    await firebaseSignOut(auth);
    throw new Error('No email found in Google account credentials.');
  }

  // Verify email is verified by Google Identity
  if (!firebaseUser.emailVerified) {
    if (typeof __DEV__ !== 'undefined' && __DEV__) {
      console.warn('[Auth Debug] Rejection reason: Email is not verified by Google. emailVerified:', firebaseUser.emailVerified);
    }
    await firebaseSignOut(auth);
    throw new Error(
      'Your Google account email is not verified. Please verify your email with Google.'
    );
  }

  // Strict domain validation
  if (!isAuthorizedEmail(firebaseUser.email)) {
    if (typeof __DEV__ !== 'undefined' && __DEV__) {
      console.warn(
        `[Auth Debug] Rejection reason: Domain mismatch. Expected domain: @${AUTHORIZED_DOMAIN}. Got: ${firebaseUser.email}`
      );
    }
    // Immediately terminate unauthorized session
    await firebaseSignOut(auth);
    throw new Error(UNAUTHORIZED_DOMAIN_ERROR);
  }

  return mapFirebaseUser(firebaseUser);
};

export const AuthService = {
  /**
   * Initiates Google Sign-In across Web, Android, and iOS.
   */
  signInWithGoogle: async (): Promise<User> => {
    try {
      if (Platform.OS === 'web') {
        // Web: Use Firebase signInWithPopup explicitly passing the popup resolver
        const userCredential = await signInWithPopup(
          auth,
          googleAuthProvider,
          browserPopupRedirectResolver
        );
        return await validateAndEnforceUser(userCredential.user);
      } else {
        // Native (Android / iOS): Use Expo AuthSession with Google OAuth 2.0
        const clientId =
          Platform.OS === 'ios'
            ? GOOGLE_OAUTH_CONFIG.iosClientId || GOOGLE_OAUTH_CONFIG.webClientId
            : GOOGLE_OAUTH_CONFIG.androidClientId ||
              GOOGLE_OAUTH_CONFIG.webClientId;

        if (!clientId) {
          throw new Error(
            `Native Google Sign-In requires EXPO_PUBLIC_GOOGLE_${Platform.OS.toUpperCase()}_CLIENT_ID or EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID to be set in your .env file.`
          );
        }

        const redirectUri =
          process.env.EXPO_PUBLIC_GOOGLE_REDIRECT_URI ||
          AuthSession.makeRedirectUri({
            native: 'com.hbplus.app:/oauthredirect',
            scheme: 'hbplus',
            path: 'oauthredirect',
          });

        // Google OAuth 2.0 on native mobile (RFC 8252) strictly mandates Authorization Code Flow with PKCE.
        // Implicit Flow (ResponseType.IdToken) is rejected by Google's native client endpoints with Error 400: unsupported_response_type.
        const request = new AuthSession.AuthRequest({
          clientId,
          scopes: ['openid', 'profile', 'email'],
          responseType: AuthSession.ResponseType.Code,
          redirectUri,
          usePKCE: true,
          extraParams: {
            prompt: 'select_account',
          },
        });

        const result = await request.promptAsync(googleDiscovery);

        if (result.type === 'cancel' || result.type === 'dismiss') {
          throw new Error('Sign-in cancelled by user.');
        }

        if (result.type === 'error') {
          throw new Error(
            result.error?.message || 'Google authentication failed.'
          );
        }

        if (result.type !== 'success' || !result.params?.code) {
          throw new Error(
            'Failed to retrieve authorization code from Google.'
          );
        }

        // Exchange Authorization Code for Tokens (including ID Token) via PKCE token exchange
        const tokenResponse = await AuthSession.exchangeCodeAsync(
          {
            clientId,
            code: result.params.code,
            redirectUri,
            extraParams: {
              code_verifier: request.codeVerifier || '',
            },
          },
          googleDiscovery
        );

        if (!tokenResponse.idToken) {
          throw new Error('Failed to retrieve ID token from Google token exchange.');
        }

        // Exchange Google ID Token for Firebase Credential
        const credential = GoogleAuthProvider.credential(
          tokenResponse.idToken,
          tokenResponse.accessToken
        );
        const userCredential = await signInWithCredential(auth, credential);
        return await validateAndEnforceUser(userCredential.user);
      }
    } catch (error: unknown) {
      // Normalize Firebase authentication errors to user-friendly messages
      if (error instanceof Error) {
        if (
          error.message.includes('auth/popup-closed-by-user') ||
          error.message.includes('cancelled')
        ) {
          throw new Error('Sign-in was cancelled.');
        }
        if (error.message.includes('auth/popup-blocked')) {
          throw new Error(
            'Google Sign-In popup was blocked by your browser. Please allow popups for this site.'
          );
        }
        if (error.message.includes('auth/unauthorized-domain')) {
          throw new Error(
            'This domain (or localhost) is not authorized in Firebase Console. Add it in Firebase Console > Authentication > Settings > Authorized domains.'
          );
        }
        if (error.message.includes('auth/network-request-failed')) {
          throw new Error(
            'Network failure. Please check your internet connection.'
          );
        }
        if (error.message.includes('auth/invalid-api-key')) {
          throw new Error(
            'Invalid Firebase configuration. Please verify your environment variables.'
          );
        }
        if (error.message.includes('auth/argument-error')) {
          throw new Error(
            'Firebase authentication configuration error (auth/argument-error). Please ensure browser popup resolver is initialized.'
          );
        }
        throw error;
      }
      throw new Error('An unexpected error occurred during Google Sign-In.');
    }
  },

  /**
   * DEVELOPMENT TESTING ONLY:
   * Simulates a Google identity sign-in against the local Firebase Auth Emulator
   * using an unsigned JWT ID token accepted by the emulator.
   * Creates a genuine Firebase Emulator session and enforces the same domain validation.
   */
  signInWithEmulatorAccount: async (
    email: string,
    displayName = 'HBPLUS Test User'
  ): Promise<User> => {
    if (!IS_AUTH_EMULATOR_ENABLED) {
      throw new Error(
        'Firebase Auth Emulator testing is disabled in this environment.'
      );
    }

    const encodeBase64Url = (obj: Record<string, unknown>): string => {
      const json = JSON.stringify(obj);
      const base64 = btoa(unescape(encodeURIComponent(json)));
      return base64.replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_');
    };

    const header = encodeBase64Url({ alg: 'none', typ: 'JWT' });
    const payload = encodeBase64Url({
      iss: 'https://accounts.google.com',
      aud: 'hbplus-auth-emulator',
      sub: `emulator_${email.toLowerCase().replace(/[^a-z0-9]/g, '_')}`,
      email,
      email_verified: true,
      name: displayName,
    });

    const unsignedIdToken = `${header}.${payload}.`;
    const credential = GoogleAuthProvider.credential(unsignedIdToken);
    const userCredential = await signInWithCredential(auth, credential);
    return await validateAndEnforceUser(userCredential.user);
  },

  /**
   * Signs the user out of Firebase and clears session state.
   */
  signOut: async (): Promise<void> => {
    await firebaseSignOut(auth);
  },

  /**
   * Returns the current authenticated Firebase user if authorized.
   */
  getCurrentUser: (): User | null => {
    const current = auth.currentUser;
    if (!current || !isAuthorizedEmail(current.email)) {
      return null;
    }
    return mapFirebaseUser(current);
  },

  /**
   * Subscribes to Firebase auth state changes with domain security enforcement.
   */
  onAuthStateChanged: (callback: (user: User | null) => void) => {
    return firebaseOnAuthStateChanged(auth, async (firebaseUser) => {
      if (!firebaseUser) {
        callback(null);
        return;
      }

      // Security check on session restore: ensure email is verified and domain is authorized
      if (!isAuthorizedEmail(firebaseUser.email) || !firebaseUser.emailVerified) {
        await firebaseSignOut(auth);
        callback(null);
        return;
      }

      callback(mapFirebaseUser(firebaseUser));
    });
  },
};
