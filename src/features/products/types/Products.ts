export interface Product {
  id: number;
  name: string;
  price: number;
  product_type: string;
  description: string;
  is_draft: boolean;
  fabric_type?: string; 

  category: {
    id: number;
    name: string;
    image: string;
  };
  variants: Variant[];
  thumbnail?: string;

  
  rating?: number;        
  totalRatings?: number;  
}
export interface VariantSize {
  id: number;
  size: string;
  current_stock: number;
}

export interface Variant {
  id: number;
  color: string;
  product_code: string;
  stock_keeping_unit: string;
  cost_price: number;
  wholesale_price: number;
  min_order_quantity: number;
  allow_customization: boolean;
  images: { id: number; image: string; view_type?: string }[];
  sizes: VariantSize[]; 
  thumbnail?: string;
  fabric?: string;
}

