import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface WishlistItem {
  wishlistId?: number;       
  productId: number;        
  variantId: number;        
  sizeId: number;           
  added_at?: string;      
  productName?: string;  
}

interface WishlistState {
  items: WishlistItem[];
  updatingIds: number[];
  isLoading: boolean;
}

const initialState: WishlistState = {
  items: [],
  updatingIds: [],
  isLoading: false,
};

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    addWishlist: (state, action: PayloadAction<WishlistItem>) => {
      const exists = state.items.some(
        (item) =>
          item.productId === action.payload.productId &&
          item.variantId === action.payload.variantId &&
          item.sizeId === action.payload.sizeId
      );

      if (!exists) {
        state.items.push(action.payload);
      }
    },

    removeWishlist: (
      state,
      action: PayloadAction<{ wishlistId?: number; productId: number; variantId: number; sizeId: number }>
    ) => {
      state.items = state.items.filter(
        (item) =>
          !(
            (action.payload.wishlistId && item.wishlistId === action.payload.wishlistId) ||
            (item.productId === action.payload.productId &&
              item.variantId === action.payload.variantId &&
              item.sizeId === action.payload.sizeId)
          )
      );
    },

    addUpdatingId: (state, action: PayloadAction<number>) => {
      state.updatingIds.push(action.payload);
    },
    removeUpdatingId: (state, action: PayloadAction<number>) => {
      state.updatingIds = state.updatingIds.filter((id) => id !== action.payload);
    },
    setIsLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    clearWishlist: (state) => {
      state.items = [];
    },
  },
});

export const {
  addWishlist,
  removeWishlist,
  addUpdatingId,
  removeUpdatingId,
  setIsLoading,
  clearWishlist,
} = wishlistSlice.actions;

export default wishlistSlice.reducer;
