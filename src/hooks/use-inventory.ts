import { fetch } from 'expo/fetch';
import { useCallback, useEffect, useMemo, useState } from 'react';

import { fallbackProducts, PRODUCTS_URL } from '@/data/inventory';
import type {
  AppSection,
  CatalogMode,
  Product,
  ProductDraft,
  ProductStatus,
} from '@/types/inventory';

function isProduct(value: unknown): value is Product {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const product = value as Partial<Product>;
  const validStatus: ProductStatus[] = ['Active', 'Low in stock'];

  return (
    typeof product.id === 'string' &&
    typeof product.name === 'string' &&
    typeof product.category === 'string' &&
    typeof product.sku === 'string' &&
    typeof product.price === 'number' &&
    typeof product.stock === 'number' &&
    typeof product.stock_text === 'string' &&
    typeof product.location_count === 'number' &&
    typeof product.location_text === 'string' &&
    typeof product.badge_status === 'string' &&
    validStatus.includes(product.badge_status as ProductStatus) &&
    typeof product.image_url === 'string'
  );
}

export function useInventory() {
  const [activeSection, setActiveSection] = useState<AppSection>('products');
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [lowStockOnly, setLowStockOnly] = useState(false);
  const [products, setProducts] = useState<Product[]>(fallbackProducts);
  const [catalogMode, setCatalogMode] = useState<CatalogMode>('fallback');
  const [catalogError, setCatalogError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [lastUpdatedAt, setLastUpdatedAt] = useState<Date | null>(null);

  const fetchProducts = useCallback(async (signal?: AbortSignal) => {
    try {
      const response = await fetch(PRODUCTS_URL, {
        headers: { Accept: 'application/json' },
        signal,
      });

      if (!response.ok) {
        throw new Error(`GitHub returned HTTP ${response.status}`);
      }

      const data: unknown = await response.json();

      if (!Array.isArray(data) || data.length === 0 || !data.every(isProduct)) {
        throw new Error('products.json has an invalid product format');
      }

      setProducts(data);
      setCatalogMode('remote');
      setLastUpdatedAt(new Date());
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') {
        return;
      }

      setCatalogMode('fallback');
      setProducts(fallbackProducts);
      setCatalogError(error instanceof Error ? error.message : 'Unable to load products');
    } finally {
      if (!signal?.aborted) {
        setIsLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const requestTimer = setTimeout(() => {
      void fetchProducts(controller.signal);
    }, 0);

    return () => {
      clearTimeout(requestTimer);
      controller.abort();
    };
  }, [fetchProducts]);

  const refreshProducts = useCallback(() => {
    setIsLoading(true);
    setCatalogError(null);
    void fetchProducts();
  }, [fetchProducts]);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return products.filter((product) => {
      const matchesQuery =
        normalizedQuery.length === 0 ||
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.category.toLowerCase().includes(normalizedQuery) ||
        product.sku.toLowerCase().includes(normalizedQuery);
      const matchesStock = !lowStockOnly || product.badge_status === 'Low in stock';

      return matchesQuery && matchesStock;
    });
  }, [lowStockOnly, products, query]);

  const selectSection = (section: AppSection) => {
    setActiveSection(section);
    setMenuOpen(false);
  };

  const addProduct = (draft: ProductDraft) => {
    const status: ProductStatus = draft.stock <= 5 ? 'Low in stock' : 'Active';
    const newProduct: Product = {
      id: `local-${Date.now()}`,
      name: draft.name,
      category: draft.category,
      sku: draft.sku.toUpperCase(),
      price: draft.price,
      stock: draft.stock,
      stock_text: `${draft.stock} in stock`,
      location_count: draft.locationCount,
      location_text: `${draft.locationCount} ${draft.locationCount === 1 ? 'store' : 'stores'}`,
      badge_status: status,
      image_url: fallbackProducts[0].image_url,
    };

    setProducts((current) => [newProduct, ...current]);
    setQuery('');
    setLowStockOnly(false);
    selectSection('products');
  };

  return {
    activeSection,
    addProduct,
    catalogError,
    catalogMode,
    closeMenu: () => setMenuOpen(false),
    filteredProducts,
    isLoading,
    lastUpdatedAt,
    lowStockOnly,
    menuOpen,
    products,
    query,
    refreshProducts,
    selectSection,
    setQuery,
    toggleLowStock: () => setLowStockOnly((active) => !active),
    toggleMenu: () => setMenuOpen((open) => !open),
  };
}
