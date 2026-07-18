import productData from '../../products.json';

import type { Product } from '@/types/inventory';

export const fallbackProducts = productData as Product[];

export const PRODUCTS_URL =
  process.env.EXPO_PUBLIC_PRODUCTS_URL ??
  'https://raw.githubusercontent.com/Kmaichoun/Inventory/main/products.json';