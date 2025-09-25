import type { VariantSize } from "../../productlist/types/Products";

export interface CheckoutCartItem {
  id: number;
  image: string;
  name: string;
  size: VariantSize;
  color?: string;
  seller: string;
  price: number;
  quantity: number;
  total_price: number;
  productId?: number;
  variant_details: VariantWithStock;
}

export interface VariantWithStock extends Variant {
  current_stock: number;
  size: string;
  color?: string;
  thumbnail?: string;
}
export interface Variant {
  id: number;
  size: string;
  color?: string;
  thumbnail?: string;
}
