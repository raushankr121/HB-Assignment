export type UserRole = 'User' | 'Admin';

export interface User {
  id: string;
  email: string;
  displayName: string;
  photoURL?: string;
  role: UserRole;
  organization: string;
  domain: string;
  department?: string;
  lastLogin?: string;
  accountCreated?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface AuthContextType extends AuthState {
  signIn: (email?: string) => Promise<void>;
  signInWithGoogleMock: () => Promise<void>;
  signOut: () => Promise<void>;
}
