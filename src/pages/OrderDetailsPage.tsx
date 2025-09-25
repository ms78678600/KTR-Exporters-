import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import OrderDetails from "../features/orders/components/OrderDetails";
import HeaderLayout from "../components/layouts/HeaderLayout";
import api from "../lib/api";
import Spinner from "../components/common/Spinner";
import type { OrderData } from "../types/order";

const OrderDetailsPage: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const [order, setOrder] = useState<OrderData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!orderId) {
      setError("Order ID is missing in URL.");
      setLoading(false);
      return;
    }

    const fetchSingleOrder = async () => {
      try {
        setLoading(true);
        const response = await api.get<OrderData>(
          `/orders/my-orders/${orderId}/`
        );
        const data = response.data;

        setOrder(data);
      } catch (err) {
        setError("Failed to load order details.");
      } finally {
        setLoading(false);
      }
    };

    fetchSingleOrder();
  }, [orderId]);

  return (
    <HeaderLayout>
      <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center sm:px-6 sm:py-6">
        {loading ? (
          <Spinner />
        ) : error ? (
          <p className="text-red-600 font-semibold text-center text-lg">
            {error}
          </p>
        ) : order ? (
          <OrderDetails order={order} />
        ) : (
          <p className="text-gray-700 text-center">Order not found.</p>
        )}
      </div>
    </HeaderLayout>
  );
};

export default OrderDetailsPage;
