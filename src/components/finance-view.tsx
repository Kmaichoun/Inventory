import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { Palette, Radius, Spacing } from '@/constants/theme';

const bars = [42, 58, 49, 72, 64, 88];
const barLabels = ['F', 'S', 'S', 'M', 'T', 'W'];

export function FinanceView() {
  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
      <Text style={styles.eyebrow}>JULY 2026</Text>
      <Text style={styles.pageTitle}>Finance</Text>
      <Text style={styles.pageSubtitle}>A compact view of inventory sales performance.</Text>

      <View style={styles.financeSummary}>
        <View>
          <Text style={styles.metricLabel}>NET SALES</Text>
          <Text style={styles.metricValue}>฿86,420</Text>
        </View>
        <View style={styles.financeBadge}>
          <Text style={styles.financeBadgeText}>+12.8%</Text>
        </View>
      </View>

      <View style={styles.chart} accessibilityLabel="Sales trend chart">
        {bars.map((height, index) => (
          <View key={`${height}-${index}`} style={styles.barTrack}>
            <View style={[styles.bar, { height: `${height}%` }]} />
            <Text style={styles.barLabel}>{barLabels[index]}</Text>
          </View>
        ))}
      </View>

      <View style={styles.financeRows}>
        <FinanceRow label="Gross revenue" value="฿94,780" />
        <FinanceRow label="Inventory cost" value="฿8,360" />
        <FinanceRow label="Net sales" value="฿86,420" emphasized />
      </View>
    </ScrollView>
  );
}

type FinanceRowProps = {
  label: string;
  value: string;
  emphasized?: boolean;
};

function FinanceRow({ label, value, emphasized = false }: FinanceRowProps) {
  return (
    <View style={styles.financeRow}>
      <Text style={[styles.financeRowLabel, emphasized && styles.financeRowEmphasized]}>{label}</Text>
      <Text style={[styles.financeRowValue, emphasized && styles.financeRowEmphasized]}>{value}</Text>
    </View>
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
  financeSummary: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginTop: Spacing.xl,
    padding: Spacing.lg,
    borderRadius: Radius.md,
    backgroundColor: Palette.surface,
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
  financeBadge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.pill,
    backgroundColor: '#17241A',
  },
  financeBadgeText: {
    color: Palette.success,
    fontSize: 12,
    fontWeight: '800',
  },
  chart: {
    height: 210,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: Spacing.sm,
    marginTop: Spacing.xl,
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Palette.border,
  },
  barTrack: {
    flex: 1,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  bar: {
    width: '64%',
    minHeight: 8,
    backgroundColor: Palette.gold,
    borderTopLeftRadius: Radius.sm,
    borderTopRightRadius: Radius.sm,
  },
  barLabel: {
    color: Palette.textMuted,
    fontSize: 10,
    marginTop: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  financeRows: {
    marginTop: Spacing.xl,
  },
  financeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 48,
    borderBottomWidth: 1,
    borderBottomColor: Palette.border,
  },
  financeRowLabel: {
    color: Palette.textMuted,
    fontSize: 13,
  },
  financeRowValue: {
    color: Palette.text,
    fontSize: 14,
    fontWeight: '700',
  },
  financeRowEmphasized: {
    color: Palette.goldBright,
    fontWeight: '800',
  },
});
