import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Palette, Radius, Spacing } from '@/constants/theme';
import type { AppSection } from '@/types/inventory';

type TopNavigationProps = {
  title: string;
  menuOpen: boolean;
  onToggleMenu: () => void;
  onSelect: (section: AppSection) => void;
};

const menuItems: { key: AppSection; label: string }[] = [
  { key: 'home', label: 'Dashboard' },
  { key: 'products', label: 'Products' },
  { key: 'stores', label: 'Stores' },
  { key: 'finance', label: 'Finance' },
];

export function TopNavigation({ title, menuOpen, onToggleMenu, onSelect }: TopNavigationProps) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.bar}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onPress={onToggleMenu}
          style={({ pressed }) => [styles.menuButton, pressed && styles.pressed]}>
          <View style={styles.menuLine} />
          <View style={[styles.menuLine, styles.menuLineShort]} />
          <View style={styles.menuLine} />
        </Pressable>

        <View style={styles.titleGroup}>
          <Text style={styles.brand}>AURUM</Text>
          <Text style={styles.title}>{title}</Text>
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Open Kritsana's profile"
          style={({ pressed }) => [styles.avatar, pressed && styles.pressed]}>
          <Text style={styles.avatarText}>KR</Text>
        </Pressable>
      </View>

      {menuOpen && (
        <View style={styles.menuPanel} accessibilityRole="menu">
          <Text style={styles.menuHeading}>Navigation</Text>
          {menuItems.map((item) => (
            <Pressable
              key={item.key}
              accessibilityRole="menuitem"
              onPress={() => onSelect(item.key)}
              style={({ pressed }) => [styles.menuItem, pressed && styles.menuItemPressed]}>
              <Text style={styles.menuItemText}>{item.label}</Text>
              <Text style={styles.chevron}>›</Text>
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    zIndex: 20,
  },
  bar: {
    minHeight: 68,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: Palette.border,
    backgroundColor: Palette.inkRaised,
    paddingHorizontal: Spacing.lg,
  },
  menuButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    borderRadius: Radius.sm,
  },
  menuLine: {
    width: 20,
    height: 2,
    borderRadius: Radius.pill,
    backgroundColor: Palette.gold,
  },
  menuLineShort: {
    width: 13,
    alignSelf: 'center',
    marginLeft: -7,
  },
  titleGroup: {
    alignItems: 'center',
    gap: 2,
  },
  brand: {
    color: Palette.gold,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 2,
  },
  title: {
    color: Palette.text,
    fontSize: 17,
    fontWeight: '700',
  },
  avatar: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.pill,
    backgroundColor: Palette.gold,
  },
  avatarText: {
    color: Palette.ink,
    fontSize: 12,
    fontWeight: '900',
  },
  pressed: {
    opacity: 0.65,
  },
  menuPanel: {
    position: 'absolute',
    top: 68,
    left: Spacing.md,
    width: 236,
    backgroundColor: Palette.surface,
    borderRadius: Radius.md,
    padding: Spacing.sm,
    borderWidth: 1,
    borderColor: Palette.goldMuted,
    shadowColor: '#000000',
    shadowOpacity: 0.4,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 8,
  },
  menuHeading: {
    color: Palette.gold,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.2,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    textTransform: 'uppercase',
  },
  menuItem: {
    minHeight: 46,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.sm,
  },
  menuItemPressed: {
    backgroundColor: Palette.surfacePressed,
  },
  menuItemText: {
    color: Palette.text,
    fontSize: 15,
    fontWeight: '600',
  },
  chevron: {
    color: Palette.gold,
    fontSize: 24,
    lineHeight: 26,
  },
});
