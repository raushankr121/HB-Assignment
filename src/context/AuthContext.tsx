import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from 'react';
import { AuthContextType, User } from '../types';
import { AuthService } from '../services';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isInitialLoading, setIsInitialLoading] = useState<boolean>(true);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Listen to real-time Firebase authentication state changes
    const unsubscribe = AuthService.onAuthStateChanged((appUser) => {
      setUser(appUser);
      setIsInitialLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const signInWithGoogle = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const authenticatedUser = await AuthService.signInWithGoogle();
      setUser(authenticatedUser);
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : 'Authentication failed. Please try again.';
      setError(message);
      setUser(null);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const signInWithEmulatorAccount = async (
    email: string,
    displayName?: string
  ) => {
    setIsLoading(true);
    setError(null);
    try {
      const authenticatedUser = await AuthService.signInWithEmulatorAccount(
        email,
        displayName
      );
      setUser(authenticatedUser);
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : 'Emulator authentication failed. Ensure Firebase Auth Emulator is running.';
      setError(message);
      setUser(null);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const signOut = async () => {
    setIsLoading(true);
    setError(null);
    try {
      await AuthService.signOut();
      setUser(null);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Sign out failed.';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  const clearError = () => {
    setError(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        isInitialLoading,
        error,
        signInWithGoogle,
        signInWithEmulatorAccount,
        signOut,
        clearError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
