import type { VariantSize } from "../../productlist/types/Products";

export interface CartItemType {
  id: number;
  productId: number;
  variantId: number;
  sizeId?: number;
  name: string;
  image?: string;
  size?: VariantSize;
  seller?: string;
  price: number;
  quantity: number;
  stock: number
}
