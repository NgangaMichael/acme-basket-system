// src/offers/redWidgetOffer.ts
import type { Offer, BasketItem } from "../types.js";

export class RedWidgetOffer implements Offer {
  apply(items: BasketItem[]): number {
    const redItems = items.find(i => i.product.code === "R01");
    if (!redItems) return 0;

    const discountPairs = Math.floor(redItems.quantity / 2);
    const discount = (redItems.product.price / 2) * discountPairs;

    return discount;
  }
}