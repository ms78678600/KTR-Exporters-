// src/features/orders/slice/orderSlice.ts
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { type OrderDetailsType } from "../types/Ordertypes";

interface OrdersState {
  orders: OrderDetailsType[];
  count: number;
  next: string | null;
  previous: string | null;
  currentPage: number;
  loading: boolean;
}

const initialState: OrdersState = {
  orders: [],
  count: 0,
  next: null,
  previous: null,
  currentPage: 1,
  loading: false,
};

const orderSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    setOrders: (
      state,
      action: PayloadAction<{
        orders: OrderDetailsType[];
        count: number;
        next: string | null;
        previous: string | null;
        currentPage: number;
      }>
    ) => {
      state.orders = action.payload.orders;
      state.count = action.payload.count;
      state.next = action.payload.next;
      state.previous = action.payload.previous;
      state.currentPage = action.payload.currentPage;
    },
    appendOrders: (
      state,
      action: PayloadAction<{
        orders: OrderDetailsType[];
        next: string | null;
        previous: string | null;
        currentPage: number;
      }>
    ) => {
      state.orders = [...state.orders, ...action.payload.orders]; // for infinite scroll
      state.next = action.payload.next;
      state.previous = action.payload.previous;
      state.currentPage = action.payload.currentPage;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    updateOrderRating: (
      state,
      action: PayloadAction<{ orderId: number | string; rating: number }>
    ) => {
      const { orderId, rating } = action.payload;
      const order = state.orders.find((o) => o.id === orderId);
      if (order) {
        (order as any).rating = rating;
      }
    },
  },
});

export const { setOrders, appendOrders, setLoading, updateOrderRating } =
  orderSlice.actions;
export default orderSlice.reducer;
