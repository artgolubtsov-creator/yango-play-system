export type Money = { amount: string; currencyCode: string };

export type Image = {
  url: string;
  altText: string | null;
  width: number;
  height: number;
};

export type ProductVariant = {
  id: string;
  title: string;
  sku: string | null;
  availableForSale: boolean;
  quantityAvailable: number | null;
  price: Money;
  compareAtPrice: Money | null;
  selectedOptions: Array<{ name: string; value: string }>;
  image: Image | null;
};

export type Product = {
  id: string;
  handle: string;
  title: string;
  descriptionHtml: string;
  description: string;
  vendor: string;
  productType: string;
  tags: string[];
  availableForSale: boolean;
  totalInventory: number | null;
  options: Array<{ name: string; values: string[] }>;
  variants: ProductVariant[];
  images: Image[];
  featuredImage: Image | null;
  priceRange: { minVariantPrice: Money; maxVariantPrice: Money };
};

export type CartLineVariantSibling = {
  id: string;
  title: string;
  availableForSale: boolean;
  selectedOptions: Array<{ name: string; value: string }>;
  image: Image | null;
  price: Money;
};

export type CartLine = {
  id: string;
  quantity: number;
  merchandise: {
    id: string;
    title: string;
    selectedOptions: Array<{ name: string; value: string }>;
    product: {
      id: string;
      handle: string;
      title: string;
      options: Array<{ name: string; values: string[] }>;
      variants: CartLineVariantSibling[];
    };
    image: Image | null;
    price: Money;
  };
  cost: { totalAmount: Money };
};

export type Cart = {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  cost: { subtotalAmount: Money; totalAmount: Money };
  lines: CartLine[];
  note: string | null;
};

export type ShopifyError = {
  message: string;
  extensions?: Record<string, unknown>;
};

export type ShopifyResponse<T> = {
  data?: T;
  errors?: ShopifyError[];
  extensions?: { cost?: { actualQueryCost?: number; throttleStatus?: { currentlyAvailable?: number } } };
};
