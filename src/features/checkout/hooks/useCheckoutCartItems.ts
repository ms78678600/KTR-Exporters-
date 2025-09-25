import { useMemo, useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import type { VariantSize } from "../../productlist/types/Products";

export interface CheckoutCartItem {
  id: number;
  name: string;
  image: string;
  size: VariantSize;
  seller: string;
  price: number;
  quantity: number;
  total_price: number;

  variant_details: {
    id: number;
    size: string;
    color?: string;
    thumbnail?: string;
    current_stock: number;
  };
}

export const useCheckoutCartItems = () => {
  const location = useLocation();
  const passedProducts = (location.state?.products ?? []) as any[];

  const navigate = useNavigate()

  const cartItems: CheckoutCartItem[] = useMemo(() => {
    if (!Array.isArray(passedProducts) || passedProducts.length === 0) return [];

    return passedProducts.map((item) => {
      const parsedPrice =
        typeof item.price === "string" ? parseFloat(item.price) : item.price ?? 0;

      return {
        id: item.productId ?? item.variantId ?? item.id,
        image: item.image ?? "",
        name: item.name ?? "",
        size: item.size ?? "",
        seller: item.seller ?? "Default Seller",
        price: parsedPrice,
        quantity: item.quantity ?? 1,
        total_price: parsedPrice * (item.quantity ?? 1),
        variant_details: {
          id: item.variantId ?? item.productId ?? item.id ?? 0,
          size: item.size ?? "",
          color: item.color ?? "",
          thumbnail: item.image ?? "",
          current_stock: item.stock ?? 10,
        },
      };
    });
  }, [passedProducts]);

  const [quantities, setQuantities] = useState<Record<number, number>>({});

  useEffect(() => {
    const initial: Record<number, number> = {};
    cartItems.forEach((item) => {
      initial[item.id] = item.quantity ?? 1;
    });
    setQuantities(initial);
  }, [JSON.stringify(cartItems)]);

  const handleQuantityChange = (itemId: number, quantity: number) => {
    setQuantities((prev) => ({
      ...prev,
      [itemId]: quantity,
    }));
  };

  const handlChangeAddress = () => {
    navigate('/address', {
      state: {
        products: passedProducts
      }
    })
  }
  return { cartItems, quantities, handleQuantityChange, handlChangeAddress };
};

