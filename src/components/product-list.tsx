import { FlatList, StyleSheet, Text, View } from 'react-native';

import { ProductCard } from '@/components/product-card';
import { ProductHeader } from '@/components/product-header';
import { Palette, Radius, Spacing } from '@/constants/theme';
import type { CatalogMode, Product, ProductSort } from '@/types/inventory';

type ProductListProps = {
  products: Product[];
  totalProducts: number;
  query: string;
  lowStockOnly: boolean;
  sortOption: ProductSort;
  catalogError: string | null;
  catalogMode: CatalogMode;
  isLoading: boolean;
  lastUpdatedAt: Date | null;
  onChangeQuery: (value: string) => void;
  onToggleLowStock: () => void;
  onChangeSort: (value: ProductSort) => void;
  onClearFilters: () => void;
  onAddProduct: () => void;
  onEditProduct: (product: Product) => void;
  onDeleteProduct: (product: Product) => Promise<void>;
  canManageProducts: boolean;
  deletingProductId: string | null;
  onRefresh: () => void;
};

export function ProductList({
  products,
  totalProducts,
  query,
  lowStockOnly,
  sortOption,
  catalogError,
  catalogMode,
  isLoading,
  lastUpdatedAt,
  onChangeQuery,
  onToggleLowStock,
  onChangeSort,
  onClearFilters,
  onAddProduct,
  onEditProduct,
  onDeleteProduct,
  canManageProducts,
  deletingProductId,
  onRefresh,
}: ProductListProps) {
  const showInitialSkeleton = isLoading && catalogMode === 'fallback';

  return (
    <FlatList
      contentInsetAdjustmentBehavior="automatic"
      data={showInitialSkeleton ? [] : products}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <ProductCard
          product={item}
          onEdit={onEditProduct}
          onDelete={onDeleteProduct}
          canManage={canManageProducts}
          isDeleting={deletingProductId === item.id}
        />
      )}
      ItemSeparatorComponent={() => <View style={styles.listSeparator} />}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.listContent}
      refreshing={isLoading && catalogMode === 'remote'}
      onRefresh={onRefresh}
      ListHeaderComponent={
        <ProductHeader
          totalProducts={totalProducts}
          shownProducts={showInitialSkeleton ? totalProducts : products.length}
          query={query}
          lowStockOnly={lowStockOnly}
          sortOption={sortOption}
          catalogError={catalogError}
          catalogMode={catalogMode}
          isLoading={isLoading}
          lastUpdatedAt={lastUpdatedAt}
          onChangeQuery={onChangeQuery}
          onToggleLowStock={onToggleLowStock}
          onChangeSort={onChangeSort}
          onClearFilters={onClearFilters}
          onAddProduct={onAddProduct}
          canManageProducts={canManageProducts}
          onRefresh={onRefresh}
        />
      }
      ListEmptyComponent={
        showInitialSkeleton ? (
          <View accessibilityLabel="Loading product catalog" style={styles.skeletonList}>
            {[0, 1, 2].map((item) => (
              <View key={item} style={styles.skeletonRow}>
                <View style={styles.skeletonImage} />
                <View style={styles.skeletonCopy}>
                  <View style={styles.skeletonTitle} />
                  <View style={styles.skeletonLine} />
                  <View style={styles.skeletonLineShort} />
                </View>
              </View>
            ))}
          </View>
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>No matching mainboards</Text>
            <Text style={styles.emptyText}>Try another search or reset the active filters.</Text>
          </View>
        )
      }
    />
  );
}

const styles = StyleSheet.create({
  listContent: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.xl,
  },
  listSeparator: {
    height: Spacing.md,
  },
  skeletonList: {
    gap: Spacing.md,
  },
  skeletonRow: {
    minHeight: 144,
    flexDirection: 'row',
    gap: Spacing.md,
    borderRadius: Radius.md,
    backgroundColor: Palette.surface,
    padding: Spacing.md,
  },
  skeletonImage: {
    width: 92,
    height: 112,
    borderRadius: Radius.sm,
    backgroundColor: Palette.surfacePressed,
  },
  skeletonCopy: {
    flex: 1,
    gap: Spacing.md,
    paddingTop: Spacing.sm,
  },
  skeletonTitle: {
    width: '88%',
    height: 16,
    borderRadius: Radius.sm,
    backgroundColor: Palette.surfacePressed,
  },
  skeletonLine: {
    width: '68%',
    height: 12,
    borderRadius: Radius.sm,
    backgroundColor: Palette.surfacePressed,
  },
  skeletonLineShort: {
    width: '48%',
    height: 12,
    borderRadius: Radius.sm,
    backgroundColor: Palette.surfacePressed,
  },
  emptyState: {
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingVertical: 52,
    borderRadius: Radius.md,
    backgroundColor: Palette.surface,
  },
  emptyTitle: {
    color: Palette.text,
    fontSize: 17,
    fontWeight: '800',
  },
  emptyText: {
    color: Palette.textMuted,
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
    paddingTop: Spacing.sm,
  },
});
