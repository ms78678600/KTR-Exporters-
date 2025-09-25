import type { Product, Variant } from "../../../types/product";

let buyNowItem: { product: Product; quantity: number; variant: Variant } | null = null;

export const setBuyNowItem = (item: { product: Product; quantity: number; variant: Variant }) => {
  buyNowItem = item;
};

export const getBuyNowItem = () => buyNowItem;

export const clearBuyNowItem = () => {
  buyNowItem = null;
};
