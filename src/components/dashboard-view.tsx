import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Palette, Radius, Spacing } from '@/constants/theme';
import type { CatalogMode, Product } from '@/types/inventory';

type DashboardViewProps = {
  products: Product[];
  catalogMode: CatalogMode;
  lastUpdatedAt: Date | null;
  onViewProducts: () => void;
};

export function DashboardView({
  products,
  catalogMode,
  lastUpdatedAt,
  onViewProducts,
}: DashboardViewProps) {
  const totalStock = products.reduce((sum, product) => sum + product.stock, 0);
  const inventoryValue = products.reduce(
    (sum, product) => sum + product.price * product.stock,
    0,
  );
  const lowStockCount = products.filter(
    (product) => product.badge_status === 'Low in stock',
  ).length;
  const storeCount = Math.max(0, ...products.map((product) => product.location_count));
  const refreshedTime = lastUpdatedAt?.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}>
      <View style={styles.sourceRow}>
        <View style={styles.signalRow}>
          <View
            style={[styles.signalDot, catalogMode === 'fallback' && styles.signalDotFallback]}
          />
          <Text selectable style={styles.signalText}>
            {catalogMode === 'remote' ? 'Cloud MySQL data' : 'Local preview data'}
          </Text>
        </View>
        <Text selectable style={styles.refreshedText}>
          {catalogMode === 'remote' ? `Refreshed ${refreshedTime ?? 'now'}` : 'Offline fallback'}
        </Text>
      </View>
      <Text selectable style={styles.pageTitle}>Inventory overview</Text>
      <Text style={styles.pageSubtitle}>
        A live summary calculated from the product records in your inventory.
      </Text>

      <View style={styles.healthPanel}>
        <View style={styles.healthCopy}>
          <Text style={styles.healthTitle}>
            {lowStockCount === 0
              ? 'Catalog is healthy'
              : `${lowStockCount} ${lowStockCount === 1 ? 'item needs' : 'items need'} attention`}
          </Text>
          <Text style={styles.healthText}>
            {totalStock} units across {products.length} records. Maximum store coverage is{' '}
            {storeCount}.
          </Text>
        </View>
        <View style={styles.healthBadge}>
          <Text style={styles.healthBadgeText}>{lowStockCount === 0 ? '100%' : 'CHECK'}</Text>
        </View>
      </View>

      <View style={styles.summaryList}>
        <SummaryRow label="Product records" value={String(products.length)} tone="accent" />
        <SummaryRow label="Units in stock" value={totalStock.toLocaleString('en-US')} />
        <SummaryRow
          label="Inventory value"
          value={`฿${inventoryValue.toLocaleString('en-US')}`}
        />
        <SummaryRow
          label="Maximum store coverage"
          value={`${storeCount} ${storeCount === 1 ? 'store' : 'stores'}`}
        />
        <SummaryRow label="Low-stock records" value={String(lowStockCount)} tone="warning" />
      </View>

      <View style={styles.actionPanel}>
        <View style={styles.actionCopy}>
          <Text style={styles.actionTitle}>Open the live catalog</Text>
          <Text style={styles.actionText}>
            Search by name, category or SKU and inspect each database record.
          </Text>
        </View>
        <Pressable
          accessibilityRole="button"
          onPress={onViewProducts}
          style={({ pressed }) => [styles.primaryButton, pressed && styles.buttonPressed]}>
          <Text style={styles.primaryButtonText}>View products</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

type SummaryRowProps = {
  label: string;
  value: string;
  tone?: 'default' | 'accent' | 'warning';
};

function SummaryRow({ label, value, tone = 'default' }: SummaryRowProps) {
  return (
    <View style={styles.summaryRow}>
      <Text style={styles.summaryLabel}>{label}</Text>
      <Text
        selectable
        style={[
          styles.summaryValue,
          tone === 'accent' && styles.summaryValueAccent,
          tone === 'warning' && styles.summaryValueWarning,
        ]}>
        {value}
      </Text>
    </View>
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
  sourceRow: {
    minHeight: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.md,
  },
  signalDot: {
    width: 8,
    height: 8,
    borderRadius: Radius.pill,
    backgroundColor: Palette.accent,
  },
  signalDotFallback: {
    backgroundColor: Palette.warning,
  },
  signalText: {
    color: Palette.textMuted,
    fontSize: 12,
    fontWeight: '700',
  },
  refreshedText: {
    color: Palette.textMuted,
    fontSize: 10,
    fontVariant: ['tabular-nums'],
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
  healthPanel: {
    minHeight: 112,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.lg,
    borderRadius: Radius.md,
    backgroundColor: Palette.accent,
    padding: Spacing.lg,
  },
  healthCopy: {
    flex: 1,
  },
  healthTitle: {
    color: Palette.ink,
    fontSize: 17,
    fontWeight: '900',
  },
  healthText: {
    color: '#26310D',
    fontSize: 12,
    lineHeight: 18,
    fontWeight: '600',
    paddingTop: Spacing.xs,
  },
  healthBadge: {
    minWidth: 62,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.sm,
    backgroundColor: Palette.ink,
  },
  healthBadgeText: {
    color: Palette.accent,
    fontSize: 12,
    fontWeight: '900',
  },
  summaryList: {
    borderTopWidth: 1,
    borderTopColor: Palette.border,
  },
  summaryRow: {
    minHeight: 54,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: Palette.border,
  },
  summaryLabel: {
    color: Palette.textMuted,
    fontSize: 13,
  },
  summaryValue: {
    color: Palette.text,
    fontSize: 14,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  summaryValueAccent: {
    color: Palette.accent,
  },
  summaryValueWarning: {
    color: Palette.warning,
  },
  actionPanel: {
    gap: Spacing.lg,
    borderRadius: Radius.md,
    backgroundColor: Palette.surface,
    padding: Spacing.lg,
  },
  actionCopy: {
    gap: Spacing.xs,
  },
  actionTitle: {
    color: Palette.text,
    fontSize: 16,
    fontWeight: '800',
  },
  actionText: {
    color: Palette.textMuted,
    fontSize: 12,
    lineHeight: 18,
  },
  primaryButton: {
    minHeight: 46,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.sm,
    backgroundColor: Palette.violet,
    paddingHorizontal: Spacing.lg,
  },
  primaryButtonText: {
    color: Palette.ink,
    fontSize: 13,
    fontWeight: '900',
  },
  buttonPressed: {
    opacity: 0.72,
  },
});
