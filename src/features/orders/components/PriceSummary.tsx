import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../../components/ui/card";
import { Separator } from "../../../components/ui/separator";
import { formatRupee } from "../../../utils/helpers/formatters";
import type { OrderData } from "../../../types/order";

type Props = {
  order: OrderData;
};

export const PriceSummary: React.FC<Props> = ({ order }) => (
  <Card>
    <CardHeader>
      <CardTitle>Price Details</CardTitle>
    </CardHeader>
    <CardContent>
      <div className="space-y-1 text-gray-700">
        <p>Price Per Piece: {formatRupee(Number(order?.total_price))}</p>
        <p>
          Quantity: {order.items.reduce((acc, item) => acc + item.quantity, 0)}
        </p>
        <Separator />
        <p className="font-bold text-lg text-green-800">
          Total Amount: {formatRupee(Number(order?.total_price))}
        </p>
      </div>
    </CardContent>
  </Card>
);
