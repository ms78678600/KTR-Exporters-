export type Items = {
    id: number;
    fabric_type: string;
    price_at_purchase: string;
    product: number;
    product_name: string;
    product_type: string;
    quantity: number;
    variant: number;
    size_detail: {
        id: number;
        size: string;
        current_stock: number;
    };
    variant_detail: {
        id: number;
        allow_customization: boolean;
        color: string;
        cost_price: string;
        images: {
            id: number;
            image: string;
            view_type: string;
        }[];
        min_order_quantity: number;
        product_code: string;
        sizes: {
            id: number;
            size: string;
            current_stock: number;
        }[];
        stock_keeping_unit: string;
        wholesale_price: string;
    };
}[];


export type AddressType = {
    id?: number;
    name?: string;
    phone?: string;
    pincode?: string;
    locality?: string;
    address?: string;
    city?: string;
    state?: string;
    landmark?: string;
    alternate_phone?: string;
    is_default?: boolean;
    created_at?: string;
    user?: number;
};

export interface OrderData {
    id: number;
    address_data?: AddressType;
    user: { phone_number: string };
    total_price: string;
    status: "pending" | "accepted" | "cancelled" | "shipped" | "out_for_delivery" | "delivered";
    ordered_at: string;
    delivered_at?: string;
    items: Items
};