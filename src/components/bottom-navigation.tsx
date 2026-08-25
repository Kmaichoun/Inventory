import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Palette, Radius, Spacing } from '@/constants/theme';
import type { AppSection } from '@/types/inventory';

type BottomNavigationProps = {
  active: AppSection;
  onChange: (section: AppSection) => void;
  canManageProducts: boolean;
};

const items: { key: AppSection; label: string; icon: string }[] = [
  { key: 'home', label: 'Home', icon: '⌂' },
  { key: 'add', label: 'Add', icon: '+' },
  { key: 'products', label: 'Products', icon: '▣' },
  { key: 'categories', label: 'Categories', icon: '◫' },
];

export function BottomNavigation({ active, onChange, canManageProducts }: BottomNavigationProps) {
  const visibleItems = canManageProducts ? items : items.filter((item) => item.key !== 'add');

  return (
    <View style={styles.container} accessibilityRole="tablist">
      {visibleItems.map((item) => {
        const selected = item.key === active;

        return (
          <Pressable
            key={item.key}
            accessibilityRole="tab"
            accessibilityLabel={`${item.label} tab`}
            accessibilityState={{ selected }}
            onPress={() => onChange(item.key)}
            style={({ pressed }) => [
              styles.item,
              selected && styles.itemSelected,
              pressed && styles.itemPressed,
            ]}>
            <Text style={[styles.icon, selected && styles.textSelected]}>{item.icon}</Text>
            <Text style={[styles.label, selected && styles.textSelected]}>{item.label}</Text>
            <View style={[styles.indicator, selected && styles.indicatorSelected]} />
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    minHeight: 76,
    borderTopWidth: 1,
    borderTopColor: Palette.border,
    backgroundColor: Palette.ink,
    paddingHorizontal: Spacing.sm,
    paddingTop: Spacing.sm,
  },
  item: {
    flex: 1,
    minHeight: 56,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    borderRadius: Radius.sm,
  },
  itemSelected: {
    backgroundColor: Palette.surfaceRaised,
  },
  itemPressed: {
    opacity: 0.72,
  },
  icon: {
    color: Palette.textMuted,
    fontSize: 20,
    lineHeight: 22,
  },
  label: {
    color: Palette.textMuted,
    fontSize: 11,
    fontWeight: '600',
  },
  textSelected: {
    color: Palette.accent,
  },
  indicator: {
    width: 18,
    height: 2,
    borderRadius: Radius.pill,
    backgroundColor: 'transparent',
    marginTop: 2,
  },
  indicatorSelected: {
    backgroundColor: Palette.accent,
  },
});
