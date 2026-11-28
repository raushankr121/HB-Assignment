import React, { useEffect } from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider, useAuth } from '../src/context';
import { colors } from '../src/config/theme';
import { BrandLogo } from '../src/components';

/**
 * Route protection guard for Expo Router.
 * Handles initial auth loading state and enforces access controls across all routes.
 */
function NavigationGuard() {
  const { isAuthenticated, isInitialLoading } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (isInitialLoading) {
      return; // Wait until initial session resolution finishes
    }

    const currentRoute = segments[0] || '';

    // Direct access to /dashboard requires authenticated session
    if (!isAuthenticated && currentRoute === 'dashboard') {
      router.replace('/login');
    }
  }, [isAuthenticated, isInitialLoading, segments]);

  if (isInitialLoading) {
    return (
      <View style={[StyleSheet.absoluteFill, styles.loadingContainer]}>
        <BrandLogo size="md" showSubtitle={false} />
        <ActivityIndicator
          size="large"
          color={colors.primary}
          style={styles.spinner}
        />
        <Text style={styles.loadingText}>Verifying HBPLUS session...</Text>
      </View>
    );
  }

  return null;
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <StatusBar style="dark" />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: {
              backgroundColor: colors.background,
            },
          }}
        >
          <Stack.Screen
            name="index"
            options={{
              headerShown: false,
            }}
          />
          <Stack.Screen
            name="login"
            options={{
              headerShown: false,
            }}
          />
          <Stack.Screen
            name="dashboard"
            options={{
              headerShown: false,
            }}
          />
        </Stack>
        <NavigationGuard />
      </AuthProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
    zIndex: 9999,
  },
  spinner: {
    marginTop: 24,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 13,
    color: colors.textSecondary,
    fontWeight: '500',
  },
});
