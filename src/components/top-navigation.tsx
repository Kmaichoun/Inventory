import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Palette, Radius, Spacing } from '@/constants/theme';
import type { AppSection, AuthUser } from '@/types/inventory';

type TopNavigationProps = {
  title: string;
  menuOpen: boolean;
  onToggleMenu: () => void;
  onSelect: (section: AppSection) => void;
  user: AuthUser;
  onLogout: () => void;
};

const menuItems: { key: AppSection; label: string }[] = [
  { key: 'home', label: 'Home' },
  { key: 'add', label: 'Add product' },
  { key: 'products', label: 'Mainboards' },
  { key: 'categories', label: 'Categories' },
];

export function TopNavigation({
  title,
  menuOpen,
  onToggleMenu,
  onSelect,
  user,
  onLogout,
}: TopNavigationProps) {
  const canManageProducts = user.role === 'admin';
  const visibleMenuItems = canManageProducts
    ? menuItems
    : menuItems.filter((item) => item.key !== 'add');
  const displayName = user.name?.trim() || user.username;
  const initials = displayName
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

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
          <Text style={styles.brand}>AURUM / STOCK</Text>
          <Text selectable style={styles.title}>{title}</Text>
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Sign out ${displayName}`}
          onPress={onLogout}
          style={({ pressed }) => [styles.avatar, pressed && styles.pressed]}>
          <Text style={styles.avatarText}>{initials}</Text>
        </Pressable>
      </View>

      {menuOpen && (
        <View style={styles.menuPanel} accessibilityRole="menu">
          <Text style={styles.menuHeading}>Jump to</Text>
          <Text selectable style={styles.userName}>{displayName}</Text>
          <Text selectable style={styles.userRole}>@{user.username} · {user.role}</Text>
          {visibleMenuItems.map((item) => (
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
    minHeight: 72,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: Palette.border,
    backgroundColor: Palette.ink,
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
    backgroundColor: Palette.accent,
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
    top: 72,
    left: Spacing.md,
    width: 236,
    backgroundColor: Palette.surfaceRaised,
    borderRadius: Radius.md,
    padding: Spacing.sm,
    borderWidth: 1,
    borderColor: Palette.border,
    boxShadow: '0 8px 8px rgba(0, 0, 0, 0.32)',
  },
  menuHeading: {
    color: Palette.accent,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.2,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    textTransform: 'uppercase',
  },
  userRole: {
    color: Palette.textMuted,
    fontSize: 11,
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.sm,
  },
  userName: {
    color: Palette.text,
    fontSize: 13,
    fontWeight: '800',
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.xs,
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
    color: Palette.accent,
    fontSize: 24,
    lineHeight: 26,
  },
});
