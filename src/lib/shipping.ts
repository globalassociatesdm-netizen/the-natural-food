export const BASE_SHIPPING_WEIGHT_GRAMS = 1000; // 1 kg
export const BASE_SHIPPING_FEE = 100; // ₹100 up to 1 kg
export const EXTRA_WEIGHT_STEP_GRAMS = 500; // every extra 500 g
export const EXTRA_WEIGHT_STEP_FEE = 50; // ₹50 per extra 500 g

export interface WeightCalculableItem {
  weight?: string;
  variant?: {
    weight?: string;
  };
  quantity: number;
}

/**
 * Parses a variant weight label (e.g., "250g", "1kg", "1.2kg (6x200g Jars)", "2kg Combo (4 x 500g)")
 * into integer grams. Defaults to 500g if unparseable.
 */
export function parseWeightToGrams(weightLabel?: string): number {
  if (!weightLabel) return 500;

  const leadingMatch = weightLabel.match(/^\s*([\d.]+)\s*(kg|kgs|kilograms?|g|gm|gms|grams?)\b/i);
  const match =
    leadingMatch || weightLabel.match(/([\d.]+)\s*(kg|kgs|kilograms?|g|gm|gms|grams?)\b/i);

  if (!match) return 500;

  const numericValue = parseFloat(match[1]);
  if (Number.isNaN(numericValue) || numericValue <= 0) return 500;

  const unit = match[2].toLowerCase();
  const multiplier = unit.startsWith("k") ? 1000 : 1;
  return Math.round(numericValue * multiplier);
}

/**
 * Calculates total package weight in grams for all items in an order or cart.
 */
export function calculatePackageWeightGrams(items: WeightCalculableItem[]): number {
  return items.reduce((total, item) => {
    const qty = Math.max(0, item.quantity || 0);
    if (qty === 0) return total;
    const weightStr = item.variant?.weight ?? item.weight;
    return total + parseWeightToGrams(weightStr) * qty;
  }, 0);
}

/**
 * Delivery Charges (Applicable to All Orders):
 * - Delivery is not free.
 * - Up to 1 kg (1000g): ₹100
 * - Above 1 kg: +₹50 for every extra 500 grams (rounded up per 500g slab)
 */
export function calculateWeightBasedShippingFee(totalWeightGrams: number): number {
  if (totalWeightGrams <= 0) return 0;
  if (totalWeightGrams <= BASE_SHIPPING_WEIGHT_GRAMS) {
    return BASE_SHIPPING_FEE;
  }

  const extraGrams = totalWeightGrams - BASE_SHIPPING_WEIGHT_GRAMS;
  const extraSlabs = Math.ceil(extraGrams / EXTRA_WEIGHT_STEP_GRAMS);
  return BASE_SHIPPING_FEE + extraSlabs * EXTRA_WEIGHT_STEP_FEE;
}

/**
 * Formats grams cleanly into grams or kilograms for display (e.g., "750 g", "1.5 kg").
 */
export function formatPackageWeight(totalWeightGrams: number): string {
  if (totalWeightGrams <= 0) return "0 g";
  if (totalWeightGrams < 1000) return `${totalWeightGrams} g`;
  const kg = Math.round((totalWeightGrams / 1000) * 100) / 100;
  return `${kg} kg`;
}
