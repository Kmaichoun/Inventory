import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { Palette, Radius, Spacing } from '@/constants/theme';
import type { CatalogMode, ProductSort } from '@/types/inventory';

const sortOptions: { value: ProductSort; label: string }[] = [
  { value: 'default', label: 'Latest update' },
  { value: 'price-asc', label: 'Price: low → high' },
  { value: 'price-desc', label: 'Price: high → low' },
  { value: 'stock-desc', label: 'Stock: high → low' },
  { value: 'stock-asc', label: 'Stock: low → high' },
];

type ProductHeaderProps = {
  totalProducts: number;
  shownProducts: number;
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
  onRefresh: () => void;
  canManageProducts: boolean;
};

export function ProductHeader({
  totalProducts,
  shownProducts,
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
  onRefresh,
  canManageProducts,
}: ProductHeaderProps) {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const activeFilterCount = Number(lowStockOnly) + Number(sortOption !== 'default');
  const updatedTime = lastUpdatedAt?.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <View style={styles.listHeader}>
      <View style={styles.signalRow}>
        <View style={styles.signalDot} />
        <Text style={styles.signalText}>Motherboard control</Text>
      </View>

      <View style={styles.pageIntro}>
        <View style={styles.titleCopy}>
          <Text selectable style={styles.pageTitle}>Mainboard inventory</Text>
          <Text style={styles.pageSubtitle}>
            Review product records, stock, store coverage and status from MySQL.
          </Text>
        </View>
        {canManageProducts && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Open add product form"
            onPress={onAddProduct}
            style={({ pressed }) => [styles.primaryButton, pressed && styles.buttonPressed]}>
            <Text style={styles.primaryButtonText}>+ Add</Text>
          </Pressable>
        )}
      </View>

      <View
        accessibilityLiveRegion="polite"
        style={[
          styles.sourceBanner,
          catalogMode === 'remote' && !isLoading && styles.sourceBannerRemote,
          catalogError && styles.sourceBannerError,
        ]}>
        <View style={styles.sourceCopy}>
          <Text selectable style={styles.sourceTitle}>
            {isLoading
              ? 'Syncing cloud catalog'
              : catalogMode === 'remote'
                ? 'Cloud database is live'
                : 'Showing local products.json preview'}
          </Text>
          <Text selectable style={styles.sourceDetail} numberOfLines={2}>
            {isLoading
              ? 'Requesting the latest product data...'
              : catalogMode === 'remote'
                ? `MySQL via API · refreshed ${updatedTime ?? 'just now'}`
                : catalogError ?? 'Check the API connection to enable live sync.'}
          </Text>
        </View>
        {catalogMode === 'fallback' && !isLoading && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Retry loading products from the cloud API"
            onPress={onRefresh}
            style={({ pressed }) => [styles.retryButton, pressed && styles.buttonPressed]}>
            <Text style={styles.retryButtonText}>Retry</Text>
          </Pressable>
        )}
      </View>

      <View style={styles.toolsRow}>
        <View style={styles.searchField}>
          <Text accessibilityElementsHidden style={styles.searchIcon}>⌕</Text>
          <TextInput
            accessibilityLabel="Search mainboards"
            value={query}
            onChangeText={onChangeQuery}
            placeholder="Search name, category or SKU"
            placeholderTextColor={Palette.textMuted}
            selectionColor={Palette.accent}
            returnKeyType="search"
            style={styles.searchInput}
          />
          {query.length > 0 && (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Clear product search"
              onPress={() => onChangeQuery('')}
              style={({ pressed }) => [styles.clearButton, pressed && styles.buttonPressed]}>
              <Text style={styles.clearButtonText}>×</Text>
            </Pressable>
          )}
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={filtersOpen ? 'Close sort and filter options' : 'Open sort and filter options'}
          accessibilityState={{ expanded: filtersOpen }}
          onPress={() => setFiltersOpen((open) => !open)}
          style={({ pressed }) => [
            styles.filterButton,
            (filtersOpen || activeFilterCount > 0) && styles.filterButtonActive,
            pressed && styles.buttonPressed,
          ]}>
          <Text
            style={[
              styles.filterButtonText,
              (filtersOpen || activeFilterCount > 0) && styles.filterButtonTextActive,
            ]}>
            {activeFilterCount > 0 ? `Filter · ${activeFilterCount}` : 'Filter'} {filtersOpen ? '⌃' : '⌄'}
          </Text>
        </Pressable>
      </View>

      {filtersOpen && (
        <View accessibilityLabel="Product sort and filter options" style={styles.filterPanel}>
          <View style={styles.filterPanelHeader}>
            <Text style={styles.filterPanelTitle}>Filter & sort</Text>
            {activeFilterCount > 0 && (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Reset product filters"
                onPress={onClearFilters}
                style={({ pressed }) => [styles.resetButton, pressed && styles.buttonPressed]}>
                <Text style={styles.resetButtonText}>Reset</Text>
              </Pressable>
            )}
          </View>

          <View style={styles.filterOptionGrid}>
            {sortOptions.map((option) => {
              const selected = sortOption === option.value;

              return (
                <Pressable
                  key={option.value}
                  accessibilityRole="radio"
                  accessibilityLabel={option.label}
                  accessibilityState={{ checked: selected }}
                  onPress={() => onChangeSort(option.value)}
                  style={({ pressed }) => [
                    styles.filterOptionButton,
                    selected && styles.filterOptionButtonSelected,
                    pressed && styles.buttonPressed,
                  ]}>
                  <Text
                    style={[
                      styles.filterOptionText,
                      selected && styles.filterOptionTextSelected,
                    ]}>
                    {selected ? '✓ ' : ''}
                    {option.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <Pressable
            accessibilityRole="checkbox"
            accessibilityLabel="Show low stock products only"
            accessibilityState={{ checked: lowStockOnly }}
            onPress={onToggleLowStock}
            style={({ pressed }) => [
              styles.lowStockButton,
              lowStockOnly && styles.lowStockButtonSelected,
              pressed && styles.buttonPressed,
            ]}>
            <Text style={[styles.filterOptionText, lowStockOnly && styles.filterOptionTextSelected]}>
              {lowStockOnly ? '✓ ' : ''}
              Low stock only
            </Text>
          </Pressable>
        </View>
      )}

      <View style={styles.sectionLabelRow}>
        <Text style={styles.sectionLabel}>Product records</Text>
        <Text selectable style={styles.resultCount}>
          {shownProducts} of {totalProducts} shown
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  listHeader: {
    gap: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  signalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  signalDot: {
    width: 8,
    height: 8,
    borderRadius: Radius.pill,
    backgroundColor: Palette.accent,
  },
  signalText: {
    color: Palette.textMuted,
    fontSize: 12,
    fontWeight: '700',
  },
  pageIntro: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: Spacing.md,
  },
  titleCopy: {
    flex: 1,
  },
  pageTitle: {
    color: Palette.text,
    fontSize: 28,
    lineHeight: 33,
    fontWeight: '900',
    letterSpacing: -0.7,
  },
  pageSubtitle: {
    color: Palette.textMuted,
    fontSize: 13,
    lineHeight: 19,
    paddingTop: Spacing.xs,
  },
  primaryButton: {
    minWidth: 76,
    minHeight: 46,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.sm,
    backgroundColor: Palette.accent,
    paddingHorizontal: Spacing.md,
  },
  primaryButtonText: {
    color: Palette.ink,
    fontSize: 13,
    fontWeight: '900',
  },
  buttonPressed: {
    opacity: 0.72,
  },
  sourceBanner: {
    minHeight: 66,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    borderRadius: Radius.md,
    backgroundColor: Palette.surfaceRaised,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  sourceBannerRemote: {
    backgroundColor: '#12261E',
  },
  sourceBannerError: {
    backgroundColor: '#2A1C16',
  },
  sourceCopy: {
    flex: 1,
  },
  sourceTitle: {
    color: Palette.text,
    fontSize: 12,
    fontWeight: '800',
  },
  sourceDetail: {
    color: Palette.textMuted,
    fontSize: 11,
    lineHeight: 16,
    paddingTop: 2,
  },
  retryButton: {
    minWidth: 58,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.sm,
    backgroundColor: Palette.accent,
    paddingHorizontal: Spacing.sm,
  },
  retryButtonText: {
    color: Palette.ink,
    fontSize: 12,
    fontWeight: '900',
  },
  toolsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  searchField: {
    flex: 1,
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: Radius.sm,
    backgroundColor: Palette.surface,
    borderWidth: 1,
    borderColor: Palette.border,
    paddingHorizontal: Spacing.md,
  },
  searchIcon: {
    color: Palette.accent,
    fontSize: 22,
    paddingRight: Spacing.sm,
  },
  searchInput: {
    flex: 1,
    color: Palette.text,
    fontSize: 13,
    paddingVertical: 0,
  },
  clearButton: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.pill,
  },
  clearButtonText: {
    color: Palette.textMuted,
    fontSize: 22,
    lineHeight: 24,
  },
  filterButton: {
    minWidth: 72,
    minHeight: 50,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.sm,
    borderRadius: Radius.sm,
    backgroundColor: Palette.surface,
    borderWidth: 1,
    borderColor: Palette.border,
  },
  filterButtonActive: {
    backgroundColor: Palette.violet,
    borderColor: Palette.violet,
  },
  filterButtonText: {
    color: Palette.text,
    fontSize: 12,
    fontWeight: '800',
  },
  filterButtonTextActive: {
    color: Palette.ink,
  },
  filterPanel: {
    gap: Spacing.md,
    borderWidth: 1,
    borderColor: Palette.border,
    borderRadius: Radius.md,
    backgroundColor: Palette.surface,
    padding: Spacing.md,
  },
  filterPanelHeader: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.md,
  },
  filterPanelTitle: {
    flex: 1,
    color: Palette.text,
    fontSize: 15,
    fontWeight: '900',
  },
  resetButton: {
    minWidth: 56,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.sm,
  },
  resetButtonText: {
    color: Palette.accent,
    fontSize: 12,
    fontWeight: '900',
  },
  filterOptionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  filterOptionButton: {
    minWidth: 136,
    minHeight: 48,
    flexBasis: '48%',
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Palette.border,
    borderRadius: Radius.sm,
    backgroundColor: Palette.inkRaised,
    paddingHorizontal: Spacing.sm,
  },
  filterOptionButtonSelected: {
    borderColor: Palette.accent,
    backgroundColor: Palette.surfacePressed,
  },
  filterOptionText: {
    color: Palette.text,
    fontSize: 11,
    fontWeight: '800',
    textAlign: 'center',
  },
  filterOptionTextSelected: {
    color: Palette.accent,
  },
  lowStockButton: {
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Palette.border,
    borderRadius: Radius.sm,
    backgroundColor: Palette.inkRaised,
  },
  lowStockButtonSelected: {
    borderColor: Palette.warning,
    backgroundColor: '#2A1C16',
  },
  sectionLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionLabel: {
    color: Palette.text,
    fontSize: 16,
    fontWeight: '800',
  },
  resultCount: {
    color: Palette.accent,
    fontSize: 12,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
});
