import { useMemo, useState } from 'react';

import { initialProducts } from '@/data/inventory';
import type { AppSection, Product } from '@/types/inventory';

export function useInventory() {
  const [activeSection, setActiveSection] = useState<AppSection>('products');
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [lowStockOnly, setLowStockOnly] = useState(false);
  const [products, setProducts] = useState<Product[]>(initialProducts);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return products.filter((product) => {
      const matchesQuery =
        normalizedQuery.length === 0 ||
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.category.toLowerCase().includes(normalizedQuery) ||
        product.sku.toLowerCase().includes(normalizedQuery);
      const matchesStock = !lowStockOnly || product.stock <= 8;

      return matchesQuery && matchesStock;
    });
  }, [lowStockOnly, products, query]);

  const selectSection = (section: AppSection) => {
    setActiveSection(section);
    setMenuOpen(false);
  };

  const addSampleProduct = () => {
    const nextNumber = products.length + 1;
    const newProduct: Product = {
      id: `p-${100 + nextNumber}`,
      name: `Aurum Sample ${nextNumber}`,
      category: 'New arrival',
      sku: `AU-NEW-${String(nextNumber).padStart(2, '0')}`,
      price: 990 + nextNumber * 100,
      stock: 12,
      symbol: 'A',
      image: initialProducts[0].image,
    };

    setProducts((current) => [newProduct, ...current]);
    setQuery('');
    setLowStockOnly(false);
  };

  return {
    activeSection,
    addSampleProduct,
    closeMenu: () => setMenuOpen(false),
    filteredProducts,
    lowStockOnly,
    menuOpen,
    products,
    query,
    selectSection,
    setQuery,
    toggleLowStock: () => setLowStockOnly((active) => !active),
    toggleMenu: () => setMenuOpen((open) => !open),
  };
}
