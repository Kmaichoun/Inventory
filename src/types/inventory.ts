export type AppSection = 'home' | 'add' | 'products' | 'categories';

export type ProductStatus = 'Active' | 'Low in stock';

export type Product = {
  id: string;
  name: string;
  category: string;
  sku: string;
  price: number;
  stock: number;
  stock_text: string;
  location_count: number;
  location_text: string;
  badge_status: ProductStatus;
  image_url: string;
};

export type ProductDraft = {
  name: string;
  category: string;
  sku: string;
  price: number;
  stock: number;
  locationCount: number;
  imageUrl: string;
};

export type CatalogMode = 'remote' | 'fallback';

export type UserRole = 'admin' | 'user';

export type AuthUser = {
  id: string;
  username: string;
  email: string | null;
  role: UserRole;
};

export type AuthSession = {
  token: string;
  user: AuthUser;
};
