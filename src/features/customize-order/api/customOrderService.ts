import api from "../../../lib/api";
import type { CustomOrderResponse } from "../types";

export const createCustomOrder = async (payload: any): Promise<CustomOrderResponse> => {
  const endpoint = "/orders/custom-orders/";
  const response = await api.post(endpoint, payload); 

  return response.data;

};
