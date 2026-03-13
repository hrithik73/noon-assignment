import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSequence,
  withTiming,
  withSpring,
  interpolate,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import {
  useCartStore,
  selectItemCount,
  selectBounceKey,
} from '~/store/cart-store';
import { colors, radii, sizes, spacing, typography } from '~/design-system';

export function CartBadge() {
  const itemCount = useCartStore(selectItemCount);
  const bounceKey = useCartStore(selectBounceKey);
  const scale = useSharedValue(1);
  const badgeScale = useSharedValue(0);

  useEffect(() => {
    if (bounceKey > 0) {
      scale.set(
        withSequence(
          withTiming(1.25, { duration: 100 }),
          withSpring(1, { damping: 6, stiffness: 300 }),
        ),
      );
    }
  }, [bounceKey, scale]);

  useEffect(() => {
    if (itemCount > 0) {
      badgeScale.set(withSpring(1, { damping: 12, stiffness: 400 }));
    } else {
      badgeScale.set(withTiming(0, { duration: 150 }));
    }
  }, [itemCount, badgeScale]);

  const iconAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.get() }],
  }));

  const badgeAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: badgeScale.get() }],
    opacity: interpolate(badgeScale.get(), [0, 1], [0, 1]),
  }));

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.iconContainer, iconAnimatedStyle]}>
        <Ionicons name='cart' size={sizes.iconMd} color={colors.textPrimary} />
        {itemCount > 0 ? (
          <Animated.View style={[styles.badge, badgeAnimatedStyle]}>
            <Text style={styles.badgeText}>
              {itemCount > 99 ? '99+' : itemCount}
            </Text>
          </Animated.View>
        ) : null}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    // Extra padding gives the badge dot room to overflow without clipping.
    // iOS 26 liquid-glass header buttons supply their own outer margin,
    // so we don't add marginRight here.
    padding: spacing[6],
  },
  iconContainer: {
    width: sizes.iconButton,
    height: sizes.iconButton,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'visible',
  },
  badge: {
    position: 'absolute',
    top: -spacing[2],
    right: -spacing[2],
    minWidth: sizes.badge,
    height: sizes.badge,
    borderRadius: radii.sm,
    backgroundColor: colors.accentDanger,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing[4],
  },
  badgeText: {
    ...typography.captionStrong,
    color: colors.textInverse,
  },
});
