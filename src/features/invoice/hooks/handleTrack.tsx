import { useNavigate } from "react-router-dom";

export default function useHandleTrack() {
  const navigate = useNavigate();
  return (orderId?: number | string) => {
    if (!orderId) {
      alert("Order ID missing");
      return;
    }
    navigate(`/orders/${orderId}/track`);
  };
}
