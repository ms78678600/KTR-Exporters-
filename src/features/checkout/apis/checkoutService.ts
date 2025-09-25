import type { Cart } from "../../../types/cart";
import api from "../../../lib/api";

// const getProductData = async () => {
//   // Make a GET request using just the endpoint (baseURL is already set in api instance)
//   // Automatically includes access token and handles refresh if needed
//   const res = await axios.get("/api/cart/");
//   return res.data;
// };

export const getCartData = async (): Promise<Cart> => {
  // Make a GET request using just the endpoint (baseURL is already set in api instance)
  // Automatically includes access token and handles refresh if needed
  const res = await api.get("/cart/");
  return res.data;
};


export const getAddressData = async () => {
  // Make a GET request using just the endpoint (baseURL is already set in api instance)
  // Automatically includes access token and handles refresh if needed
  const res = await api.get("/orders/addresses/");
  return res.data;
};



// export const updateCartItem = async (itemId: number, qty: number) => {
//   const res = await api.patch(`/cart/items/${itemId}/`, { quantity: qty });
//   return res.data;
// };


export const verifyPayment = async (paymentData: {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}) => {
  return api.post("/orders/verify-payment/", paymentData);
};


export const cancelOrder = async (orderId: number) => {
  return api.post(`/orders/order/${orderId}/cancel/`);
};