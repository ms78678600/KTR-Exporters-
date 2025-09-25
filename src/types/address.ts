export interface Address {
  id: number;
  name: string;
  phone: string;
  pincode: string;
  locality: string;
  address: string;
  city: string;
  state: string;
  landmark: string;
  alternate_phone: string;
  is_default: boolean;
  created_at: string; // ISO 8601 date string from backend
  user: number;
  address_type: "home" | "work" | "other";
  
}

