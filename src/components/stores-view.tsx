import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { Palette, Radius, Spacing } from '@/constants/theme';
import { stores } from '@/data/inventory';

export function StoresView() {
  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
      <Text style={styles.eyebrow}>LOCATIONS</Text>
      <Text style={styles.pageTitle}>Stores</Text>
      <Text style={styles.pageSubtitle}>Stock distribution across three active locations.</Text>

      <View style={styles.storeList}>
        {stores.map((store, index) => (
          <View key={store.id} style={styles.storeRow}>
            <View style={styles.storeIndex}>
              <Text style={styles.storeIndexText}>{String(index + 1).padStart(2, '0')}</Text>
            </View>
            <View style={styles.storeCopy}>
              <Text style={styles.storeName}>{store.name}</Text>
              <Text style={styles.storeLocation}>{store.location}</Text>
            </View>
            <View style={styles.storeCount}>
              <Text style={styles.storeCountValue}>{store.items}</Text>
              <Text style={styles.storeCountLabel}>items</Text>
            </View>
          </View>
        ))}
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
  storeList: {
    marginTop: Spacing.xl,
  },
  storeRow: {
    minHeight: 82,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: Palette.border,
    paddingVertical: Spacing.md,
  },
  storeIndex: {
    width: 46,
    height: 46,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.sm,
    backgroundColor: Palette.surface,
  },
  storeIndexText: {
    color: Palette.gold,
    fontSize: 12,
    fontWeight: '800',
  },
  storeCopy: {
    flex: 1,
    paddingHorizontal: Spacing.md,
  },
  storeName: {
    color: Palette.text,
    fontSize: 15,
    fontWeight: '700',
  },
  storeLocation: {
    color: Palette.textMuted,
    fontSize: 12,
    marginTop: Spacing.xs,
  },
  storeCount: {
    alignItems: 'flex-end',
  },
  storeCountValue: {
    color: Palette.goldBright,
    fontSize: 18,
    fontWeight: '800',
  },
  storeCountLabel: {
    color: Palette.textMuted,
    fontSize: 10,
  },
});
