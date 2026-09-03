import { fetch } from 'expo/fetch';
import { useCallback, useEffect, useMemo, useState } from 'react';

import { fallbackProducts, PRODUCTS_URL } from '@/data/inventory';
import type {
  AppSection,
  CatalogMode,
  Product,
  ProductDraft,
  ProductSort,
  ProductStatus,
} from '@/types/inventory';

type ProductComparator = (first: Product, second: Product) => number;

const byName: ProductComparator = (first, second) => first.name.localeCompare(second.name);
const productSorters: Record<Exclude<ProductSort, 'default'>, ProductComparator> = {
  'price-asc': (first, second) => first.price - second.price || byName(first, second),
  'price-desc': (first, second) => second.price - first.price || byName(first, second),
  'stock-desc': (first, second) => second.stock - first.stock || byName(first, second),
  'stock-asc': (first, second) => first.stock - second.stock || byName(first, second),
};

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
    typeof product.image_url === 'string' &&
    (product.lastUpdate == null || typeof product.lastUpdate === 'string')
  );
}

function isProductSearchResponse(
  value: unknown
): value is { items: Product[]; total: number; page: number; limit: number } {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const response = value as {
    items?: unknown;
    total?: unknown;
    page?: unknown;
    limit?: unknown;
  };

  return (
    Array.isArray(response.items) &&
    response.items.every(isProduct) &&
    typeof response.total === 'number' &&
    typeof response.page === 'number' &&
    typeof response.limit === 'number'
  );
}

