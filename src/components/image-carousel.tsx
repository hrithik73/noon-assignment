import { memo } from 'react';
import { StyleSheet, View, Dimensions } from 'react-native';
import { Image } from 'expo-image';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  useAnimatedScrollHandler,
  useDerivedValue,
  interpolate,
  Extrapolation,
  SharedValue,
  SharedTransition,
} from 'react-native-reanimated';
import { colors, layout, radii, sizes, spacing } from '~/design-system';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const sharedTransition = SharedTransition.duration(400)
  .springify()
  .damping(18)
  .stiffness(120);
const IMAGE_HEIGHT = SCREEN_WIDTH * 1.1;
const PARALLAX_OFFSET = 40;

interface ImageCarouselProps {
  images: string[];
  productId: string;
}

interface CarouselImageProps {
  uri: string;
  index: number;
  scrollX: SharedValue<number>;
  isFirst: boolean;
  productId: string;
}

const CarouselImage = memo(function CarouselImage({
  uri,
  index,
  scrollX,
  isFirst,
  productId,
}: CarouselImageProps) {
  const animatedStyle = useAnimatedStyle(() => {
    const inputRange = [
      (index - 1) * SCREEN_WIDTH,
      index * SCREEN_WIDTH,
      (index + 1) * SCREEN_WIDTH,
    ];

    const translateX = interpolate(
      scrollX.get(),
      inputRange,
      [PARALLAX_OFFSET, 0, -PARALLAX_OFFSET],
      Extrapolation.CLAMP,
    );

    const scale = interpolate(
      scrollX.get(),
      inputRange,
      [0.92, 1, 0.92],
      Extrapolation.CLAMP,
    );

    const opacity = interpolate(
      scrollX.get(),
      inputRange,
      [0.6, 1, 0.6],
      Extrapolation.CLAMP,
    );

    return {
      transform: [{ translateX }, { scale }],
      opacity,
    };
  });

  if (isFirst) {
    return (
      <Animated.View style={[styles.imageWrapper, animatedStyle]}>
        <Animated.Image
          sharedTransitionTag={`product-image-${productId}`}
          sharedTransitionStyle={sharedTransition}
          source={{ uri }}
          style={styles.imageInner}
          resizeMode='cover'
        />
      </Animated.View>
    );
  }

  return (
    <Animated.View style={[styles.imageWrapper, animatedStyle]}>
      <Image
        source={{ uri }}
        style={styles.imageInner}
        contentFit='cover'
        cachePolicy='memory-disk'
      />
    </Animated.View>
  );
});

export const ImageCarousel = memo(function ImageCarousel({
  images,
  productId,
}: ImageCarouselProps) {
  const scrollX = useSharedValue(0);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollX.set(event.contentOffset.x);
    },
  });

  const currentIndex = useDerivedValue(() => {
    return Math.round(scrollX.get() / SCREEN_WIDTH);
  });

  return (
    <View style={styles.container}>
      <Animated.ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        decelerationRate='fast'
        bounces={false}
      >
        {images.map((uri, index) => (
          <CarouselImage
            key={uri}
            uri={uri}
            index={index}
            scrollX={scrollX}
            isFirst={index === 0}
            productId={productId}
          />
        ))}
      </Animated.ScrollView>

      <View style={styles.pagination}>
        {images.map((_, index) => (
          <PaginationDot
            key={index}
            index={index}
            currentIndex={currentIndex}
          />
        ))}
      </View>
    </View>
  );
});

interface PaginationDotProps {
  index: number;
  currentIndex: SharedValue<number>;
}

const PaginationDot = memo(function PaginationDot({
  index,
  currentIndex,
}: PaginationDotProps) {
  const animatedStyle = useAnimatedStyle(() => {
    const isActive = currentIndex.get() === index;
    return {
      width: isActive ? sizes.paginationDotActive : sizes.paginationDot,
      opacity: isActive ? 1 : 0.4,
      backgroundColor: isActive
        ? colors.accentPrimary
        : colors.textSecondary,
    };
  });

  return <Animated.View style={[styles.dot, animatedStyle]} />;
});

const styles = StyleSheet.create({
  container: {
    height: IMAGE_HEIGHT,
    backgroundColor: colors.surfaceMuted,
  },
  imageWrapper: {
    width: SCREEN_WIDTH,
    height: IMAGE_HEIGHT,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  imageInner: {
    width: SCREEN_WIDTH,
    height: IMAGE_HEIGHT,
  },
  pagination: {
    position: 'absolute',
    bottom: layout.carouselPaginationBottom,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing[8],
  },
  dot: {
    height: sizes.paginationDot,
    borderRadius: radii.xs,
    borderCurve: 'continuous',
  },
});
