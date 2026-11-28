import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  BrandLogo,
  GoogleLoginButton,
  Card,
  ResponsiveContainer,
} from '../src/components';
import { colors, spacing, borderRadius } from '../src/config/theme';
import { IS_AUTH_EMULATOR_ENABLED } from '../src/config/firebase';
import { useAuth } from '../src/context';
import { AUTHORIZED_DOMAIN } from '../src/utils/validation';

export default function LoginScreen() {
  const router = useRouter();
  const {
    signInWithGoogle,
    signInWithEmulatorAccount,
    isLoading,
    isInitialLoading,
    error,
    isAuthenticated,
    clearError,
  } = useAuth();

  // If already authenticated and verified, redirect to dashboard
  useEffect(() => {
    if (!isInitialLoading && isAuthenticated) {
      router.replace('/dashboard');
    }
  }, [isAuthenticated, isInitialLoading]);

  const handleGoogleSignIn = async () => {
    clearError();
    try {
      await signInWithGoogle();
      router.replace('/dashboard');
    } catch {
      // Error is captured in AuthContext and displayed in the error banner
    }
  };

  const handleEmulatorSignIn = async (email: string, displayName: string) => {
    clearError();
    try {
      await signInWithEmulatorAccount(email, displayName);
      router.replace('/dashboard');
    } catch {
      // Error is captured in AuthContext and displayed in the error banner
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom', 'left', 'right']}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <ResponsiveContainer maxWidth={460} style={styles.container}>
          {/* Top Brand & Heading */}
          <View style={styles.brandSection}>
            <BrandLogo size="md" showSubtitle={false} />
            <Text style={styles.welcomeHeading}>Welcome to HBPLUS</Text>
            <Text style={styles.welcomeSubtitle}>
              Sign in using your official company Google account.
            </Text>
          </View>

          {/* Login Card */}
          <Card style={styles.loginCard}>
            <View style={styles.cardHeaderArea}>
              <View style={styles.corporateBadge}>
                <View style={styles.greenPulse} />
                <Text style={styles.corporateBadgeText}>Single Sign-On (SSO)</Text>
              </View>
              <Text style={styles.cardInstructions}>
                Select your Google Workspace identity to continue to your authorized dashboard.
              </Text>
            </View>

            {/* Error Message Banner */}
            {error && (
              <View style={styles.errorBanner}>
                <View style={styles.errorIconBox}>
                  <Text style={styles.errorIcon}>⚠️</Text>
                </View>
                <View style={styles.errorContent}>
                  <Text style={styles.errorTitle}>Authentication Error</Text>
                  <Text style={styles.errorText}>{error}</Text>
                </View>
                <TouchableOpacity
                  onPress={clearError}
                  style={styles.errorDismiss}
                  accessibilityRole="button"
                  accessibilityLabel="Dismiss error"
                >
                  <Text style={styles.errorDismissText}>✕</Text>
                </TouchableOpacity>
              </View>
            )}

            {/* Google Sign-In Button */}
            <GoogleLoginButton
              onPress={handleGoogleSignIn}
              isLoading={isLoading}
              disabled={isLoading}
              title={isLoading ? 'Signing in...' : 'Sign in with Google'}
              style={styles.googleButton}
            />

            {/* Supporting Text */}
            <View style={styles.supportingTextContainer}>
              <View style={styles.lockIconBox}>
                <Text style={styles.lockIcon}>🔒</Text>
              </View>
              <Text style={styles.supportingText}>
                Only authorized{' '}
                <Text style={styles.highlightDomain}>@{AUTHORIZED_DOMAIN}</Text> accounts can access this application.
              </Text>
            </View>

            {/* Security Notice */}
            <View style={styles.securityNotice}>
              <Text style={styles.securityNoticeTitle}>Enterprise Identity Protection</Text>
              <Text style={styles.securityNoticeBody}>
                Accounts from external domains (including personal @gmail.com or other organizations) will be automatically rejected.
              </Text>
            </View>

            {/* Development-Only Firebase Auth Emulator Controls */}
            {IS_AUTH_EMULATOR_ENABLED && (
              <View style={styles.emulatorContainer}>
                <View style={styles.emulatorHeader}>
                  <Text style={styles.emulatorBadge}>DEVELOPMENT TESTING</Text>
                  <Text style={styles.emulatorSubtitle}>
                    Firebase Auth Emulator (localhost:9099)
                  </Text>
                </View>

                <TouchableOpacity
                  onPress={() =>
                    handleEmulatorSignIn(`employee@${AUTHORIZED_DOMAIN}`, 'Authorized Employee')
                  }
                  disabled={isLoading}
                  accessibilityRole="button"
                  accessibilityLabel={`Test authorized employee@${AUTHORIZED_DOMAIN} account`}
                  style={[
                    styles.emulatorButton,
                    styles.emulatorButtonSuccess,
                    isLoading && styles.emulatorButtonDisabled,
                  ]}
                  activeOpacity={0.8}
                >
                  <Text style={styles.emulatorButtonSuccessText}>
                    ✓ Test Authorized: employee@{AUTHORIZED_DOMAIN}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() =>
                    handleEmulatorSignIn('employee@gmail.com', 'External Gmail User')
                  }
                  disabled={isLoading}
                  accessibilityRole="button"
                  accessibilityLabel="Test unauthorized employee@gmail.com account"
                  style={[
                    styles.emulatorButton,
                    styles.emulatorButtonDanger,
                    isLoading && styles.emulatorButtonDisabled,
                  ]}
                  activeOpacity={0.8}
                >
                  <Text style={styles.emulatorButtonDangerText}>
                    ✕ Test Unauthorized: employee@gmail.com
                  </Text>
                </TouchableOpacity>
              </View>
            )}
          </Card>

          {/* Return to Landing Page */}
          <View style={styles.footerSection}>
            <TouchableOpacity
              onPress={() => router.replace('/')}
              accessibilityRole="button"
              accessibilityLabel="Return to landing page"
              style={styles.backLink}
              activeOpacity={0.7}
            >
              <Text style={styles.backLinkText}>← Back to Home</Text>
            </TouchableOpacity>

            <Text style={styles.copyrightText}>
              HBPLUS Fitness & Health Corp. • Secure Identity Gateway
            </Text>
          </View>
        </ResponsiveContainer>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingVertical: spacing.xl,
  },
  container: {
    justifyContent: 'center',
  },
  brandSection: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  welcomeHeading: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.primaryDark,
    textAlign: 'center',
    marginTop: spacing.md,
    letterSpacing: -0.5,
  },
  welcomeSubtitle: {
    fontSize: 15,
    lineHeight: 22,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.xs + 2,
    paddingHorizontal: spacing.sm,
  },
  loginCard: {
    padding: spacing.xl,
    backgroundColor: colors.white,
    borderColor: '#E2E8F0',
    shadowColor: colors.primaryDark,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
  },
  cardHeaderArea: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  corporateBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: borderRadius.full,
    marginBottom: spacing.sm,
    gap: 6,
  },
  greenPulse: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: colors.primaryLight,
  },
  corporateBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.primary,
    letterSpacing: 0.3,
  },
  cardInstructions: {
    fontSize: 13,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 18,
  },
  errorBanner: {
    flexDirection: 'row',
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FCA5A5',
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  errorIconBox: {
    marginTop: 1,
  },
  errorIcon: {
    fontSize: 14,
  },
  errorContent: {
    flex: 1,
  },
  errorTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.danger,
    marginBottom: 2,
  },
  errorText: {
    fontSize: 12,
    color: '#991B1B',
    lineHeight: 17,
  },
  errorDismiss: {
    padding: 2,
  },
  errorDismissText: {
    fontSize: 14,
    color: '#991B1B',
    fontWeight: '600',
  },
  googleButton: {
    marginTop: spacing.xs,
    marginBottom: spacing.md,
  },
  supportingTextContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#EDF2F7',
    borderRadius: borderRadius.md,
    padding: spacing.md,
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  lockIconBox: {
    marginTop: 1,
  },
  lockIcon: {
    fontSize: 13,
  },
  supportingText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 18,
    color: colors.textSecondary,
  },
  highlightDomain: {
    fontWeight: '700',
    color: colors.primary,
  },
  securityNotice: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: borderRadius.sm,
    padding: spacing.sm + 2,
  },
  securityNoticeTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 2,
  },
  securityNoticeBody: {
    fontSize: 11,
    color: colors.textSecondary,
    lineHeight: 15,
  },
  footerSection: {
    alignItems: 'center',
    marginTop: spacing.xl,
    gap: spacing.md,
  },
  backLink: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    ...Platform.select({
      web: {
        cursor: 'pointer',
      },
    }),
  },
  backLinkText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.primaryLight,
  },
  copyrightText: {
    fontSize: 11,
    color: colors.textMuted,
    textAlign: 'center',
  },
  emulatorContainer: {
    marginTop: spacing.md,
    padding: spacing.md,
    backgroundColor: '#FFFBEB',
    borderWidth: 1,
    borderColor: '#FDE68A',
    borderRadius: borderRadius.md,
    gap: spacing.xs + 2,
  },
  emulatorHeader: {
    marginBottom: 4,
  },
  emulatorBadge: {
    fontSize: 10,
    fontWeight: '800',
    color: '#92400E',
    letterSpacing: 0.8,
  },
  emulatorSubtitle: {
    fontSize: 11,
    color: '#B45309',
    marginTop: 1,
  },
  emulatorButton: {
    height: 40,
    borderRadius: borderRadius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.sm,
    borderWidth: 1,
    ...Platform.select({
      web: {
        cursor: 'pointer',
      },
    }),
  },
  emulatorButtonSuccess: {
    backgroundColor: '#ECFDF5',
    borderColor: '#A7F3D0',
  },
  emulatorButtonDanger: {
    backgroundColor: '#FEF2F2',
    borderColor: '#FECACA',
  },
  emulatorButtonDisabled: {
    opacity: 0.6,
  },
  emulatorButtonSuccessText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#065F46',
  },
  emulatorButtonDangerText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#991B1B',
  },
});
