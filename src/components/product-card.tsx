import { memo, useCallback, useMemo } from 'react';
import { StyleSheet, Text, View, Dimensions } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolate,
  runOnJS,
  SharedTransition,
} from 'react-native-reanimated';
import {
  colors,
  layout,
  radii,
  shadows,
  spacing,
  typography,
} from '~/design-system';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const sharedTransition = SharedTransition.duration(400)
  .springify()
  .damping(18)
  .stiffness(120);
const CARD_WIDTH =
  (SCREEN_WIDTH - layout.screenGutter * 2 - layout.gridGap) / 2;

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  category: string;
  onPress: (id: string) => void;
}

export const ProductCard = memo(function ProductCard({
  id,
  name,
  price,
  imageUrl,
  category,
  onPress,
}: ProductCardProps) {
  const pressed = useSharedValue(0);

  const handlePress = useCallback(() => {
    onPress(id);
  }, [onPress, id]);

  const tap = useMemo(
    () =>
      Gesture.Tap()
        .onBegin(() => {
          pressed.set(withTiming(1, { duration: 100 }));
        })
        .onFinalize(() => {
          pressed.set(withTiming(0, { duration: 150 }));
        })
        .onEnd(() => {
          runOnJS(handlePress)();
        }),
    [handlePress, pressed],
  );

  const animatedCardStyle = useAnimatedStyle(() => ({
    transform: [{ scale: interpolate(pressed.get(), [0, 1], [1, 0.96]) }],
    opacity: interpolate(pressed.get(), [0, 1], [1, 0.9]),
  }));

  return (
    <GestureDetector gesture={tap}>
      <Animated.View style={[styles.container, animatedCardStyle]}>
        <Animated.Image
          sharedTransitionTag={`product-image-${id}`}
          sharedTransitionStyle={sharedTransition}
          source={{ uri: imageUrl }}
          style={styles.imageContainer}
          resizeMode='cover'
        />
        <View style={styles.infoContainer}>
          <Text style={styles.category}>{category}</Text>
          <Text style={styles.name} numberOfLines={2}>
            {name}
          </Text>
          <Text style={styles.price}>${price.toFixed(2)}</Text>
        </View>
      </Animated.View>
    </GestureDetector>
  );
});

const styles = StyleSheet.create({
  container: {
    width: CARD_WIDTH,
    marginBottom: spacing[16],
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    borderCurve: 'continuous',
    overflow: 'hidden',
    boxShadow: shadows.card,
  },
  imageContainer: {
    width: CARD_WIDTH,
    height: CARD_WIDTH * 1.25,
    backgroundColor: colors.surfaceMuted,
  },
  infoContainer: {
    padding: spacing[12],
    gap: spacing[4],
  },
  category: {
    ...typography.overline,
    color: colors.textTertiary,
  },
  name: {
    ...typography.titleSm,
    color: colors.textPrimary,
  },
  price: {
    ...typography.bodyStrong,
    color: colors.textStrong,
    marginTop: spacing[4],
  },
});
