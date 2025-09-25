export interface Invoice {
  id: number;
  invoice_number: string;
  order: {
    id: number;
    address_data: {
      id: number;
      city: string;
      name: string;
      user: number;
      phone: string;
      state: string;
      address: string;
      pincode: string;
      landmark: string;
      locality: string;
      created_at: string;
      is_default: boolean;
      alternate_phone: string;
    };
    user: {
      first_name: string;
      last_name: string;
      email: string;
      phone_number: string;
      company_name: string;
    };
    total_price: string;
    status: string;
    ordered_at: string;
    items: Array<{
      id: number;
      variant: number;
      variant_detail: {
        product_code: string;
        stock_keeping_unit: string;
      };
      product_name: string;
      quantity: number;
      price_at_purchase: string;
    }>;
    is_paid: boolean;
    tracking: string | null;
  };
  total_price: string;
  created_at: string;
}

export interface InvoiceApiResponse {
  id: number;
  invoice_number: string;
  order: {
    id: number;
    address_data: {
      id: number;
      city: string;
      name: string;
      user: number;
      phone: string;
      state: string;
      address: string;
      pincode: string;
      landmark: string;
      locality: string;
      created_at: string;
      is_default: boolean;
      alternate_phone: string;
    };
    user: {
      first_name: string;
      last_name: string;
      email: string;
      phone_number: string;
      company_name: string;
    };
    total_price: string;
    status: string;
    ordered_at: string;
    items: Array<{
      id: number;
      variant: number;
      variant_detail: {
        product_code: string;
        stock_keeping_unit: string;
      };
      product_name: string;
      quantity: number;
      price_at_purchase: string;
    }>;
    is_paid: boolean;
    tracking: string | null;
  };
  total_price: string;
  created_at: string;
}


export type InvoiceItem = {
  id: number | string;
  name: string;
  sku?: string;
  qty: number;
  price: number;
  total: number;
};

export type InvoiceData = {
  id: number | string;
  invoice_number: string;
  order: number | string;
  total_price: number | string;
  subtotal?: number;
  taxes?: number;
  created_at?: string;
  status?: string;
  billedTo?: {
    name?: string;
    email?: string;
    phone?: string;
    address?: string;
    gstin?: string;
  };
  billedFrom?: {
    companyName?: string;
    address?: string;
    city?: string;
    state?: string;
  };
  shippingAddress?: {
    name?: string;
    address?: string;
    city?: string;
    state?: string;
    phone?: string;
  };
  items: InvoiceItem[];
};