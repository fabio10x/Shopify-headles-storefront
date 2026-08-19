export interface MoneyV2 {
  amount: string;
  currencyCode: string;
}

export interface Image {
  id: string;
  url: string;
  altText?: string | null;
  width?: number;
  height?: number;
}

export interface SelectedOption {
  name: string;
  value: string;
}

export interface ProductVariant {
  id: string;
  title: string;
  availableForSale: boolean;
  price: MoneyV2;
  compareAtPrice?: MoneyV2 | null;
  selectedOptions: SelectedOption[];
  image?: Image | null;
  sku: string;
  quantityAvailable: number;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  content: string;
  verifiedPurchase: boolean;
  avatar?: string;
}

export interface Product {
  id: string;
  title: string;
  handle: string;
  description: string;
  descriptionHtml?: string;
  vendor: string;
  productType: string;
  category: string;
  tags: string[];
  totalInventory: number;
  availableForSale: boolean;
  priceRange: {
    minVariantPrice: MoneyV2;
    maxVariantPrice: MoneyV2;
  };
  compareAtPriceRange?: {
    minVariantPrice: MoneyV2;
    maxVariantPrice: MoneyV2;
  } | null;
  images: {
    edges: { node: Image }[];
  };
  options: {
    id: string;
    name: string;
    values: string[];
  }[];
  variants: {
    edges: { node: ProductVariant }[];
  };
  badge?: string; // 'NEW', 'SALE', 'BESTSELLER', 'LIMITED'
  featured?: boolean;
  rating: number;
  reviewsCount: number;
  reviews?: Review[];
  materials?: string;
  care?: string;
  sizingInfo?: string;
  shippingInfo?: string;
}

export interface Collection {
  id: string;
  handle: string;
  title: string;
  description: string;
  image?: Image;
  productsCount: number;
}

export interface CartLine {
  id: string;
  quantity: number;
  merchandise: ProductVariant & {
    product: {
      id: string;
      title: string;
      handle: string;
      featuredImage?: Image | null;
    };
  };
  cost: {
    totalAmount: MoneyV2;
    subtotalAmount: MoneyV2;
    amountPerQuantity: MoneyV2;
    compareAtAmountPerQuantity?: MoneyV2 | null;
  };
  attributes?: { key: string; value: string }[];
}

export interface Cart {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  lines: {
    edges: { node: CartLine }[];
  };
  cost: {
    totalAmount: MoneyV2;
    subtotalAmount: MoneyV2;
    totalTaxAmount?: MoneyV2 | null;
    totalShippingAmount?: MoneyV2 | null;
  };
  discountCodes: {
    code: string;
    applicable: boolean;
    percentage?: number;
  }[];
  note?: string;
}

export interface FilterState {
  searchQuery: string;
  category: string;
  priceRange: [number, number];
  availability: 'all' | 'in-stock' | 'sale';
  colors: string[];
  sizes: string[];
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'newest';
}

export interface GraphQLRequestPayload {
  query: string;
  variables?: Record<string, any>;
}

export interface ShopifyConfig {
  storeDomain: string;
  storefrontAccessToken: string;
  apiVersion: string;
  isCustomConfigured: boolean;
}
