import { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { Palette, Radius, Spacing } from '@/constants/theme';
import type { Product } from '@/types/inventory';

type CategoriesViewProps = {
  products: Product[];
};

type CategorySummary = {
  name: string;
  products: number;
  stock: number;
  lowStock: number;
  inventoryValue: number;
  maxLocationCount: number;
};

export function CategoriesView({ products }: CategoriesViewProps) {
  const categories = useMemo(() => {
    const groups = new Map<string, CategorySummary>();

    products.forEach((product) => {
      const current = groups.get(product.category) ?? {
        name: product.category,
        products: 0,
        stock: 0,
        lowStock: 0,
        inventoryValue: 0,
        maxLocationCount: 0,
      };

      current.products += 1;
      current.stock += product.stock;
      current.lowStock += product.badge_status === 'Low in stock' ? 1 : 0;
      current.inventoryValue += product.price * product.stock;
      current.maxLocationCount = Math.max(current.maxLocationCount, product.location_count);
      groups.set(product.category, current);
    });

    return Array.from(groups.values()).sort((a, b) => b.stock - a.stock);
  }, [products]);

  const maxStock = Math.max(1, ...categories.map((category) => category.stock));
  const totalLowStock = categories.reduce((sum, category) => sum + category.lowStock, 0);
  const totalStock = categories.reduce((sum, category) => sum + category.stock, 0);

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}>
      <View style={styles.signalRow}>
        <View style={styles.signalDot} />
        <Text style={styles.signalText}>Category map</Text>
      </View>
      <Text selectable style={styles.pageTitle}>Inventory by category</Text>
      <Text style={styles.pageSubtitle}>
        Product records grouped by the category field stored in MySQL.
      </Text>

      <View style={styles.summaryBand}>
        <View style={styles.summaryBlock}>
          <Text selectable style={styles.summaryValue}>{categories.length}</Text>
          <Text style={styles.summaryLabel}>Categories</Text>
        </View>
        <View style={styles.summaryDivider} />
        <View style={styles.summaryBlock}>
          <Text selectable style={styles.summaryValue}>{totalStock}</Text>
          <Text style={styles.summaryLabel}>Stock units</Text>
        </View>
        <View style={styles.summaryDivider} />
        <View style={styles.summaryBlock}>
          <Text selectable style={[styles.summaryValue, totalLowStock > 0 && styles.warningText]}>
            {totalLowStock}
          </Text>
          <Text style={styles.summaryLabel}>Low stock</Text>
        </View>
      </View>

      <View style={styles.categoryList}>
        {categories.map((category) => {
          const width = `${Math.max(12, Math.round((category.stock / maxStock) * 100))}%` as `${number}%`;

          return (
            <View key={category.name} style={styles.categoryRow}>
              <View style={styles.categoryHeading}>
                <View>
                  <Text selectable style={styles.categoryName}>{category.name}</Text>
                  <Text style={styles.categoryMeta}>
                    {category.products} {category.products === 1 ? 'product' : 'products'} · up to{' '}
                    {category.maxLocationCount}{' '}
                    {category.maxLocationCount === 1 ? 'store' : 'stores'}
                  </Text>
                </View>
                <View style={styles.categoryCount}>
                  <Text selectable style={styles.categoryCountValue}>{category.stock}</Text>
                  <Text style={styles.categoryCountLabel}>units</Text>
                </View>
              </View>

              <View style={styles.barTrack}>
                <View style={[styles.barFill, { width }]} />
              </View>

              <View style={styles.categoryFooter}>
                <Text
                  style={[
                    styles.categoryStatus,
                    category.lowStock > 0 && styles.categoryStatusWarning,
                  ]}>
                  {category.lowStock > 0
                    ? `${category.lowStock} ${category.lowStock === 1 ? 'product needs' : 'products need'} attention`
                    : 'All products active'}
                </Text>
                <Text selectable style={styles.categoryValue}>
                  ฿{category.inventoryValue.toLocaleString('en-US')}
                </Text>
              </View>
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    gap: Spacing.lg,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.xxl,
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
    backgroundColor: Palette.violet,
  },
  signalText: {
    color: Palette.textMuted,
    fontSize: 12,
    fontWeight: '700',
  },
  pageTitle: {
    color: Palette.text,
    fontSize: 29,
    lineHeight: 34,
    fontWeight: '900',
    letterSpacing: -0.7,
  },
  pageSubtitle: {
    color: Palette.textMuted,
    fontSize: 14,
    lineHeight: 21,
  },
  summaryBand: {
    minHeight: 88,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: Radius.md,
    backgroundColor: Palette.surface,
  },
  summaryBlock: {
    flex: 1,
    alignItems: 'center',
    gap: Spacing.xs,
  },
  summaryValue: {
    color: Palette.accent,
    fontSize: 20,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  warningText: {
    color: Palette.warning,
  },
  summaryLabel: {
    color: Palette.textMuted,
    fontSize: 10,
    fontWeight: '700',
  },
  summaryDivider: {
    width: 1,
    height: 40,
    backgroundColor: Palette.border,
  },
  categoryList: {
    borderTopWidth: 1,
    borderTopColor: Palette.border,
  },
  categoryRow: {
    gap: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Palette.border,
    paddingVertical: Spacing.lg,
  },
  categoryHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.md,
  },
  categoryName: {
    color: Palette.text,
    fontSize: 16,
    fontWeight: '900',
  },
  categoryMeta: {
    color: Palette.textMuted,
    fontSize: 11,
    paddingTop: Spacing.xs,
  },
  categoryCount: {
    alignItems: 'flex-end',
  },
  categoryCountValue: {
    color: Palette.accent,
    fontSize: 18,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  categoryCountLabel: {
    color: Palette.textMuted,
    fontSize: 9,
  },
  barTrack: {
    height: 8,
    borderRadius: Radius.pill,
    backgroundColor: Palette.surfacePressed,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: Radius.pill,
    backgroundColor: Palette.violet,
  },
  categoryStatus: {
    color: Palette.success,
    fontSize: 11,
    fontWeight: '800',
  },
  categoryStatusWarning: {
    color: Palette.warning,
  },
  categoryFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.md,
  },
  categoryValue: {
    color: Palette.textMuted,
    fontSize: 10,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
});
