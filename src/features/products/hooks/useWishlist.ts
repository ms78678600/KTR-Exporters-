import { useEffect, useCallback } from "react";
import Swal from "sweetalert2";
import api, { baseURL } from "../../../lib/api";
import { useDispatch, useSelector } from "react-redux";
import {
  addWishlist,
  removeWishlist,
  addUpdatingId,
  removeUpdatingId,
  setIsLoading,
  clearWishlist,
  type WishlistItem,
} from "../../../slices/wishlistSlice";
import type { RootState } from "../../../store/type";

export const useWishlist = () => {
  const dispatch = useDispatch();
  const { items: wishlist, updatingIds, isLoading } = useSelector(
    (state: RootState) => state.wishlist
  );

  const fetchWishlist = useCallback(async () => {
    dispatch(setIsLoading(true));
    try {
      let next: string | null = "/wishlist/";
      const allItems: WishlistItem[] = [];

      while (next) {
        const res: any = await api.get(
          next.includes(baseURL) ? next.split(baseURL)[1] : next
        );

        const mapped: WishlistItem[] = res.data.results.map((item: any) => ({
          wishlistId: item.id,
          productId: item.variant_details.product?.id ?? item.variant_details.id,
          variantId: item.variant_details.id,
          sizeId: item.size,
          added_at: item.added_at,
          productName: item.product_name,
        }));

        allItems.push(...mapped);
        next = res.data.next;
      }

      dispatch(clearWishlist());
      allItems.forEach((item) => dispatch(addWishlist(item)));
    } catch (err) {
      console.error("Failed to fetch wishlist:", err);
    } finally {
      dispatch(setIsLoading(false));
    }
  }, [dispatch]);

  useEffect(() => {
    fetchWishlist();
  }, [fetchWishlist]);

  const addToWishlist = useCallback(
    async ({
      productId,
      variantId,
      sizeId,
    }: {
      productId: number;
      variantId: number;
      sizeId: number;
    }) => {
      const tempId = Date.now();
      dispatch(addUpdatingId(tempId));
      dispatch(
        addWishlist({ productId, variantId, sizeId, wishlistId: tempId })
      );

      try {
        const res = await api.post("/wishlist/", {
          product: productId,
          variant: variantId,
          size: sizeId,
        });

        dispatch(
          removeWishlist({ wishlistId: tempId, productId, variantId, sizeId })
        );
        dispatch(
          addWishlist({
            productId,
            variantId,
            sizeId,
            wishlistId: res.data.id,
          })
        );

        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Added to wishlist",
          toast: true,
          timer: 1500,
          showConfirmButton: false,
        });
      } catch (err) {
        dispatch(
          removeWishlist({ wishlistId: tempId, productId, variantId, sizeId })
        );
        Swal.fire({ icon: "error", title: "Failed to add to wishlist" });
      }

      dispatch(removeUpdatingId(tempId));
    },
    [dispatch]
  );

  const removeFromWishlist = useCallback(
    async (wishlistId: number) => {
      dispatch(addUpdatingId(wishlistId));

      const existingItem = wishlist.find(
        (item) => item.wishlistId === wishlistId
      );
      if (!existingItem) {
        dispatch(removeUpdatingId(wishlistId));
        return;
      }

      dispatch(removeWishlist(existingItem));

      try {
        await api.delete(`/wishlist/${wishlistId}/`);
        Swal.fire({
          position: "top-end",
          icon: "info",
          title: "Removed from wishlist",
          toast: true,
          timer: 1500,
          showConfirmButton: false,
        });
      } catch (err) {
        dispatch(addWishlist(existingItem)); // rollback
        Swal.fire({ icon: "error", title: "Failed to remove from wishlist" });
      }

      dispatch(removeUpdatingId(wishlistId));
    },
    [dispatch, wishlist]
  );

  const isInWishlist = useCallback(
    (productId: number, variantId: number, sizeId: number) =>
      wishlist.some(
        (item) =>
          item.productId === productId &&
          item.variantId === variantId &&
          item.sizeId === sizeId
      ),
    [wishlist]
  );

  return {
    wishlist,
    isLoading,
    updatingIds,
    fetchWishlist,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
  };
};
