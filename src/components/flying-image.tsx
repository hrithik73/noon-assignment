import { memo } from 'react';
import { StyleSheet, Dimensions } from 'react-native';
import { Image } from 'expo-image';
import Animated, {
  useAnimatedStyle,
  useDerivedValue,
  withTiming,
  interpolate,
  Easing,
  SharedValue,
} from 'react-native-reanimated';
import { radii, shadows, sizes } from '~/design-system';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

const START_X = SCREEN_WIDTH / 2 - 30;
const START_Y = SCREEN_HEIGHT * 0.4;
const END_X = SCREEN_WIDTH - 50;
const END_Y = 50;

interface FlyingImageProps {
  imageUrl: string;
  visible: SharedValue<number>;
}

export const FlyingImage = memo(function FlyingImage({
  imageUrl,
  visible,
}: FlyingImageProps) {
  const progress = useDerivedValue(() => {
    if (visible.get() > 0) {
      return withTiming(1, {
        duration: 600,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      });
    }
    return 0;
  });

  const animatedStyle = useAnimatedStyle(() => {
    const vis = visible.get();

    if (vis === 0) {
      return {
        opacity: 0,
        transform: [
          { translateX: START_X },
          { translateY: START_Y },
          { scale: 0 },
        ],
      };
    }

    const prog = progress.get();

    const translateX = interpolate(prog, [0, 1], [START_X, END_X]);
    const translateY = interpolate(
      prog,
      [0, 0.3, 0.7, 1],
      [START_Y, START_Y - 100, END_Y + 50, END_Y],
    );
    const scale = interpolate(prog, [0, 0.2, 1], [0.8, 1, 0.3]);
    const opacity = interpolate(prog, [0, 0.1, 0.8, 1], [0, 1, 1, 0]);
    const rotate = interpolate(prog, [0, 1], [0, 360]);

    return {
      opacity,
      transform: [
        { translateX },
        { translateY },
        { scale },
        { rotate: `${rotate}deg` },
      ],
    };
  });

  return (
    <Animated.View
      style={[styles.container, animatedStyle]}
      pointerEvents='none'
    >
      <Image
        source={{ uri: imageUrl }}
        style={styles.image}
        contentFit='cover'
        cachePolicy='memory-disk'
      />
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    width: sizes.flyingImage,
    height: sizes.flyingImage,
    borderRadius: radii.xl,
    borderCurve: 'continuous',
    overflow: 'hidden',
    boxShadow: shadows.floating,
  },
  image: {
    width: '100%',
    height: '100%',
  },
});
