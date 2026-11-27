import React from 'react';
import { View, StyleSheet, useWindowDimensions, ViewStyle } from 'react-native';
import { spacing } from '../config/theme';

interface ResponsiveContainerProps {
  children: React.ReactNode;
  maxWidth?: number;
  style?: ViewStyle;
}

export const ResponsiveContainer: React.FC<ResponsiveContainerProps> = ({
  children,
  maxWidth = 1200,
  style,
}) => {
  const { width } = useWindowDimensions();

  const isMobile = width < 768;
  const isTablet = width >= 768 && width < 1024;

  const getPaddingHorizontal = () => {
    if (isMobile) return spacing.md;
    if (isTablet) return spacing.lg;
    return spacing.xl;
  };

  return (
    <View
      style={[
        styles.container,
        {
          maxWidth,
          paddingHorizontal: getPaddingHorizontal(),
        },
        style,
      ]}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignSelf: 'center',
  },
});
