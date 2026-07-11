import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Palette, Radius, Spacing } from '@/constants/theme';
import type { Product } from '@/types/inventory';

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const lowStock = product.stock <= 8;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${product.name}, ${product.stock} items in stock`}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}>
      <View style={styles.thumbnail}>
        <Image
          accessibilityLabel={`${product.name} motherboard`}
          source={product.image}
          style={styles.productImage}
          contentFit="contain"
          transition={150}
        />
      </View>

      <View style={styles.details}>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        <Text style={styles.meta} numberOfLines={1}>
          {product.category} · {product.sku}
        </Text>
        <View style={styles.bottomRow}>
          <Text style={styles.price}>฿{product.price.toLocaleString('en-US')}</Text>
          <View style={[styles.stockBadge, lowStock && styles.lowStockBadge]}>
            <Text style={[styles.stockText, lowStock && styles.lowStockText]}>
              {lowStock ? 'Low · ' : ''}{product.stock} in stock
            </Text>
          </View>
        </View>
      </View>

      <Text style={styles.chevron}>›</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 124,
    flexDirection: 'row',
    alignItems: 'center',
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
    width: 88,
    height: 96,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.sm,
    backgroundColor: '#F3F0E8',
    borderWidth: 1,
    borderColor: Palette.goldMuted,
    padding: 4,
  },
  productImage: {
    width: '100%',
    height: '100%',
  },
  details: {
    flex: 1,
    minWidth: 0,
    gap: 5,
  },
  name: {
    color: Palette.text,
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '700',
  },
  meta: {
    color: Palette.textMuted,
    fontSize: 12,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
    marginTop: 4,
  },
  price: {
    color: Palette.goldBright,
    fontSize: 15,
    fontWeight: '800',
  },
  stockBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: Radius.pill,
    backgroundColor: '#17241A',
  },
  lowStockBadge: {
    backgroundColor: '#2A1B12',
  },
  stockText: {
    color: Palette.success,
    fontSize: 10,
    fontWeight: '700',
  },
  lowStockText: {
    color: Palette.warning,
  },
  chevron: {
    color: Palette.gold,
    fontSize: 28,
    lineHeight: 30,
  },
});
