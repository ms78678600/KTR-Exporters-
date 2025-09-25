import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getBuyNowItem } from "../utils/buyNowStore";

interface EmptyCheckoutGuardOptions {
    onEmpty: () => void;
}

export const useEmptyCheckoutGuard = ({ onEmpty }: EmptyCheckoutGuardOptions) => {
    const location = useLocation();

    useEffect(() => {
        const hasProducts =
            !!location.state &&
            Array.isArray(location.state.products) &&
            location.state.products.length > 0;

        const hasBuyNow = !!getBuyNowItem();

        if (!hasProducts && !hasBuyNow) {
            onEmpty();
        }
    }, [location.key]);
};
