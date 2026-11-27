import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, borderRadius } from '../config/theme';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 'md', showSubtitle = true }) => {
  const getBadgeDimensions = () => {
    switch (size) {
      case 'sm':
        return { width: 44, height: 44, fontSize: 18, radius: borderRadius.sm };
      case 'lg':
        return { width: 88, height: 88, fontSize: 36, radius: borderRadius.lg };
      case 'md':
      default:
        return { width: 64, height: 64, fontSize: 26, radius: borderRadius.md };
    }
  };

  const dim = getBadgeDimensions();

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.badge,
          {
            width: dim.width,
            height: dim.height,
            borderRadius: dim.radius,
          },
        ]}
      >
        <Text style={[styles.badgeText, { fontSize: dim.fontSize }]}>HB</Text>
        <View style={styles.plusContainer}>
          <Text style={[styles.plusText, { fontSize: dim.fontSize * 0.75 }]}>+</Text>
        </View>
      </View>
      {showSubtitle && (
        <View style={styles.textContainer}>
          <Text style={styles.brandTitle}>HBPLUS</Text>
          <Text style={styles.brandTag}>AUTHENTICATION</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.primaryDark,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 6,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  badgeText: {
    color: colors.white,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  plusContainer: {
    marginLeft: 1,
  },
  plusText: {
    color: colors.accent,
    fontWeight: '900',
  },
  textContainer: {
    marginTop: 12,
    alignItems: 'center',
  },
  brandTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.textPrimary,
    letterSpacing: 2,
  },
  brandTag: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.primaryLight,
    letterSpacing: 3,
    marginTop: 2,
  },
});
