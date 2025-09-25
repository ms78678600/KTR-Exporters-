export interface Product {
  id: number;
  name: string;
  price: number;
  product_type: string;
  description: string;
  is_draft: boolean;
  category: {
    id: number;
    name: string;
    image: string;
  };
  variants: Variant[];
  thumbnail?: string;
}

export interface Variant {
  id: number;
  color: string;
  size: string;
  product_code: string;
  stock_keeping_unit: string;
  cost_price: string;
  wholesale_price: number;
  min_order_quantity: number;
  current_stock: number;
  allow_customization: boolean;
  images: string[];
  thumbnail?: string;
    fabric?: string; // ✅ add this

}
