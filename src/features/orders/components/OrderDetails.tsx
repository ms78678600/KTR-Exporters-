import React, { useState } from "react";
import api from "../../../lib/api";
import type { OrderData } from "../../../types/order";
import { OrderHeader } from "./OrderHeader";
import { ProductList } from "./ProductList";
import { ReviewSection } from "./ReviewSection";
import { DeliveryDetails } from "./DeliveryDetails";
import { PriceSummary } from "./PriceSummary";
import { useNavigate } from "react-router-dom";

type Props = {
  order: OrderData;
};

const OrderDetails: React.FC<Props> = ({ order }) => {
  const [review, setReview] = useState("");
  const [rating, setRating] = useState(0);
  const [reviewMessage, setReviewMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate()

  const handleReviewSubmit = async () => {
    if (!review.trim() || rating === 0) {
      setReviewMessage("Please provide both rating and review comment.");
      return;
    }
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      await api.post(
        "/review/reviewcreate/",
        { rating, product: order.id, comment: review.trim() },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setReview("");
      setRating(0);
      setReviewMessage("Review submitted successfully.");
    } catch {
      setReviewMessage("Failed to submit review. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadInvoice = () => {
    navigate(`/invoice/${order?.id}`)
  };

  return (
    <div className="w-full py-10 px-4">
      <div className="max-w-5xl mx-auto space-y-4 sm:space-y-8">
        <OrderHeader
          order={order}
          onDownloadInvoice={handleDownloadInvoice}
        />
        <ProductList items={order.items} />
        <ReviewSection
          review={review}
          setReview={setReview}
          rating={rating}
          setRating={setRating}
          onSubmit={handleReviewSubmit}
          loading={loading}
          reviewMessage={reviewMessage}
        />
        <DeliveryDetails addr={order.address_data} />
        <PriceSummary order={order} />
      </div>
    </div>
  );
};

export default OrderDetails;
