import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Platform,
} from 'react-native';
import { colors, spacing, borderRadius } from '../config/theme';
import { MOCK_SIDEBAR_ITEMS, NavigationItem } from '../config/mockData';
import { User } from '../types';
import { AUTHORIZED_DOMAIN } from '../utils/validation';

interface SidebarProps {
  user: User | null;
  activeItem?: string;
  onSelectItem?: (item: NavigationItem) => void;
  onLogout: () => void;
  isMobileDrawer?: boolean;
  onCloseMobileDrawer?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  user,
  activeItem = 'dashboard',
  onSelectItem,
  onLogout,
  isMobileDrawer = false,
  onCloseMobileDrawer,
}) => {
  const initials = user?.displayName
    ? user.displayName
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    : user?.email
    ? user.email[0].toUpperCase()
    : 'HB';

  return (
    <View
      style={[
        styles.container,
        isMobileDrawer ? styles.mobileDrawerContainer : styles.desktopContainer,
      ]}
    >
      {/* Mobile Drawer Header */}
      {isMobileDrawer && (
        <View style={styles.mobileDrawerHeader}>
          <Text style={styles.drawerTitle}>Navigation Menu</Text>
          {onCloseMobileDrawer && (
            <TouchableOpacity
              onPress={onCloseMobileDrawer}
              style={styles.closeButton}
              accessibilityRole="button"
              accessibilityLabel="Close navigation menu"
            >
              <Text style={styles.closeButtonText}>✕</Text>
            </TouchableOpacity>
          )}
        </View>
      )}

      {/* Navigation Links */}
      <ScrollView
        style={styles.navList}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.navContent}
      >
        <Text style={styles.sectionHeading}>MAIN PORTAL</Text>
        {MOCK_SIDEBAR_ITEMS.map((item) => {
          const isActive = item.id === activeItem;
          return (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.7}
              onPress={() => {
                if (onSelectItem) onSelectItem(item);
                if (isMobileDrawer && onCloseMobileDrawer) onCloseMobileDrawer();
              }}
              accessibilityRole="button"
              accessibilityLabel={item.label}
              accessibilityState={{ selected: isActive }}
              style={[styles.navItem, isActive && styles.navItemActive]}
            >
              <View style={styles.navItemLeft}>
                <View
                  style={[
                    styles.iconBullet,
                    isActive && styles.iconBulletActive,
                  ]}
                />
                <Text
                  style={[
                    styles.navItemText,
                    isActive && styles.navItemTextActive,
                  ]}
                >
                  {item.label}
                </Text>
              </View>

              {item.badge && (
                <View style={styles.badgeContainer}>
                  <Text style={styles.badgeText}>{item.badge}</Text>
                </View>
              )}
            </TouchableOpacity>
          );
        })}

        <View style={styles.divider} />

        <Text style={styles.sectionHeading}>ORGANIZATION</Text>
        <View style={styles.orgInfoBox}>
          <Text style={styles.orgName}>{user?.organization || 'HBPLUS Fitness & Health'}</Text>
          <Text style={styles.orgDomain}>Domain: {user?.domain || AUTHORIZED_DOMAIN}</Text>
        </View>
      </ScrollView>

      {/* User Section at Bottom */}
      <View style={styles.bottomSection}>
        <View style={styles.userProfileRow}>
          <View style={styles.avatar}>
            {user?.photoURL ? (
              <Image source={{ uri: user.photoURL }} style={styles.avatarImage} />
            ) : (
              <Text style={styles.avatarText}>{initials}</Text>
            )}
          </View>
          <View style={styles.userDetails}>
            <Text style={styles.userName} numberOfLines={1}>
              {user?.displayName || 'HBPLUS Staff'}
            </Text>
            <Text style={styles.userEmail} numberOfLines={1}>
              {user?.email || `user@${AUTHORIZED_DOMAIN}`}
            </Text>
            <View style={styles.roleContainer}>
              <View style={styles.roleDot} />
              <Text style={styles.roleText}>{user?.role || 'User'} Access</Text>
            </View>
          </View>
        </View>

        <TouchableOpacity
          onPress={onLogout}
          accessibilityRole="button"
          accessibilityLabel="Sign out of account"
          style={styles.logoutButton}
          activeOpacity={0.8}
        >
          <Text style={styles.logoutText}>Sign Out</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.card,
    borderRightWidth: 1,
    borderRightColor: colors.border,
    justifyContent: 'space-between',
  },
  desktopContainer: {
    width: 260,
    height: '100%',
  },
  mobileDrawerContainer: {
    width: '100%',
    height: '100%',
  },
  mobileDrawerHeader: {
    height: 56,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
  },
  drawerTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  closeButton: {
    padding: spacing.xs,
  },
  closeButtonText: {
    fontSize: 18,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  navList: {
    flex: 1,
  },
  navContent: {
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.md,
  },
  sectionHeading: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.textMuted,
    letterSpacing: 1.2,
    marginBottom: spacing.sm,
    paddingHorizontal: spacing.sm,
  },
  navItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.md,
    marginBottom: 4,
    ...Platform.select({
      web: {
        cursor: 'pointer',
      },
    }),
  },
  navItemActive: {
    backgroundColor: '#EFF6FF',
  },
  navItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm + 2,
  },
  iconBullet: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.border,
  },
  iconBulletActive: {
    backgroundColor: colors.primaryLight,
  },
  navItemText: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.textSecondary,
  },
  navItemTextActive: {
    fontWeight: '700',
    color: colors.primary,
  },
  badgeContainer: {
    backgroundColor: '#E2E8F0',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: borderRadius.full,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.md,
    marginHorizontal: spacing.xs,
  },
  orgInfoBox: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginTop: spacing.xs,
  },
  orgName: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  orgDomain: {
    fontSize: 11,
    color: colors.primaryLight,
    marginTop: 2,
    fontWeight: '600',
  },
  bottomSection: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    padding: spacing.md,
    backgroundColor: '#FAFBFD',
  },
  userProfileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  avatarImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  avatarText: {
    color: colors.white,
    fontWeight: '700',
    fontSize: 14,
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  userEmail: {
    fontSize: 11,
    color: colors.textSecondary,
  },
  roleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
    gap: 4,
  },
  roleDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.success,
  },
  roleText: {
    fontSize: 10,
    fontWeight: '600',
    color: colors.success,
    textTransform: 'uppercase',
  },
  logoutButton: {
    height: 38,
    backgroundColor: '#FEE2E2',
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#FECACA',
    ...Platform.select({
      web: {
        cursor: 'pointer',
      },
    }),
  },
  logoutText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.danger,
  },
});
