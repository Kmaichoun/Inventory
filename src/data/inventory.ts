import productData from '../../products.json';

import type { Product } from '@/types/inventory';

export const fallbackProducts = productData as Product[];

export const PRODUCTS_URL =
  process.env.EXPO_PUBLIC_PRODUCTS_URL ??
  'http://119.59.102.161:3054/api/products';

export const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_URL ?? PRODUCTS_URL.replace(/\/products\/?$/, '');
