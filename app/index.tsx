import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  BrandLogo,
  Button,
  Card,
  ResponsiveContainer,
} from '../src/components';
import { colors, spacing, borderRadius } from '../src/config/theme';
import { getPlatformName } from '../src/utils';

export default function LandingScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <ResponsiveContainer maxWidth={580} style={styles.container}>
          {/* Brand Header */}
          <View style={styles.brandContainer}>
            <BrandLogo size="lg" showSubtitle={false} />
            <Text style={styles.mainTitle}>HBPLUS Authentication</Text>
            <Text style={styles.tagline}>
              Enterprise cross-platform single sign-on authentication portal for authorized @hbplus.fit accounts.
            </Text>
          </View>

          {/* Platform Status Badge */}
          <View style={styles.badgeRow}>
            <View style={styles.platformBadge}>
              <View style={styles.statusDot} />
              <Text style={styles.platformBadgeText}>
                Environment: {getPlatformName()}
              </Text>
            </View>
            <View style={styles.versionBadge}>
              <Text style={styles.versionBadgeText}>Phase 2: Frontend UI</Text>
            </View>
          </View>

          {/* Architecture Card */}
          <Card style={styles.cardSpacing}>
            <Text style={styles.cardHeader}>Phase 2 Implementation Overview</Text>
            <Text style={styles.cardBody}>
              Complete frontend UI layout, corporate design system, responsive desktop sidebar, mobile navigation, and Google Sign-In presentation.
            </Text>

            <View style={styles.featureGrid}>
              <View style={styles.featureItem}>
                <Text style={styles.featureBullet}>✓</Text>
                <Text style={styles.featureText}>Corporate Login & Google SSO Button</Text>
              </View>
              <View style={styles.featureItem}>
                <Text style={styles.featureBullet}>✓</Text>
                <Text style={styles.featureText}>Responsive Desktop Sidebar & Mobile Menu</Text>
              </View>
              <View style={styles.featureItem}>
                <Text style={styles.featureBullet}>✓</Text>
                <Text style={styles.featureText}>User Profile Card & Account Details</Text>
              </View>
              <View style={styles.featureItem}>
                <Text style={styles.featureBullet}>✓</Text>
                <Text style={styles.featureText}>Cross-Platform UI (Web, Android, iOS)</Text>
              </View>
            </View>
          </Card>

          {/* Actions */}
          <View style={styles.actionsContainer}>
            <Button
              title="Proceed to Login Screen →"
              onPress={() => router.push('/login')}
              variant="primary"
            />
            <Button
              title="Preview Dashboard UI"
              onPress={() => router.push('/dashboard')}
              variant="outline"
              style={styles.secondaryButton}
            />
          </View>

          {/* Notice footer */}
          <Text style={styles.footerNote}>
            HBPLUS Secure Identity Platform • Phase 2 Frontend Preview
          </Text>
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
  brandContainer: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  mainTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.primaryDark,
    textAlign: 'center',
    marginTop: spacing.md,
    letterSpacing: -0.5,
  },
  tagline: {
    fontSize: 15,
    lineHeight: 22,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  badgeRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.lg,
    flexWrap: 'wrap',
  },
  platformBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E0F2FE',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primaryLight,
    marginRight: 6,
  },
  platformBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.primary,
  },
  versionBadge: {
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
  },
  versionBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.primaryLight,
  },
  cardSpacing: {
    marginBottom: spacing.xl,
    backgroundColor: colors.white,
    borderColor: '#E2E8F0',
  },
  cardHeader: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  cardBody: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  featureGrid: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.md,
    gap: spacing.sm,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  featureBullet: {
    color: colors.success,
    fontWeight: '700',
    marginRight: 8,
    fontSize: 14,
  },
  featureText: {
    fontSize: 13,
    color: colors.textPrimary,
    fontWeight: '500',
  },
  actionsContainer: {
    marginBottom: spacing.xl,
  },
  secondaryButton: {
    marginTop: spacing.sm,
  },
  footerNote: {
    textAlign: 'center',
    fontSize: 12,
    color: colors.textMuted,
    fontWeight: '500',
  },
});
