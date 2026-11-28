import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  useWindowDimensions,
  Modal,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  DashboardHeader,
  Sidebar,
  UserProfileCard,
  ResponsiveContainer,
} from '../src/components';
import { colors, spacing, borderRadius } from '../src/config/theme';
import { useAuth } from '../src/context';
import { NavigationItem } from '../src/config/mockData';

export default function DashboardScreen() {
  const router = useRouter();
  const { user, signOut, isAuthenticated, isInitialLoading } = useAuth();
  const { width } = useWindowDimensions();

  const isDesktop = width >= 1024;
  const [activeItem, setActiveItem] = useState('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Defense-in-depth: redirect unauthenticated users away from dashboard
  useEffect(() => {
    if (!isInitialLoading && !isAuthenticated) {
      router.replace('/login');
    }
  }, [isInitialLoading, isAuthenticated]);

  const handleLogout = async () => {
    await signOut();
    router.replace('/login');
  };

  const handleSelectNavItem = (item: NavigationItem) => {
    setActiveItem(item.id);
  };

  if (isInitialLoading || !isAuthenticated || !user) {
    return (
      <SafeAreaView style={styles.loadingSafeArea}>
        <ActivityIndicator size="large" color={colors.primary} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom', 'left', 'right']}>
      {/* Top Application Header */}
      <DashboardHeader
        user={user}
        onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        isMobileMenuOpen={isMobileMenuOpen}
      />

      {/* Main Workspace Layout */}
      <View style={styles.mainLayout}>
        {/* Desktop Sidebar */}
        {isDesktop && (
          <Sidebar
            user={user}
            activeItem={activeItem}
            onSelectItem={handleSelectNavItem}
            onLogout={handleLogout}
          />
        )}

        {/* Mobile / Tablet Drawer Menu */}
        {!isDesktop && (
          <Modal
            visible={isMobileMenuOpen}
            animationType="slide"
            transparent={false}
            onRequestClose={() => setIsMobileMenuOpen(false)}
          >
            <SafeAreaView style={styles.drawerModalSafeArea}>
              <Sidebar
                user={user}
                activeItem={activeItem}
                onSelectItem={handleSelectNavItem}
                onLogout={handleLogout}
                isMobileDrawer={true}
                onCloseMobileDrawer={() => setIsMobileMenuOpen(false)}
              />
            </SafeAreaView>
          </Modal>
        )}

        {/* Scrollable Content View */}
        <ScrollView
          style={styles.contentScrollView}
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
        >
          <ResponsiveContainer maxWidth={960}>
            {/* Welcome Greeting Banner */}
            <View style={styles.welcomeBanner}>
              <View style={styles.welcomeTextGroup}>
                <Text style={styles.greetingHeading}>
                  Welcome back, {user?.displayName || 'HBPLUS Team Member'}
                </Text>
                <Text style={styles.greetingSubtext}>
                  You are authenticated via corporate Google Workspace single sign-on.
                </Text>
              </View>

              <View style={styles.ssoBadge}>
                <View style={styles.greenPulse} />
                <Text style={styles.ssoBadgeText}>Authorized Session</Text>
              </View>
            </View>

            {/* User Profile Section & Account Information */}
            <UserProfileCard user={user} onLogout={handleLogout} />
          </ResponsiveContainer>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  loadingSafeArea: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
  },
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  drawerModalSafeArea: {
    flex: 1,
    backgroundColor: colors.card,
  },
  mainLayout: {
    flex: 1,
    flexDirection: 'row',
  },
  contentScrollView: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  contentContainer: {
    paddingVertical: spacing.xl,
    paddingBottom: spacing.xxl,
  },
  welcomeBanner: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.lg,
    padding: spacing.xl,
    marginBottom: spacing.xl,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: spacing.md,
    shadowColor: colors.primaryDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  welcomeTextGroup: {
    flex: 1,
    minWidth: 260,
  },
  greetingHeading: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.primaryDark,
    letterSpacing: -0.5,
    marginBottom: 4,
  },
  greetingSubtext: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  ssoBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ECFDF5',
    borderWidth: 1,
    borderColor: '#A7F3D0',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: borderRadius.full,
    gap: 6,
  },
  greenPulse: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.success,
  },
  ssoBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.success,
    letterSpacing: 0.2,
  },
});
