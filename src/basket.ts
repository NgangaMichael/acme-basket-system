// src/basket.ts
import type { Product, BasketItem, Offer } from "./types.js";
import { catalogue } from "./catalogue.js";
import { getDeliveryFee } from "./deliveryRules.js";
import { RedWidgetOffer } from "./offers/redWidgetOffer.js";

export class Basket {
  private items: BasketItem[] = [];
  private offers: Offer[] = [new RedWidgetOffer()];

  add(productCode: string): void {
    const product = catalogue[productCode];
    if (!product) throw new Error(`Invalid product code: ${productCode}`);

    const existing = this.items.find(i => i.product.code === productCode);
    if (existing) {
      existing.quantity++;
    } else {
      this.items.push({ product, quantity: 1 });
    }
  }

  total(): number {
    let subtotal = this.items.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );

    const discounts = this.offers.reduce(
      (sum, offer) => sum + offer.apply(this.items),
      0
    );

    subtotal -= discounts;

    const deliveryFee = getDeliveryFee(subtotal);

    return parseFloat((subtotal + deliveryFee).toFixed(2));
  }
}
