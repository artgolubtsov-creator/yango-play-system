import type { CartLine, CartLineVariantSibling, Money } from "./types";

export function calcLineSubtotal(price: Pick<Money, "amount">, qty: number): number {
  return Number.parseFloat(price.amount) * qty;
}

export function itemQuantity(lines: Array<Pick<CartLine, "quantity">>): number {
  return lines.reduce((sum, line) => sum + line.quantity, 0);
}

/**
 * Resolve the sibling variant matching the line's current selectedOptions
 * with one option (by name) swapped to a new value. Returns null when no
 * exact match is found.
 */
export function siblingByOptionValue(
  line: Pick<CartLine, "merchandise">,
  optionName: string,
  newValue: string
): CartLineVariantSibling | null {
  const current = line.merchandise.selectedOptions;
  return (
    line.merchandise.product.variants.find((v) =>
      v.selectedOptions.every((opt) =>
        opt.name === optionName ? opt.value === newValue : current.find((c) => c.name === opt.name)?.value === opt.value
      )
    ) ?? null
  );
}

export function formatLineSummary(count: number): string {
  return `${count} item${count === 1 ? "" : "s"}`;
}
