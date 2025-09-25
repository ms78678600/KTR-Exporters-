import { useState } from "react";
import { loadRazorpayScript } from "../utils/loadRazorpay";
import { placeOrder } from "../utils/placeOrder";
import { verifyPayment, cancelOrder } from "../apis/checkoutService";
import toast from "react-hot-toast";

interface UseRazorpayPaymentProps {
  checkoutData: any;
  onSuccess?: (orderId: number) => void;
  onError?: (title: string, message: string) => void;
}

export const useRazorpayPayment = ({
  checkoutData,
  onSuccess,
  onError,
}: UseRazorpayPaymentProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isOutOfStock, setIsOutOfStock] = useState<boolean>(false)

  const initiatePayment = async () => {
    try {

      if (isOutOfStock) {
        toast.error("OUT OF STOCK!!")
        return;
      }

      if (!checkoutData?.address_id) {
        toast.error("Please select an address.")
        return;
      }
      setIsLoading(true);
      const sdkLoaded = await loadRazorpayScript();

      if (!sdkLoaded) {
        onError?.("Payment Error", "Razorpay SDK failed to load.");
        return;
      }

      console.log("Checkout Data :",checkoutData)
      const { order_id, razorpay_order_id, amount, currency, razorpay_key } =
        await placeOrder(checkoutData);

      const options = {
        key: razorpay_key,
        amount,
        currency,
        name: "Your Store Name",
        description: `Order #${order_id}`,
        order_id: razorpay_order_id,
        handler: async function (response: any) {
          try {
            await verifyPayment({
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_signature: response.razorpay_signature,
            });
            onSuccess?.(order_id);
          } catch {
            await cancelOrder(order_id);
            onError?.("Payment Failed", "Verification failed. Order cancelled.");
          }
        },
        modal: {
          ondismiss: async function () {
            await cancelOrder(order_id);
            onError?.("Payment Cancelled", "You cancelled the payment. Order cancelled.");
          },
        },
        theme: { color: "#3399cc" },
      };

      const razorpay = new (window as any).Razorpay(options);
      razorpay.open();
    } catch (error) {
      console.log("error :", error)
      onError?.("Payment Error", "Something went wrong with the payment.");
    } finally {
      setIsLoading(false);
    }
  };

  return { initiatePayment, isLoading, setIsOutOfStock, isOutOfStock };
};
