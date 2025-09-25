import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { getAllAddressesAPI } from "../../addresses/service/addressApi";
import type { Address } from "../../../types/address";

export const useCheckoutAddress = () => {
    const [address, setAddress] = useState<Address | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const location = useLocation();
    const searchParams = new URLSearchParams(location.search);
    const addressIdParam = searchParams.get("address_id");

    useEffect(() => {
        async function resolveAddress() {
            setLoading(true);
            setError(null);

            try {
                const addresses = await getAllAddressesAPI();
                if (!addresses?.length) {
                    setAddress(null);
                    setError("No addresses found.");
                    setLoading(false);
                    return;
                }

                if (addressIdParam) {
                    const match = addresses.find(
                        (a: Address) => a.id === parseInt(addressIdParam)
                    );
                    if (match) {
                        setAddress(match);
                    } else {
                        setAddress(null);
                        setError("Address not found.");
                    }
                } else {
                    const defaultAddress = addresses.find(
                        (a: Address) => a.is_default === true
                    );
                    if (defaultAddress) {
                        setAddress(defaultAddress);
                    } else {
                        setAddress(addresses[0]);
                        setError("Default address not found.");
                    }
                }
            } catch (err) {
                setAddress(null);
                setError("Failed to fetch addresses.");
            } finally {
                setLoading(false);
            }
        }

        resolveAddress();
    }, [addressIdParam]);

    return { address, loading, error };
};
