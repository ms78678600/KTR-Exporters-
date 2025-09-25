import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { CartItemType } from "../features/cart/types/cart.types";
import type { RootState } from "../store/type";
import api from "../lib/api";
import { clearCart, addToCart, setIsLoading } from "../features/cart/slice/CartSlice";

const mapItem = (item: any): CartItemType => ({
  id: item.id,
  productId: item.product_id,
  variantId: item.variant_id,
  sizeId: item.size_id,
  size: item.size,
  name: item.product_name,
  image: item.image,
  seller: item.seller,
  price: item.price,
  quantity: item.quantity ?? 1,
  stock: item?.stock ?? 1
});

export const useCart = () => {
  const dispatch = useDispatch();
  const { items: cartItems, isLoading } = useSelector((state: RootState) => state.cart);

  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        dispatch(setIsLoading(true));
        setError(null);

        const cartRes = await
          api.get("/cart/")

        console.log(cartRes)
        const cartItemsMapped: CartItemType[] = Array.isArray(
          cartRes.data.items
        )
          ? cartRes.data.items.map(mapItem)
          : [];
        console.log(cartItemsMapped)

        dispatch(clearCart());
        cartItemsMapped.forEach((item) => dispatch(addToCart(item)));
      } catch (err: any) {
        setError(err?.message ?? "Failed to fetch cart");
      } finally {
        dispatch(setIsLoading(false));
      }
    };

    fetchData();
  }, [dispatch]);

  return {
    cartItems,
    isLoading,
    error,
  };
};
