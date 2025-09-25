
import { createSlice } from "@reduxjs/toolkit";
import { type PayloadAction } from "@reduxjs/toolkit";

import { type CartItemType } from "../types/cart.types";

interface CartState {
  items: CartItemType[];
  isLoading: boolean;
}

const initialState: CartState = {
  items: [],
  isLoading: false
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<CartItemType>) => {
      const existing = state.items.find((item) => item.id === action.payload.id);
      if (existing) {
        existing.quantity += action.payload.quantity;
      } else {
        state.items.push(action.payload);
      }
    },
    removeFromCart: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    updateQuantity: (
      state,
      action: PayloadAction<{ id: number; quantity: number }>
    ) => {
      const item = state.items.find((i) => i.id === action.payload.id);
      if (item) item.quantity = action.payload.quantity;
    },
    saveForLater: (_state, _action: PayloadAction<number>) => {

    },
    clearCart: (state) => {
      state.items = [];
    },
    setIsLoading: (state, action) => {
      state.isLoading = action.payload
    }
  },
});

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  saveForLater,
  clearCart,
  setIsLoading
} = cartSlice.actions;

export default cartSlice.reducer;
