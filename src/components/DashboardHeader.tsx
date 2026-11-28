import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
  Platform,
} from 'react-native';
import { BrandLogo } from './BrandLogo';
import { colors, spacing, borderRadius } from '../config/theme';
import { User } from '../types';
import { AUTHORIZED_DOMAIN } from '../utils/validation';

interface DashboardHeaderProps {
  user: User | null;
  onMenuToggle?: () => void;
  isMobileMenuOpen?: boolean;
}

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  user,
  onMenuToggle,
  isMobileMenuOpen = false,
}) => {
  const { width } = useWindowDimensions();
  const isMobile = width < 1024;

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
    <View style={styles.headerContainer}>
      <View style={styles.leftSection}>
        {isMobile && onMenuToggle && (
          <TouchableOpacity
            onPress={onMenuToggle}
            accessibilityRole="button"
            accessibilityLabel={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            style={styles.menuButton}
            activeOpacity={0.7}
          >
            <View style={styles.hamburgerIcon}>
              <View
                style={[
                  styles.hamburgerLine,
                  isMobileMenuOpen && styles.hamburgerLineRotateTop,
                ]}
              />
              <View
                style={[
                  styles.hamburgerLine,
                  isMobileMenuOpen && styles.hamburgerLineHide,
                ]}
              />
              <View
                style={[
                  styles.hamburgerLine,
                  isMobileMenuOpen && styles.hamburgerLineRotateBottom,
                ]}
              />
            </View>
          </TouchableOpacity>
        )}

        <View style={styles.brandWrapper}>
          <BrandLogo size="sm" showSubtitle={false} />
          <View style={styles.brandTextGroup}>
            <Text style={styles.brandName}>HBPLUS</Text>
            <Text style={styles.appTitle}>AUTHENTICATION PORTAL</Text>
          </View>
        </View>
      </View>

      <View style={styles.rightSection}>
        {!isMobile && (
          <View style={styles.userPill}>
            <View style={styles.avatarCircle}>
              {user?.photoURL ? (
                <Image
                  source={{ uri: user.photoURL }}
                  style={styles.avatarPhoto}
                />
              ) : (
                <Text style={styles.avatarInitials}>{initials}</Text>
              )}
            </View>
            <View style={styles.userInfo}>
              <Text style={styles.userName} numberOfLines={1}>
                {user?.displayName || 'HBPLUS Team Member'}
              </Text>
              <Text style={styles.userEmail} numberOfLines={1}>
                {user?.email || `user@${AUTHORIZED_DOMAIN}`}
              </Text>
            </View>
            <View style={styles.roleTag}>
              <Text style={styles.roleText}>{user?.role || 'User'}</Text>
            </View>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    height: 70,
    backgroundColor: colors.card,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    zIndex: 10,
    ...Platform.select({
      web: {
        position: 'sticky' as unknown as undefined,
        top: 0,
      },
    }),
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  menuButton: {
    padding: spacing.xs,
    borderRadius: borderRadius.sm,
    backgroundColor: '#F1F5F9',
  },
  hamburgerIcon: {
    width: 22,
    height: 18,
    justifyContent: 'space-between',
  },
  hamburgerLine: {
    width: 22,
    height: 2.5,
    backgroundColor: colors.textPrimary,
    borderRadius: 2,
  },
  hamburgerLineHide: {
    opacity: 0,
  },
  hamburgerLineRotateTop: {
    transform: [{ translateY: 7.5 }, { rotate: '45deg' }],
  },
  hamburgerLineRotateBottom: {
    transform: [{ translateY: -7.5 }, { rotate: '-45deg' }],
  },
  brandWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  brandTextGroup: {
    justifyContent: 'center',
  },
  brandName: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.primaryDark,
    letterSpacing: 1,
  },
  appTitle: {
    fontSize: 9,
    fontWeight: '700',
    color: colors.primaryLight,
    letterSpacing: 1.5,
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.full,
    paddingVertical: 5,
    paddingLeft: 6,
    paddingRight: spacing.md,
    gap: spacing.sm,
  },
  avatarCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  avatarPhoto: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  avatarInitials: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '700',
  },
  userInfo: {
    maxWidth: 160,
  },
  userName: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  userEmail: {
    fontSize: 11,
    color: colors.textSecondary,
  },
  roleTag: {
    backgroundColor: '#E0F2FE',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: borderRadius.full,
    marginLeft: spacing.xs,
  },
  roleText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.primary,
  },
});
