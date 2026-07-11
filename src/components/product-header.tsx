import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { Palette, Radius, Spacing } from '@/constants/theme';

type ProductHeaderProps = {
  totalProducts: number;
  shownProducts: number;
  query: string;
  lowStockOnly: boolean;
  onChangeQuery: (value: string) => void;
  onToggleLowStock: () => void;
  onAddProduct: () => void;
};

export function ProductHeader({
  totalProducts,
  shownProducts,
  query,
  lowStockOnly,
  onChangeQuery,
  onToggleLowStock,
  onAddProduct,
}: ProductHeaderProps) {
  return (
    <View style={styles.listHeader}>
      <View style={styles.pageIntro}>
        <View>
          <Text style={styles.eyebrow}>INVENTORY CONTROL</Text>
          <Text style={styles.pageTitle}>All products</Text>
          <Text style={styles.pageSubtitle}>{totalProducts} items across your inventory</Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Add a sample product"
          onPress={onAddProduct}
          style={({ pressed }) => [styles.primaryButton, pressed && styles.buttonPressed]}>
          <Text style={styles.primaryButtonText}>＋ Add</Text>
        </Pressable>
      </View>

      <View style={styles.toolsRow}>
        <View style={styles.searchField}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput
            accessibilityLabel="Search products"
            value={query}
            onChangeText={onChangeQuery}
            placeholder="Search products or SKU"
            placeholderTextColor={Palette.textMuted}
            selectionColor={Palette.gold}
            style={styles.searchInput}
          />
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ selected: lowStockOnly }}
          onPress={onToggleLowStock}
          style={({ pressed }) => [
            styles.filterButton,
            lowStockOnly && styles.filterButtonActive,
            pressed && styles.buttonPressed,
          ]}>
          <Text style={[styles.filterButtonText, lowStockOnly && styles.filterButtonTextActive]}>
            Low stock
          </Text>
        </Pressable>
      </View>

      <View style={styles.sectionLabelRow}>
        <Text style={styles.sectionLabel}>PRODUCT LIST</Text>
        <Text style={styles.resultCount}>{shownProducts} shown</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  listHeader: {
    marginBottom: Spacing.md,
  },
  pageIntro: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: Spacing.md,
  },
  eyebrow: {
    color: Palette.gold,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.6,
    marginBottom: Spacing.xs,
  },
  pageTitle: {
    color: Palette.text,
    fontSize: 29,
    lineHeight: 34,
    fontWeight: '800',
    letterSpacing: -0.6,
  },
  pageSubtitle: {
    color: Palette.textMuted,
    fontSize: 14,
    lineHeight: 21,
    marginTop: Spacing.xs,
  },
  primaryButton: {
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.sm,
    backgroundColor: Palette.gold,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  primaryButtonText: {
    color: Palette.ink,
    fontSize: 13,
    fontWeight: '900',
  },
  buttonPressed: {
    opacity: 0.7,
  },
  toolsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginTop: Spacing.xl,
    marginBottom: Spacing.xl,
  },
  searchField: {
    flex: 1,
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: Radius.sm,
    backgroundColor: Palette.surface,
    borderWidth: 1,
    borderColor: Palette.border,
    paddingHorizontal: Spacing.md,
  },
  searchIcon: {
    color: Palette.gold,
    fontSize: 22,
    marginRight: Spacing.sm,
  },
  searchInput: {
    flex: 1,
    color: Palette.text,
    fontSize: 14,
    paddingVertical: 0,
  },
  filterButton: {
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.sm,
    backgroundColor: Palette.surface,
    borderWidth: 1,
    borderColor: Palette.border,
  },
  filterButtonActive: {
    backgroundColor: Palette.gold,
    borderColor: Palette.gold,
  },
  filterButtonText: {
    color: Palette.text,
    fontSize: 12,
    fontWeight: '700',
  },
  filterButtonTextActive: {
    color: Palette.ink,
  },
  sectionLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  sectionLabel: {
    color: Palette.textMuted,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.4,
  },
  resultCount: {
    color: Palette.gold,
    fontSize: 11,
    fontWeight: '700',
  },
});
