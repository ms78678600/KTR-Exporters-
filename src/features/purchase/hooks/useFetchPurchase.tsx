import { useEffect, useState } from "react";
import api from "../../../lib/api";
import swal from "sweetalert";

const useFetchPurchase = () => {
    const [purchaseDetails, setPurchaseDetails] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [next, setNext] = useState<string | null>(null);
    const [previous, setPrevious] = useState<string | null>(null);

    const getPurchase = async (url: string = "/orders/my-orders/") => {
        try {
            setIsLoading(true);
            const response = await api.get(url);

            const backendOrders = response.data.results ?? [];

            setPurchaseDetails(backendOrders);
            setNext(response.data.next);
            setPrevious(response.data.previous);
        } catch (error: any) {
            swal(error.response?.data?.message || "Failed To Fetch My Orders");
        } finally {
            setIsLoading(false);
        }
    };
    useEffect(() => {

        getPurchase();
    }, []);

    return { purchaseDetails, isLoading, next, previous, getPurchase };
};

export default useFetchPurchase;
