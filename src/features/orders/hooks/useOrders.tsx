// src/features/orders/hooks/useOrders.ts
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setOrders, appendOrders, setLoading as setOrdersLoading } from "../slice/orderSlice";
import type { RootState } from "../../../store/type";
import { fetchOrdersApi } from "../../../services/orderServices";

export const useOrders = (page: number, limit = 12, append = false) => {
  const dispatch = useDispatch();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        dispatch(setOrdersLoading(true));
        setError(null);

        const { results, count, next, previous } = await fetchOrdersApi(page, limit);

        if (append) {
          dispatch(appendOrders({ orders: results ?? [], next, previous, currentPage: page }));
        } else {
          dispatch(setOrders({ orders: results ?? [], count, next, previous, currentPage: page }));
        }
      } catch (err: any) {
        console.error("Failed to fetch orders:", err);
        setError(err.message || "Something went wrong");
      } finally {
        dispatch(setOrdersLoading(false));
      }
    };

    fetchOrders();
  }, [dispatch, page, limit, append]);

  const { orders, count, next, previous, currentPage, loading } = useSelector(
    (state: RootState) => state.orders
  );

  const totalPages = count && limit ? Math.ceil(count / limit) : 1;

  return { orders, count, next, previous, currentPage, loading, error, totalPages };
};
