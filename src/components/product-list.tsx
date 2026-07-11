import { FlatList, StyleSheet, Text, View } from 'react-native';

import { ProductCard } from '@/components/product-card';
import { ProductHeader } from '@/components/product-header';
import { Palette, Radius, Spacing } from '@/constants/theme';
import type { Product } from '@/types/inventory';

type ProductListProps = {
  products: Product[];
  totalProducts: number;
  query: string;
  lowStockOnly: boolean;
  onChangeQuery: (value: string) => void;
  onToggleLowStock: () => void;
  onAddProduct: () => void;
};

export function ProductList({
  products,
  totalProducts,
  query,
  lowStockOnly,
  onChangeQuery,
  onToggleLowStock,
  onAddProduct,
}: ProductListProps) {
  return (
    <FlatList
      data={products}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <ProductCard product={item} />}
      ItemSeparatorComponent={() => <View style={styles.listSeparator} />}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.listContent}
      ListHeaderComponent={
        <ProductHeader
          totalProducts={totalProducts}
          shownProducts={products.length}
          query={query}
          lowStockOnly={lowStockOnly}
          onChangeQuery={onChangeQuery}
          onToggleLowStock={onToggleLowStock}
          onAddProduct={onAddProduct}
        />
      }
      ListEmptyComponent={
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>No matching products</Text>
          <Text style={styles.emptyText}>Try another search or turn off the low-stock filter.</Text>
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  listContent: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.xl,
  },
  listSeparator: {
    height: Spacing.md,
  },
  emptyState: {
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingVertical: 56,
    borderRadius: Radius.md,
    backgroundColor: Palette.surface,
  },
  emptyTitle: {
    color: Palette.text,
    fontSize: 17,
    fontWeight: '700',
  },
  emptyText: {
    color: Palette.textMuted,
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
    marginTop: Spacing.sm,
  },
});
