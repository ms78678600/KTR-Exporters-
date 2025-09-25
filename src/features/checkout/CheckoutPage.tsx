import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCheckoutCartItems } from "./hooks/useCheckoutCartItems";
import { useCheckoutAddress } from "./hooks/useCheckoutAddress";
import { useEmptyCheckoutGuard } from "./hooks/useEmptyCheckoutGuard";
import { ProductSection } from "./components/ProductSection";
import { AddressSection } from "./components/AddressSection";
import { AddressSkeleton } from "./components/skeletons/AddressSkeleton";
import { ProductSkeleton } from "./components/skeletons/ProductSkeleton";
import { useSkeletonLoader } from "../../hooks/useSkeletonLoader";
import { useRazorpayPayment } from "./hooks/useRazorpayPayment";

import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogAction,
} from "../../components/ui/alert-dialog";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import {
  formatRupee,
} from "../../utils/helpers/formatters";

const CheckoutPage = () => {
  const navigate = useNavigate();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogTitle, setDialogTitle] = useState("");
  const [dialogMessage, setDialogMessage] = useState("");

  const { cartItems, quantities, handleQuantityChange, handlChangeAddress } =
    useCheckoutCartItems();
  const { address, loading } = useCheckoutAddress();

  useEmptyCheckoutGuard({
    onEmpty: () => {
      setDialogTitle("Empty Checkout");
      setDialogMessage("Please select items from cart.");
      setDialogOpen(true);
    },
  });

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.price * (quantities[item.id] ?? item.quantity),
    0
  );

  const checkoutData = {
    items_for_creation: cartItems.map((item) => ({
      size: item.size?.id,
      quantity: quantities[item.id] ?? item.quantity ?? 1,
    })),
    ...(address && { address_id: address.id }),
    is_custom_order: false,
  };

  const { initiatePayment, isLoading, isOutOfStock, setIsOutOfStock } =
    useRazorpayPayment({
      checkoutData,
      onSuccess: (orderId) => {
        navigate("/payment-success", { state: { orderId } });
      },
      onError: (title, message) => {
        setDialogTitle(title);
        setDialogMessage(message);
        setDialogOpen(true);
      },
    });

  return (
    <>
      <AlertDialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{dialogTitle}</AlertDialogTitle>
            <AlertDialogDescription>{dialogMessage}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction
              className="text-white"
              onClick={() => {
                setDialogOpen(false);
                if (dialogTitle === "Empty Checkout") navigate("/cart");
              }}
            >
              OK
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <div className="min-h-screen bg-gray-100 md:px-10 md:py-10">
        <div className="max-w-4xl mx-auto p-4 space-y-6">

          <Card className="bg-white p-4">
            {useSkeletonLoader(
              false,
              <ProductSkeleton />,
              cartItems.length > 0 ? (
                <ProductSection
                  setIsOutOfStock={setIsOutOfStock}
                  cartItems={cartItems}
                  quantities={quantities}
                  onQuantityChange={handleQuantityChange}
                />
              ) : (
                <p>No items in checkout.</p>
              )
            )}
          </Card>

          <Card className="bg-white  p-4">
            {useSkeletonLoader(
              loading,
              <AddressSkeleton />,
              address?.id ? (
                <AddressSection
                  handleChangeAddress={handlChangeAddress}
                  address={address}
                />
              ) : (
                <Button className="text-white" onClick={handlChangeAddress}>
                  Add Address
                </Button>
              )
            )}
          </Card>

          <Card className="bg-white  p-4 text-center">
            <h3 className="text-lg font-semibold">Total Amount</h3>
            <p className="text-2xl font-bold text-green-600">
              {formatRupee(totalAmount)}
            </p>
          </Card>

          {cartItems.length > 0 && (
            <div className="text-center">
              <Button
                className="w-full md:w-auto bg-yellow-400 hover:bg-yellow-500 text-white px-6 py-2 rounded transition disabled:opacity-60"
                disabled={isLoading || isOutOfStock}
                onClick={initiatePayment}
              >
                {isOutOfStock
                  ? "Out of stock"
                  : isLoading
                  ? "Processing..."
                  : "Pay Now"}
              </Button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default CheckoutPage;
