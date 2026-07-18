import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Palette, Radius, Spacing } from '@/constants/theme';
import type { Product } from '@/types/inventory';

type DashboardViewProps = {
  products: Product[];
  onViewProducts: () => void;
};

export function DashboardView({ products, onViewProducts }: DashboardViewProps) {
  const totalStock = products.reduce((sum, product) => sum + product.stock, 0);
  const inventoryValue = products.reduce(
    (sum, product) => sum + product.price * product.stock,
    0,
  );
  const lowStockCount = products.filter(
    (product) => product.badge_status === 'Low in stock',
  ).length;
  const storeCount = Math.max(0, ...products.map((product) => product.location_count));

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}>
      <View style={styles.signalRow}>
        <View style={styles.signalDot} />
        <Text style={styles.signalText}>Inventory signal</Text>
      </View>
      <Text selectable style={styles.pageTitle}>Everything in range.</Text>
      <Text style={styles.pageSubtitle}>
        A focused snapshot of motherboard stock across your active stores.
      </Text>

      <View style={styles.healthPanel}>
        <View style={styles.healthCopy}>
          <Text style={styles.healthTitle}>
            {lowStockCount === 0
              ? 'Catalog is healthy'
              : `${lowStockCount} ${lowStockCount === 1 ? 'item needs' : 'items need'} attention`}
          </Text>
          <Text style={styles.healthText}>
            {totalStock} units are available across up to {storeCount} stores.
          </Text>
        </View>
        <View style={styles.healthBadge}>
          <Text style={styles.healthBadgeText}>{lowStockCount === 0 ? '100%' : 'CHECK'}</Text>
        </View>
      </View>

      <View style={styles.summaryList}>
        <SummaryRow label="Active products" value={String(products.length)} tone="accent" />
        <SummaryRow label="Units in stock" value={totalStock.toLocaleString('en-US')} />
        <SummaryRow
          label="Catalog value"
          value={`฿${inventoryValue.toLocaleString('en-US')}`}
        />
        <SummaryRow label="Low stock" value={String(lowStockCount)} tone="warning" />
      </View>

      <View style={styles.actionPanel}>
        <View style={styles.actionCopy}>
          <Text style={styles.actionTitle}>Open the live catalog</Text>
          <Text style={styles.actionText}>Search products, inspect store coverage and filter stock risk.</Text>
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
