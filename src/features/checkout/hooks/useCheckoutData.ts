import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setCart, setAddress, setLoading } from "../store/checkoutSlice";
import { getAddressData, getCartData } from "../apis/checkoutService";
import type { Cart } from "../../../types/cart";
// import type { Address } from "../../../types/address";
import type { AppDispatch } from "../store/store";
import { getBuyNowItem } from "../utils/buyNowStore";
import { getUserIdFromToken } from "../utils/getUserIdfromTokens";

export const useCheckoutData = () => {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    let isCancelled = false;

    const fetchData = async () => {
      dispatch(setLoading(true));
      try {
        const userId = getUserIdFromToken();
        if (!userId) {
          // console.error("No userId found in token");
          return;
        }

        const buyNowItem = getBuyNowItem();
        let cartData: Cart | null = null;

        if (!buyNowItem) {
          // Only fetch cart if this is not a Buy Now checkout
          cartData = await getCartData();
        }

        const addressRes = await getAddressData();
        
        

        if (!isCancelled) {
          if (cartData) dispatch(setCart(cartData));

          const addressObj =
            addressRes?.results?.find((a: { is_default: any; }) => a.is_default) ||
            addressRes?.results?.[0] ||
            null;
            dispatch(setAddress(addressObj));
        }
      } catch (error) {
        // console.error("Error fetching checkout data:", error);
      } finally {
        if (!isCancelled) dispatch(setLoading(false));
      }
    };

    fetchData();
    return () => {
      isCancelled = true;
    };
  }, [dispatch]);
};
