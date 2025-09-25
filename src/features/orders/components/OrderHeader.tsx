import { FaDownload } from "react-icons/fa";
import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/card";
import { Button } from "../../../components/ui/button";
import { Badge } from "../../../components/ui/badge";
import type { OrderData } from "../../../types/order";
import { useNavigate } from "react-router-dom";

type Props = {
  order: OrderData;
  onDownloadInvoice: () => void;
};

export const OrderHeader: React.FC<Props> = ({ order, onDownloadInvoice }) => {
  const navigate = useNavigate()
  return (
    <Card>
      <CardHeader className="flex  flex-col md:flex-row md:items-center md:justify-between">
        <CardTitle>Order #{order.id}</CardTitle>
        <div className="flex gap-3  flex-wrap">
          <Badge
            variant="outline"
            className={`capitalize ${
              order.status === "delivered"
                ? "bg-green-100 text-green-700"
                : order.status === "cancelled"
                ? "bg-red-100 text-red-700"
                : "bg-blue-100 text-blue-700"
            }`}
          >
            {order.status.replace(/_/g, " ")}
          </Badge>
          <Button variant="outline" size="sm" onClick={()=>navigate(`/orders/${order?.id}/track`)}>
             Track Order
          </Button>
          <Button variant="outline" size="sm" onClick={onDownloadInvoice}>
            <FaDownload className="mr-2" /> Invoice
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-gray-600">
          Ordered on: {new Date(order.ordered_at).toLocaleDateString()}
        </p>
        {order.delivered_at && (
          <p className="text-sm text-gray-600">
            Delivered on: {new Date(order.delivered_at).toLocaleDateString()}
          </p>
        )}
      </CardContent>
    </Card>
  );
};
