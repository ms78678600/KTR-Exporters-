// src/features/checkout/utils/handlePayment.ts
import api from "../../../lib/api";

interface CheckoutItem {
  size: number; // Product ID/Variant ID
  quantity: number;
}

interface CheckoutData {
  address_id?: number;
  items_for_creation: CheckoutItem[];
  is_custom_order: boolean;
}

export const placeOrder = async (checkoutData: CheckoutData) => {
  try {
    const payload = {
      items_for_creation: checkoutData.items_for_creation.map(item => ({
        size: item.size,
        quantity: item.quantity
      })),
      address_id: checkoutData.address_id,
      is_custom_order: checkoutData.is_custom_order ?? false
    };

    const token = localStorage.getItem("accessToken");

    const res = await api.post("/orders/place/", payload, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return res.data;
  } catch (error) {
    console.error("Error placing order:", error);
    throw error;
  }
};
