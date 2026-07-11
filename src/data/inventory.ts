import type { Product, Store } from '@/types/inventory';

export const initialProducts: Product[] = [
  {
    id: 'p-101',
    name: 'ASUS ROG Strix B650E-F Gaming WiFi',
    category: 'AMD B650E · ATX',
    sku: 'AS-B650EF',
    price: 9990,
    stock: 12,
    symbol: 'A',
    image: require('@/assets/images/products/asus-rog-strix-b650e-f.png'),
  },
  {
    id: 'p-102',
    name: 'MSI MAG B650 Tomahawk WiFi',
    category: 'AMD B650 · ATX',
    sku: 'MS-B650-TH',
    price: 7490,
    stock: 8,
    symbol: 'T',
    image: require('@/assets/images/products/msi-mag-b650-tomahawk.png'),
  },
  {
    id: 'p-103',
    name: 'MSI MAG B650M Mortar WiFi',
    category: 'AMD B650 · Micro-ATX',
    sku: 'MS-B650M-MT',
    price: 6990,
    stock: 16,
    symbol: 'M',
    image: require('@/assets/images/products/msi-mag-b650m-mortar.png'),
  },
  {
    id: 'p-104',
    name: 'ASRock B650M Pro RS WiFi',
    category: 'AMD B650 · Micro-ATX',
    sku: 'AR-B650M-RS',
    price: 5390,
    stock: 5,
    symbol: 'R',
    image: require('@/assets/images/products/asrock-b650m-pro-rs.png'),
  },
];

export const stores: Store[] = [
  { id: 's-1', name: 'Central Flagship', location: 'Bangkok', items: 46 },
  { id: 's-2', name: 'North Warehouse', location: 'Chiang Mai', items: 38 },
  { id: 's-3', name: 'Online Fulfilment', location: 'Nonthaburi', items: 72 },
];
