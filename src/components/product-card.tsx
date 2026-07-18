import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Palette, Radius, Spacing } from '@/constants/theme';
import type { Product } from '@/types/inventory';

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const lowStock = product.badge_status === 'Low in stock';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${product.name}, ${product.stock_text}, ${product.location_text}, ${product.badge_status}`}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}>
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
        <Text selectable style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>

        <View style={styles.dataRows}>
          <DataRow label="Stock" value={product.stock_text} />
          <DataRow label="Category" value={product.category} />
          <DataRow label="Location" value={product.location_text} />
        </View>

        <View style={styles.bottomRow}>
          <Text selectable style={styles.price}>฿{product.price.toLocaleString('en-US')}</Text>
          <View style={[styles.stockBadge, lowStock && styles.lowStockBadge]}>
            <View style={[styles.badgeDot, lowStock && styles.lowStockDot]} />
            <Text style={[styles.stockText, lowStock && styles.lowStockText]}>
              {product.badge_status}
            </Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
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
    minHeight: 158,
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
    minHeight: 128,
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
    width: 54,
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
