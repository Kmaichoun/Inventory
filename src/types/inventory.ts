export type AppSection = 'home' | 'products' | 'stores' | 'finance';

export type Product = {
  id: string;
  name: string;
  category: string;
  sku: string;
  price: number;
  stock: number;
  symbol: string;
  image: number;
};

export type Store = {
  id: string;
  name: string;
  location: string;
  items: number;
};
