import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../../components/ui/card";
import { Link } from "react-router-dom";
import { formatRupee } from "../../../utils/helpers/formatters";
import type { Items } from "../../../types/order";
import { placeholder } from "../../products/components/ProductCard";

type Props = {
  items: Items;
};

export const ProductList: React.FC<Props> = ({ items }) => (
  <Card>
    <CardHeader>
      <CardTitle>Products</CardTitle>
    </CardHeader>
    <CardContent className="space-y-6 ">
      {items.map((item) => (
        <div key={item.id} className="flex gap-6 flex-wrap">
          <img
            src={item.variant_detail.images[0]?.image || placeholder}
            alt={item.product_name}
            className="w-28 h-32 object-cover rounded-lg border"
            onError={(e)=>e.currentTarget.src = placeholder}
          />
          <div className="flex-1 space-y-2">
            <Link
              to={`/products/${item.product}`}
              className="text-lg font-semibold text-indigo-600 hover:underline"
            >
              {item.product_name}
            </Link>
            <p className="text-sm text-gray-600  mt-2">
              Color: {item.variant_detail.color}
            </p>
            <p className="text-sm text-gray-600">
              Size: {item.size_detail?.size || "_"}
            </p>
            <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
            <p className="font-bold text-green-700">
              {formatRupee(Number(item?.price_at_purchase))}
            </p>
          </div>
        </div>
      ))}
    </CardContent>
  </Card>
);
