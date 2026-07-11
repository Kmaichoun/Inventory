import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Palette, Radius, Spacing } from '@/constants/theme';
import { initialProducts } from '@/data/inventory';

type DashboardViewProps = {
  onViewProducts: () => void;
};

export function DashboardView({ onViewProducts }: DashboardViewProps) {
  const totalStock = initialProducts.reduce((sum, product) => sum + product.stock, 0);
  const inventoryValue = initialProducts.reduce(
    (sum, product) => sum + product.price * product.stock,
    0,
  );

  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
      <Text style={styles.eyebrow}>TODAY'S OVERVIEW</Text>
      <Text style={styles.pageTitle}>Good morning, Kritsana</Text>
      <Text style={styles.pageSubtitle}>Your inventory is healthy. Two products need attention.</Text>

      <View style={styles.featureMetric}>
        <Text style={styles.metricLabel}>TOTAL INVENTORY VALUE</Text>
        <Text style={styles.metricValue}>฿{inventoryValue.toLocaleString('en-US')}</Text>
        <Text style={styles.metricDelta}>↑ 8.4% from last month</Text>
      </View>

      <View style={styles.statRow}>
        <View style={styles.statBlock}>
          <Text style={styles.statValue}>{initialProducts.length}</Text>
          <Text style={styles.statLabel}>Products</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statBlock}>
          <Text style={styles.statValue}>{totalStock}</Text>
          <Text style={styles.statLabel}>Units in stock</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statBlock}>
          <Text style={styles.statValue}>2</Text>
          <Text style={styles.statLabel}>Low stock</Text>
        </View>
      </View>

      <View style={styles.actionPanel}>
        <View style={styles.actionCopy}>
          <Text style={styles.actionTitle}>Review your products</Text>
          <Text style={styles.actionText}>Check quantities, prices and product status.</Text>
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

const styles = StyleSheet.create({
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.xxl,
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
  featureMetric: {
    marginTop: Spacing.xl,
    paddingVertical: Spacing.xl,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: Palette.goldMuted,
  },
  metricLabel: {
    color: Palette.textMuted,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.3,
  },
  metricValue: {
    color: Palette.text,
    fontSize: 32,
    lineHeight: 38,
    fontWeight: '800',
    letterSpacing: -0.8,
    marginTop: Spacing.sm,
  },
  metricDelta: {
    color: Palette.success,
    fontSize: 12,
    fontWeight: '700',
    marginTop: Spacing.sm,
  },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.xl,
    paddingVertical: Spacing.lg,
    borderRadius: Radius.md,
    backgroundColor: Palette.surface,
  },
  statBlock: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
  },
  statValue: {
    color: Palette.goldBright,
    fontSize: 21,
    fontWeight: '800',
  },
  statLabel: {
    color: Palette.textMuted,
    fontSize: 10,
    textAlign: 'center',
    marginTop: Spacing.xs,
  },
  statDivider: {
    width: 1,
    height: 38,
    backgroundColor: Palette.border,
  },
  actionPanel: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.md,
    marginTop: Spacing.xl,
    paddingTop: Spacing.xl,
  },
  actionCopy: {
    flex: 1,
  },
  actionTitle: {
    color: Palette.text,
    fontSize: 16,
    fontWeight: '700',
  },
  actionText: {
    color: Palette.textMuted,
    fontSize: 12,
    lineHeight: 18,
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
});
