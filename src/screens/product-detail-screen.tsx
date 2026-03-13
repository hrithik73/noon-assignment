import { useState, useCallback, useMemo } from 'react';
import { StyleSheet, Text, View, ScrollView, Pressable } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSequence,
  withTiming,
  withSpring,
  interpolate,
  runOnJS,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { ImageCarousel } from '~/components/image-carousel';
import { FlyingImage } from '~/components/flying-image';
import { getProductById } from '~/data/products';
import {
  colors,
  layout,
  radii,
  shadows,
  spacing,
  typography,
} from '~/design-system';
import { useCartStore } from '~/store/cart-store';
import { RootStackParamList } from '~/types';

type Props = NativeStackScreenProps<RootStackParamList, 'ProductDetail'>;

const SIZES: Record<string, string[]> = {
  Clothing: ['XS', 'S', 'M', 'L', 'XL'],
  Footwear: ['7', '8', '9', '10', '11'],
};

export function ProductDetailScreen({ route }: Props) {
  const { productId } = route.params;
  const product = getProductById(productId);
  const insets = useSafeAreaInsets();
  const addItem = useCartStore((state) => state.addItem);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const productSizes = product ? SIZES[product.category] : undefined;

  const buttonPressed = useSharedValue(0);
  const flyingImageVisible = useSharedValue(0);

  const handleAddToCart = useCallback(() => {
    if (!product) return;
    addItem(product.id);
    flyingImageVisible.set(
      withSequence(
        withTiming(1, { duration: 50 }),
        withTiming(1, { duration: 600 }),
        withTiming(0, { duration: 200 }),
      ),
    );
  }, [addItem, product, flyingImageVisible]);

  const tap = useMemo(
    () =>
      Gesture.Tap()
        .onBegin(() => {
          buttonPressed.set(withTiming(1, { duration: 80 }));
        })
        .onFinalize(() => {
          buttonPressed.set(withSpring(0, { damping: 10, stiffness: 400 }));
        })
        .onEnd(() => {
          runOnJS(handleAddToCart)();
        }),
    [handleAddToCart, buttonPressed],
  );

  const buttonAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: interpolate(buttonPressed.get(), [0, 1], [1, 0.95]) }],
  }));

  const scrollContentStyle = useMemo(
    () => ({ paddingBottom: insets.bottom + layout.detailBottomClearance }),
    [insets.bottom],
  );

  const bottomBarStyle = useMemo(
    () => [styles.bottomBar, { paddingBottom: insets.bottom + spacing[16] }],
    [insets.bottom],
  );

  if (!product) {
    return (
      <View style={styles.container}>
        <Text>Product not found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={scrollContentStyle}
        showsVerticalScrollIndicator={false}
        contentInsetAdjustmentBehavior='automatic'
      >
        <ImageCarousel images={product.images} productId={product.id} />

        <View style={styles.content}>
          <Text style={styles.category}>{product.category}</Text>
          <Text style={styles.name}>{product.name}</Text>
          <Text style={styles.price}>${product.price.toFixed(2)}</Text>

          {productSizes && (
            <View style={styles.sizesSection}>
              <View style={styles.sizeHeader}>
                <Text style={styles.sectionTitle}>Size</Text>
                {selectedSize && (
                  <Text style={styles.selectedSizeText}>{selectedSize}</Text>
                )}
              </View>
              <View style={styles.sizeRow}>
                {productSizes.map((size) => (
                  <Pressable
                    key={size}
                    onPress={() => setSelectedSize(size)}
                    style={[styles.sizeChip, selectedSize === size && styles.sizeChipActive]}
                  >
                    <Text
                      style={[
                        styles.sizeChipText,
                        selectedSize === size && styles.sizeChipTextActive,
                      ]}
                    >
                      {size}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>
          )}

          <View style={styles.descriptionSection}>
            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.description}>
              Premium quality {product.name.toLowerCase()} crafted with
              attention to detail. Perfect for everyday use with a modern
              aesthetic that complements any style. Made from high-quality
              materials ensuring durability and comfort. Hritik Singh
            </Text>
          </View>

          <View style={styles.detailsSection}>
            <Text style={styles.sectionTitle}>Details</Text>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Category</Text>
              <Text style={styles.detailValue}>{product.category}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>SKU</Text>
              <Text style={styles.detailValue}>
                PRD-{product.id.padStart(5, '0')}
              </Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Availability</Text>
              <Text style={[styles.detailValue, styles.inStock]}>In Stock</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={bottomBarStyle}>
        <GestureDetector gesture={tap}>
          <Animated.View style={[styles.addButton, buttonAnimatedStyle]}>
            <Text style={styles.addButtonText}>Add to Cart</Text>
            <Text style={styles.addButtonPrice}>${product.price.toFixed(2)}</Text>
          </Animated.View>
        </GestureDetector>
      </View>

      <FlyingImage imageUrl={product.images[0]} visible={flyingImageVisible} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: layout.contentGutter,
    gap: spacing[8],
  },
  category: {
    ...typography.labelStrongCaps,
    color: colors.textTertiary,
  },
  name: {
    ...typography.displayMd,
    color: colors.textPrimary,
  },
  price: {
    ...typography.displaySm,
    color: colors.textStrong,
    marginTop: spacing[4],
  },
  descriptionSection: {
    marginTop: layout.sectionGap,
    gap: spacing[12],
  },
  sectionTitle: {
    ...typography.titleMd,
    color: colors.textPrimary,
  },
  description: {
    ...typography.body,
    color: colors.textSecondary,
  },
  detailsSection: {
    marginTop: layout.sectionGap,
    gap: spacing[12],
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing[12],
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.borderSubtle,
  },
  detailLabel: {
    ...typography.body,
    color: colors.textTertiary,
  },
  detailValue: {
    ...typography.bodyStrong,
    color: colors.textPrimary,
  },
  inStock: {
    color: colors.accentPositive,
  },
  sizesSection: {
    marginTop: spacing[16],
    gap: spacing[12],
  },
  sizeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  selectedSizeText: {
    ...typography.labelStrongCaps,
    color: colors.textTertiary,
  },
  sizeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing[8],
  },
  sizeChip: {
    paddingHorizontal: spacing[16],
    paddingVertical: spacing[8],
    borderRadius: radii.sm,
    borderCurve: 'continuous',
    borderWidth: 1,
    borderColor: colors.borderSubtle,
    backgroundColor: colors.surface,
  },
  sizeChipActive: {
    backgroundColor: colors.accentPrimary,
    borderColor: colors.accentPrimary,
  },
  sizeChipText: {
    ...typography.labelStrongCaps,
    color: colors.textSecondary,
  },
  sizeChipTextActive: {
    color: colors.textInverse,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: layout.contentGutter,
    paddingTop: spacing[16],
    backgroundColor: colors.surface,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.borderSubtle,
    boxShadow: shadows.bottomBar,
  },
  addButton: {
    backgroundColor: colors.accentPrimary,
    paddingHorizontal: spacing[24],
    paddingVertical: spacing[20],
    borderRadius: radii.md,
    borderCurve: 'continuous',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  addButtonText: {
    ...typography.button,
    color: colors.textInverse,
  },
  addButtonPrice: {
    ...typography.button,
    color: colors.textInverse,
  },
});
