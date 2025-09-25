
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../../lib/api";

type ColorPreferences = {
    primary: string;
    secondary: string;
};


export interface OrderRequest {
    id: number;
    name: string;
    email: string;
    phone: string;
    product_type: string;
    fabric_type: string;
    style_pattern: string;
    size: string;
    quantity: number;
    budget: string;
    color_preferences: ColorPreferences;
    color_reference_image: string | null;
    sample_design: string | null;
    size_chart: string | null;
    preferred_delivery_date: string;
    final_price?: string | null;
    created_at: string;
    status: "pending" | "accepted" | 'cancelled';
    additional_instructions: string;
    brand_label: boolean;
    is_custom_order: boolean;
    user: number;
    isUpdating?: boolean
}


export const useCustomizeOrder = () => {
    const [order, setOrder] = useState<OrderRequest | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const { id: orderId } = useParams()

    useEffect(() => {
        if (!orderId) {
            setError("Page not found.")
            return;
        }

        const fetchOrder = async () => {
            try {
                setLoading(true);
                const res = await api.get(`/orders/custom-orders/${orderId}`)
                setOrder(res.data);
            } catch (err: any) {
                setError(err.message || "Something went wrong");
            } finally {
                setLoading(false);
            }
        };

        fetchOrder();
    }, [orderId]);

    return { order, loading, error };
};

