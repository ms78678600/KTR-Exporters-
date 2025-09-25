import api from "../../../lib/api";
import type { BestSeller } from "../types/bestSeller";


export interface PaginatedBestSellerResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: BestSeller[];
}

export const getBestSellers = async (
  url: string = '/products/best-sellers/'
): Promise<PaginatedBestSellerResponse> => {
  const res = await api.get(url);
  return res.data;
};