export interface BestSeller {
  id: number;
  color: string;
  size: string;
  product_code: string;
  stock_keeping_unit: string;
  cost_price: string;
  wholesale_price: string;
  min_order_quantity: number;
  current_stock: number;
  allow_customization: boolean;
  images: {
    id: number;
    image: string;
    view_type: string;
  }[];
  sales_count: number;
}
