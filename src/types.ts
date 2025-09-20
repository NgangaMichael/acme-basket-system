// src/types.ts
export interface Product {
  code: string;
  name: string;
  price: number;
}

export interface BasketItem {
  product: Product;
  quantity: number;
}

export interface Offer {
  apply(items: BasketItem[]): number; // return discount amount
}

export interface DeliveryRule {
  threshold: number;
  fee: number;
}
