// src/deliveryRules.ts
import type { DeliveryRule } from "./types.js";

export const deliveryRules: DeliveryRule[] = [
  { threshold: 90, fee: 0 },    // Free delivery over $90
  { threshold: 50, fee: 2.95 }, // $2.95 delivery over $50
  { threshold: 0, fee: 4.95 },  // $4.95 delivery under $50
];

export function getDeliveryFee(total: number): number {
  // Sort rules by threshold descending to check highest thresholds first
  const sortedRules = [...deliveryRules].sort((a, b) => b.threshold - a.threshold);
  
  for (const rule of sortedRules) {
    if (total >= rule.threshold) {
      return rule.fee;
    }
  }
  
  // Fallback (should never reach here with threshold: 0)
  return deliveryRules[deliveryRules.length - 1]!.fee;
}
