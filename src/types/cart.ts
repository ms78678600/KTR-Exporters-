import type { Variant } from "./product";

export interface Cart {
  id: number;
  user: number;
  items: CartItem[];
  saved_for_later: boolean;
}

export interface CartItem {
  id: number;
  product_name: string;
  quantity: number;
  total_price: number;
  variant_details: Variant;
}


