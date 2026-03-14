import { useState, useCallback, useMemo } from 'react';
import {
  StyleSheet,
  View,
  FlatList,
  Text,
  Pressable,
  ScrollView,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ProductCard } from '~/components/product-card';
import { products } from '~/data/products';
import { colors, layout, radii, spacing, typography } from '~/design-system';
import { RootStackParamList, Product } from '~/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Gallery'>;

const CATEGORIES = [
  'All',
  'Footwear',
  'Bags',
  'Accessories',
  'Clothing',
  'Electronics',
];

const keyExtractor = (item: Product) => item.id;

interface CategoryFilterProps {
  selected: string;
  onSelect: (cat: string) => void;
}

function CategoryFilter({ selected, onSelect }: CategoryFilterProps) {
  return (
    <View style={styles.listHeader}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoriesContent}
      >
        {CATEGORIES.map((cat) => (
          <Pressable
            key={cat}
            onPress={() => onSelect(cat)}
            style={[styles.chip, selected === cat && styles.chipActive]}
          >
            <Text
              style={[
                styles.chipText,
                selected === cat && styles.chipTextActive,
              ]}
            >
              {cat}
            </Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

export function ProductGalleryScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProducts = useMemo(
    () =>
      selectedCategory === 'All'
        ? products
        : products.filter((p) => p.category === selectedCategory),
    [selectedCategory],
  );

  const listContentStyle = useMemo(
    () => [styles.listContent, { paddingBottom: insets.bottom + spacing[16] }],
    [insets.bottom],
  );

  const handleProductPress = useCallback(
    (productId: string) => {
      navigation.navigate('ProductDetail', { productId });
    },
    [navigation],
  );

  const renderItem = useCallback(
    ({ item }: { item: Product }) => (
      <ProductCard
        id={item.id}
        name={item.name}
        price={item.price}
        imageUrl={item.images[0]}
        category={item.category}
        onPress={handleProductPress}
      />
    ),
    [handleProductPress],
  );

  const renderListHeader = useCallback(
    () => (
      <CategoryFilter
        selected={selectedCategory}
        onSelect={setSelectedCategory}
      />
    ),
    [selectedCategory],
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={filteredProducts}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        numColumns={2}
        contentContainerStyle={listContentStyle}
        columnWrapperStyle={styles.columnWrapper}
        showsVerticalScrollIndicator={false}
        contentInsetAdjustmentBehavior='automatic'
        ListHeaderComponent={renderListHeader}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  listContent: {
    paddingHorizontal: layout.screenGutter,
    paddingTop: spacing[8],
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
  listHeader: {
    marginBottom: spacing[16],
    marginHorizontal: -layout.screenGutter,
  },
  categoriesContent: {
    paddingHorizontal: layout.screenGutter,
    gap: spacing[8],
  },
  chip: {
    paddingHorizontal: spacing[16],
    paddingVertical: spacing[8],
    borderRadius: radii.xl,
    borderCurve: 'continuous',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
  chipActive: {
    backgroundColor: colors.accentPrimary,
    borderColor: colors.accentPrimary,
  },
  chipText: {
    ...typography.labelStrongCaps,
    color: colors.textSecondary,
  },
  chipTextActive: {
    color: colors.textInverse,
  },
});
