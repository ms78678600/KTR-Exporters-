// src/features/orders/services/orderService.ts
import api from "../lib/api";

export const fetchOrdersApi = async (page: number, limit: number) => {
  const res = await api.get(`/orders/my-orders/?page=${page}&limit=${limit}`);
  const data = res.data;

  return {
    ...data,
    // ✅ fallback: if count is wrong, use results length
    count: data.count ?? data.results?.length ?? 0,
  };
};
