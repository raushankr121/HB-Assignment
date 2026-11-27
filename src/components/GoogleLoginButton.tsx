import React from 'react';
import {
  TouchableOpacity,
  Text,
  Image,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
  Platform,
  View,
} from 'react-native';
import { colors, borderRadius, spacing } from '../config/theme';

interface GoogleLoginButtonProps {
  onPress: () => void;
  title?: string;
  isLoading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const GoogleLoginButton: React.FC<GoogleLoginButtonProps> = ({
  onPress,
  title = 'Sign in with Google',
  isLoading = false,
  disabled = false,
  style,
  textStyle,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      disabled={disabled || isLoading}
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ disabled: disabled || isLoading, busy: isLoading }}
      style={[
        styles.container,
        (disabled || isLoading) && styles.disabled,
        Platform.OS === 'web' &&
          ({
            cursor: disabled || isLoading ? 'not-allowed' : 'pointer',
            transition: 'all 0.2s ease',
          } as unknown as ViewStyle),
        style,
      ]}
    >
      {isLoading ? (
        <View style={styles.loadingWrapper}>
          <ActivityIndicator size="small" color={colors.primary} />
          <Text style={[styles.buttonText, styles.loadingText, textStyle]}>
            Connecting to Google...
          </Text>
        </View>
      ) : (
        <View style={styles.contentWrapper}>
          <View style={styles.iconContainer}>
            <Image
              source={require('../../assets/google-icon.png')}
              style={styles.googleIcon}
              resizeMode="contain"
            />
          </View>
          <Text style={[styles.buttonText, textStyle]}>{title}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 50,
    backgroundColor: colors.white,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: '#D8DEE4',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
    marginVertical: spacing.xs,
    shadowColor: colors.primaryDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  disabled: {
    opacity: 0.65,
  },
  contentWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  iconContainer: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm + 2,
  },
  googleIcon: {
    width: 20,
    height: 20,
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#3C4043',
    letterSpacing: 0.2,
  },
  loadingText: {
    color: colors.textSecondary,
    fontSize: 14,
  },
});