export function useInventory(token: string, onUnauthorized: () => void | Promise<void>) {
  const [activeSection, setActiveSection] = useState<AppSection>('products');
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [lowStockOnly, setLowStockOnly] = useState(false);
  const [sortOption, setSortOption] = useState<ProductSort>('default');
  const [products, setProducts] = useState<Product[]>(fallbackProducts);
  const [catalogMode, setCatalogMode] = useState<CatalogMode>('fallback');
  const [catalogError, setCatalogError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [lastUpdatedAt, setLastUpdatedAt] = useState<Date | null>(null);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [totalProducts, setTotalProducts] = useState(fallbackProducts.length);
  const [deletingProductId, setDeletingProductId] = useState<string | null>(null);

  const fetchProducts = useCallback(
    async (signal?: AbortSignal, searchQuery = '') => {
      setIsLoading(true);

      try {
        const params = new URLSearchParams({
          q: searchQuery.trim(),
          page: '1',
          limit: '50',
        });
        const response = await fetch(`${PRODUCTS_URL}?${params.toString()}`, {
          headers: {
            Accept: 'application/json',
            Authorization: `Bearer ${token}`,
          },
          signal,
        });

        if (response.status === 401) {
          void onUnauthorized();
          throw new Error('Your session has expired. Please sign in again.');
        }

        if (!response.ok) {
          throw new Error(`Cloud API returned HTTP ${response.status}`);
        }

        const data: unknown = await response.json();
        const items = Array.isArray(data) && data.every(isProduct)
          ? data
          : isProductSearchResponse(data)
            ? data.items
            : null;
        const total = isProductSearchResponse(data) ? data.total : items?.length;

        if (!items || typeof total !== 'number') {
          throw new Error('Cloud API returned an invalid product format');
        }

        setProducts(items);
        setTotalProducts(total);
        setCatalogMode('remote');
        setCatalogError(null);
        setLastUpdatedAt(new Date());
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') {
          return;
        }

        setCatalogMode('fallback');
        setProducts(fallbackProducts);
        setTotalProducts(fallbackProducts.length);
        setCatalogError(error instanceof Error ? error.message : 'Unable to load products');
      } finally {
        if (!signal?.aborted) {
          setIsLoading(false);
        }
      }
    },
    [onUnauthorized, token]
  );

  useEffect(() => {
    const controller = new AbortController();
    const requestTimer = setTimeout(() => {
      void fetchProducts(controller.signal, query);
    }, query.trim() ? 300 : 0);

    return () => {
      clearTimeout(requestTimer);
      controller.abort();
    };
  }, [fetchProducts, query]);

  const refreshProducts = useCallback(() => {
    setIsLoading(true);
    setCatalogError(null);
    void fetchProducts(undefined, query);
  }, [fetchProducts, query]);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    const matchingProducts = products.filter((product) => {
      const matchesQuery =
        catalogMode === 'remote' ||
        normalizedQuery.length === 0 ||
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.category.toLowerCase().includes(normalizedQuery) ||
        product.sku.toLowerCase().includes(normalizedQuery);
      const matchesStock = !lowStockOnly || product.badge_status === 'Low in stock';

      return matchesQuery && matchesStock;
    });

    const sorter = sortOption === 'default' ? null : productSorters[sortOption];
    return sorter ? [...matchingProducts].sort(sorter) : matchingProducts;
  }, [catalogMode, lowStockOnly, products, query, sortOption]);

  const selectSection = (section: AppSection) => {
    setEditingProduct(null);
    setActiveSection(section);
    setMenuOpen(false);
  };

  const requestProductMutation = useCallback(
    async (draft: ProductDraft, productId?: string) => {
      const url = productId
        ? `${PRODUCTS_URL}/${encodeURIComponent(productId)}`
        : PRODUCTS_URL;
      const response = await fetch(url, {
        method: productId ? 'PUT' : 'POST',
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: draft.name,
          category: draft.category,
          sku: draft.sku,
          price: draft.price,
          stock: draft.stock,
          location_count: draft.locationCount,
          image_url: draft.imageUrl,
        }),
      });

      const result = (await response.json().catch(() => null)) as { error?: string } | null;

      if (response.status === 401) {
        void onUnauthorized();
        throw new Error('Your session has expired. Please sign in again.');
      }

      if (!response.ok) {
        throw new Error(result?.error ?? `Cloud API returned HTTP ${response.status}`);
      }

      await fetchProducts(undefined, '');
      setQuery('');
      setLowStockOnly(false);
      setSortOption('default');
      setEditingProduct(null);
      setActiveSection('products');
      setMenuOpen(false);
    },
    [fetchProducts, onUnauthorized, token]
  );

  const addProduct = useCallback(
    (draft: ProductDraft) => requestProductMutation(draft),
    [requestProductMutation]
  );

  const editProduct = useCallback(
    (draft: ProductDraft) => {
      if (!editingProduct) {
        return Promise.reject(new Error('Select a product before editing'));
      }

      return requestProductMutation(draft, editingProduct.id);
    },
    [editingProduct, requestProductMutation]
  );

  const startAddProduct = () => {
    setEditingProduct(null);
    setActiveSection('add');
    setMenuOpen(false);
  };

  const startEditProduct = (product: Product) => {
    setEditingProduct(product);
    setActiveSection('add');
    setMenuOpen(false);
  };

  const deleteProduct = useCallback(
    async (product: Product) => {
      setDeletingProductId(product.id);

      try {
        const response = await fetch(`${PRODUCTS_URL}/${encodeURIComponent(product.id)}`, {
          method: 'DELETE',
          headers: {
            Accept: 'application/json',
            Authorization: `Bearer ${token}`,
          },
        });
        const result = (await response.json().catch(() => null)) as { error?: string } | null;

        if (response.status === 401) {
          void onUnauthorized();
          throw new Error('Your session has expired. Please sign in again.');
        }

        if (!response.ok) {
          throw new Error(result?.error ?? `Delete failed with HTTP ${response.status}`);
        }

        await fetchProducts(undefined, query);
      } finally {
        setDeletingProductId(null);
      }
    },
    [fetchProducts, onUnauthorized, query, token]
  );

  return {
    activeSection,
    addProduct,
    catalogError,
    catalogMode,
    closeMenu: () => setMenuOpen(false),
    deleteProduct,
    deletingProductId,
    editProduct,
    editingProduct,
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
    setSortOption,
    sortOption,
    startAddProduct,
    startEditProduct,
    totalProducts,
    clearFilters: () => {
      setLowStockOnly(false);
      setSortOption('default');
    },
    toggleLowStock: () => setLowStockOnly((active) => !active),
    toggleMenu: () => setMenuOpen((open) => !open),
  };
}
