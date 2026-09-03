import { Image } from 'expo-image';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';

import { Palette, Radius, Spacing } from '@/constants/theme';
import type { Product } from '@/types/inventory';

type ProductCardProps = {
  product: Product;
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => Promise<void>;
  canManage: boolean;
  isDeleting: boolean;
};

export function ProductCard({
  product,
  onEdit,
  onDelete,
  canManage,
  isDeleting,
}: ProductCardProps) {
  const lowStock = product.badge_status === 'Low in stock';
  const updatedLabel = formatLastUpdate(product.lastUpdate);

  const confirmDelete = () => {
    const message = `Delete ${product.name}? This cannot be undone.`;
    const runDelete = () =>
      void onDelete(product).catch((deleteError) => {
        const errorMessage =
          deleteError instanceof Error ? deleteError.message : 'Unable to delete product.';

        if (process.env.EXPO_OS === 'web' && typeof window !== 'undefined') {
          window.alert(errorMessage);
          return;
        }

        Alert.alert('Delete failed', errorMessage);
      });

    if (process.env.EXPO_OS === 'web' && typeof window !== 'undefined') {
      if (window.confirm(message)) {
        runDelete();
      }
      return;
    }

    Alert.alert('Delete product', message, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: runDelete },
    ]);
  };

  return (
    <View
      accessibilityLabel={`${product.name}, ID ${product.id}, SKU ${product.sku}, ${product.stock_text}, ${product.location_text}, ${product.badge_status}`}
      style={styles.card}>
      <View style={styles.thumbnail}>
        <Image
          accessibilityLabel={`${product.name} mainboard`}
          source={product.image_url}
          style={styles.productImage}
          contentFit="contain"
        />
        <View style={styles.skuTag}>
          <Text selectable style={styles.skuTagText}>{product.sku}</Text>
        </View>
      </View>

      <View style={styles.details}>
        <View style={styles.identityRow}>
          <Text selectable style={styles.identityText} numberOfLines={1}>
            ID {product.id}
          </Text>
          <Text selectable style={styles.identityText} numberOfLines={1}>
            SKU {product.sku}
          </Text>
        </View>

        <Text selectable style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>

        <View style={styles.dataRows}>
          <DataRow label="Category" value={product.category} />
          <DataRow label="Stock" value={product.stock_text} />
          <DataRow label="Stores" value={product.location_text} />
        </View>

        <View style={styles.bottomRow}>
          <Text selectable style={styles.price}>฿{product.price.toLocaleString('en-US')}</Text>
          <View style={styles.cardActions}>
            <View style={[styles.stockBadge, lowStock && styles.lowStockBadge]}>
              <View style={[styles.badgeDot, lowStock && styles.lowStockDot]} />
              <Text style={[styles.stockText, lowStock && styles.lowStockText]}>
                {product.badge_status}
              </Text>
            </View>
          </View>
        </View>

        <Text selectable style={styles.updatedText} numberOfLines={1}>
          {updatedLabel}
        </Text>

        {canManage && (
          <View style={styles.manageRow}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Edit ${product.name}`}
              disabled={isDeleting}
              onPress={() => onEdit(product)}
              style={({ pressed }) => [styles.editButton, pressed && styles.cardPressed]}>
              <Text style={styles.editText}>Edit</Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Delete ${product.name}`}
              disabled={isDeleting}
              onPress={confirmDelete}
              style={({ pressed }) => [
                styles.deleteButton,
                isDeleting && styles.disabled,
                pressed && styles.cardPressed,
              ]}>
              <Text style={styles.deleteText}>{isDeleting ? 'Deleting...' : 'Delete'}</Text>
            </Pressable>
          </View>
        )}
      </View>
    </View>
  );
}

function formatLastUpdate(value?: string | null) {
  if (!value) {
    return 'Updated from local preview';
  }

  const date = new Date(value.includes('T') ? value : value.replace(' ', 'T'));

  if (Number.isNaN(date.getTime())) {
    return 'Update time unavailable';
  }

  return `Updated ${date.toLocaleString('en-GB', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  })}`;
}

type DataRowProps = {
  label: string;
  value: string;
};

function DataRow({ label, value }: DataRowProps) {
  return (
    <View style={styles.dataRow}>
      <Text style={styles.dataLabel}>{label}</Text>
      <Text selectable style={styles.dataValue} numberOfLines={1}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 178,
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: Spacing.md,
    padding: Spacing.md,
    borderRadius: Radius.md,
    backgroundColor: Palette.surface,
    borderWidth: 1,
    borderColor: Palette.border,
  },
  cardPressed: {
    backgroundColor: Palette.surfacePressed,
  },
  thumbnail: {
    width: 96,
    minHeight: 148,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.sm,
    backgroundColor: '#EDF1F4',
    padding: 6,
    overflow: 'hidden',
  },
  productImage: {
    width: '100%',
    height: 96,
  },
  skuTag: {
    maxWidth: '100%',
    borderRadius: Radius.sm,
    backgroundColor: Palette.ink,
    paddingHorizontal: 6,
    paddingVertical: 3,
  },
  skuTagText: {
    color: Palette.accent,
    fontSize: 8,
    fontWeight: '900',
    letterSpacing: 0.3,
  },
  details: {
    flex: 1,
    minWidth: 0,
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  identityRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  identityText: {
    color: Palette.info,
    fontSize: 9,
    lineHeight: 12,
    fontWeight: '800',
  },
  name: {
    color: Palette.text,
    fontSize: 14,
    lineHeight: 18,
    fontWeight: '800',
  },
  dataRows: {
    gap: 3,
  },
  dataRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  dataLabel: {
    width: 52,
    color: Palette.textMuted,
    fontSize: 10,
  },
  dataValue: {
    flex: 1,
    color: Palette.text,
    fontSize: 10,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  price: {
    color: Palette.accent,
    fontSize: 14,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  updatedText: {
    color: Palette.textMuted,
    fontSize: 9,
    lineHeight: 12,
  },
  cardActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  editText: {
    color: Palette.ink,
    fontSize: 10,
    fontWeight: '900',
  },
  manageRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  editButton: {
    minHeight: 32,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.sm,
    backgroundColor: Palette.info,
  },
  deleteButton: {
    minHeight: 32,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.sm,
    backgroundColor: Palette.danger,
  },
  deleteText: {
    color: Palette.ink,
    fontSize: 10,
    fontWeight: '900',
  },
  disabled: {
    opacity: 0.55,
  },
  stockBadge: {
    maxWidth: 100,
    minHeight: 28,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 8,
    borderRadius: Radius.pill,
    backgroundColor: '#152A22',
  },
  lowStockBadge: {
    backgroundColor: '#322417',
  },
  badgeDot: {
    width: 6,
    height: 6,
    borderRadius: Radius.pill,
    backgroundColor: Palette.success,
  },
  lowStockDot: {
    backgroundColor: Palette.warning,
  },
  stockText: {
    flexShrink: 1,
    color: Palette.success,
    fontSize: 9,
    fontWeight: '900',
  },
  lowStockText: {
    color: Palette.warning,
  },
});
