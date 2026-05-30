import type { Product, Cart, CartLine, ProductVariant, Image, CartLineVariantSibling } from "./types";

type Edges<T> = { edges: Array<{ node: T }> };

type RawImage = Image;
type RawVariantNode = Omit<ProductVariant, "image"> & { image: RawImage | null };
type RawProduct = Omit<Product, "variants" | "images"> & {
  variants: Edges<RawVariantNode>;
  images: Edges<RawImage>;
};

type RawCartLineSibling = Omit<CartLineVariantSibling, "image"> & { image: Image | null };
type RawCartLineProduct = {
  id: string;
  handle: string;
  title: string;
  options: Array<{ name: string; values: string[] }>;
  variants: Edges<RawCartLineSibling>;
};
type RawCartLineMerchandise = {
  id: string;
  title: string;
  selectedOptions: Array<{ name: string; value: string }>;
  product: RawCartLineProduct;
  image: Image | null;
  price: { amount: string; currencyCode: string };
};
type RawCartLineNode = {
  id: string;
  quantity: number;
  merchandise: RawCartLineMerchandise;
  cost: { totalAmount: { amount: string; currencyCode: string } };
};
type RawCart = Omit<Cart, "lines"> & { lines: Edges<RawCartLineNode> };

export function normalizeProduct(raw: RawProduct | null | undefined): Product | null {
  if (!raw) return null;
  return {
    ...raw,
    variants: raw.variants.edges.map((e) => e.node),
    images: raw.images.edges.map((e) => e.node)
  };
}

function flattenCartLine(raw: RawCartLineNode): CartLine {
  return {
    id: raw.id,
    quantity: raw.quantity,
    cost: raw.cost,
    merchandise: {
      ...raw.merchandise,
      product: {
        ...raw.merchandise.product,
        variants: raw.merchandise.product.variants.edges.map((e) => e.node)
      }
    }
  };
}

export function normalizeCart(raw: RawCart | null | undefined): Cart | null {
  if (!raw) return null;
  return {
    ...raw,
    lines: raw.lines.edges.map((e) => flattenCartLine(e.node))
  };
}
