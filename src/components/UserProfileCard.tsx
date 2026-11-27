import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { Card } from './Card';
import { colors, spacing, borderRadius } from '../config/theme';
import { User } from '../types';
import { MOCK_ACCOUNT_DETAILS } from '../config/mockData';

interface UserProfileCardProps {
  user: User | null;
  onLogout: () => void;
}

export const UserProfileCard: React.FC<UserProfileCardProps> = ({ user, onLogout }) => {
  const initials = user?.displayName
    ? user.displayName
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    : 'HB';

  return (
    <View style={styles.container}>
      {/* Profile Summary Card */}
      <Card style={styles.profileHeaderCard}>
        <View style={styles.profileTopRow}>
          <View style={styles.avatarWrapper}>
            <View style={styles.avatarLarge}>
              <Text style={styles.avatarLargeText}>{initials}</Text>
            </View>
            <View style={styles.onlineBadge} />
          </View>

          <View style={styles.profileTextInfo}>
            <View style={styles.nameRow}>
              <Text style={styles.displayName}>
                {user?.displayName || 'Alex Morgan'}
              </Text>
              <View
                style={[
                  styles.roleBadge,
                  user?.role === 'Admin' ? styles.roleBadgeAdmin : styles.roleBadgeUser,
                ]}
              >
                <Text
                  style={
                    user?.role === 'Admin'
                      ? styles.roleBadgeAdminText
                      : styles.roleBadgeUserText
                  }
                >
                  {user?.role || 'User'}
                </Text>
              </View>
            </View>

            <Text style={styles.emailText}>
              {user?.email || 'alex.morgan@hbplus.fit'}
            </Text>

            <Text style={styles.deptText}>
              {user?.department || 'Digital Infrastructure & Security'} • {user?.organization || 'HBPLUS Inc.'}
            </Text>
          </View>
        </View>

        <View style={styles.quickStatsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Last Active</Text>
            <Text style={styles.statValue}>{user?.lastLogin || 'Just now'}</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Account Status</Text>
            <Text style={[styles.statValue, { color: colors.success }]}>
              Verified Staff
            </Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Identity Mode</Text>
            <Text style={styles.statValue}>Google Workspace</Text>
          </View>
        </View>
      </Card>

      {/* Account Details Information Card */}
      <Card style={styles.detailsCard}>
        <View style={styles.detailsHeader}>
          <Text style={styles.detailsTitle}>Enterprise Account Information</Text>
          <View style={styles.pillContainer}>
            <Text style={styles.pillText}>Google SSO Ready</Text>
          </View>
        </View>

        <View style={styles.infoList}>
          {MOCK_ACCOUNT_DETAILS.map((detail, index) => (
            <View
              key={index}
              style={[
                styles.infoRow,
                index === MOCK_ACCOUNT_DETAILS.length - 1 && styles.infoRowLast,
              ]}
            >
              <Text style={styles.infoLabel}>{detail.label}</Text>
              <Text
                style={[
                  styles.infoValue,
                  detail.highlight && styles.infoValueHighlight,
                ]}
              >
                {detail.value}
              </Text>
            </View>
          ))}
        </View>
      </Card>

      {/* Notice Banner */}
      <View style={styles.demoNoticeCard}>
        <View style={styles.noticeIconBox}>
          <Text style={styles.noticeIcon}>ℹ</Text>
        </View>
        <View style={styles.noticeContent}>
          <Text style={styles.noticeTitle}>Phase 2 Frontend UI Demonstration</Text>
          <Text style={styles.noticeDescription}>
            This screen displays mock identity state. Real Google OAuth and Firebase Authentication token exchange will be connected in Phase 3.
          </Text>
        </View>
      </View>

      {/* Sign Out Action Button */}
      <TouchableOpacity
        onPress={onLogout}
        accessibilityRole="button"
        accessibilityLabel="Sign out of HBPLUS"
        style={styles.actionLogoutButton}
        activeOpacity={0.8}
      >
        <Text style={styles.actionLogoutText}>Sign Out of HBPLUS</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  profileHeaderCard: {
    marginBottom: spacing.lg,
    padding: spacing.xl,
  },
  profileTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    flexWrap: 'wrap',
  },
  avatarWrapper: {
    position: 'relative',
  },
  avatarLarge: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: colors.primaryDark,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#E2E8F0',
  },
  avatarLargeText: {
    color: colors.white,
    fontSize: 24,
    fontWeight: '800',
  },
  onlineBadge: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.success,
    borderWidth: 2.5,
    borderColor: colors.white,
  },
  profileTextInfo: {
    flex: 1,
    minWidth: 220,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    flexWrap: 'wrap',
    marginBottom: 4,
  },
  displayName: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.textPrimary,
    letterSpacing: -0.3,
  },
  roleBadge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: borderRadius.full,
  },
  roleBadgeAdmin: {
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
  roleBadgeUser: {
    backgroundColor: '#F1F5F9',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  roleBadgeAdminText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.primaryLight,
    textTransform: 'uppercase',
  },
  roleBadgeUserText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.textSecondary,
    textTransform: 'uppercase',
  },
  emailText: {
    fontSize: 14,
    color: colors.textSecondary,
    fontWeight: '500',
    marginBottom: 4,
  },
  deptText: {
    fontSize: 12,
    color: colors.textMuted,
    fontWeight: '400',
  },
  quickStatsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    marginTop: spacing.xl,
    paddingTop: spacing.lg,
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  statBox: {
    alignItems: 'center',
  },
  statDivider: {
    width: 1,
    height: 28,
    backgroundColor: colors.border,
  },
  statLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  statValue: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  detailsCard: {
    marginBottom: spacing.lg,
    padding: spacing.xl,
  },
  detailsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  detailsTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  pillContainer: {
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: borderRadius.full,
  },
  pillText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.success,
  },
  infoList: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  infoRowLast: {
    borderBottomWidth: 0,
  },
  infoLabel: {
    fontSize: 13,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  infoValue: {
    fontSize: 13,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  infoValueHighlight: {
    color: colors.primary,
    fontWeight: '700',
  },
  demoNoticeCard: {
    flexDirection: 'row',
    backgroundColor: '#EFF6FF',
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: '#DBEAFE',
    padding: spacing.md,
    marginBottom: spacing.xl,
    gap: spacing.md,
    alignItems: 'center',
  },
  noticeIconBox: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  noticeIcon: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '700',
  },
  noticeContent: {
    flex: 1,
  },
  noticeTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.primary,
    marginBottom: 2,
  },
  noticeDescription: {
    fontSize: 12,
    color: colors.textSecondary,
    lineHeight: 18,
  },
  actionLogoutButton: {
    height: 48,
    backgroundColor: colors.white,
    borderRadius: borderRadius.md,
    borderWidth: 1.5,
    borderColor: '#FCA5A5',
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      web: {
        cursor: 'pointer',
      },
    }),
  },
  actionLogoutText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.danger,
  },
});
