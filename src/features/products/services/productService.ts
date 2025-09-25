import api from "../../../lib/api";

export const fetchProducts = async (params: Record<string, any> = {}) => {
    const query = new URLSearchParams(params);
    console.log("url :",`/products/?${query.toString()}`)
    const res = await api.get(`/products/?${query.toString()}`);
    if (!res.data) throw new Error("Failed to fetch products");
    return res.data;
};
