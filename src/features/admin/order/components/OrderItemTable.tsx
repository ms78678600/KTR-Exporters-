import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../../components/ui/table";
import type { OrderDetails } from "../types";
import { formatRupee } from "../../../../utils/helpers/formatters";
import { Button } from "../../../../components/ui/button";
import { useNavigate } from "react-router-dom";

const OrderItemsTable: React.FC<OrderDetails> = ({ items, totalPrice }) => {
  const navigate = useNavigate();

  if (!items || items.length === 0) return null;
  return (
    <Card className="shadow-sm border custom-scrollbar">
      <CardContent className="p-6">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Product</TableHead>
              <TableHead>Color</TableHead>
              <TableHead>Size</TableHead>
              <TableHead>Quantity</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Total</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item) => {
              const rowTotal = item.quantity * Number(item.priceAtPurchase);
              return (
                <TableRow key={item.id}>
                  <TableCell>{item.productName}</TableCell>
                  <TableCell>{item.variant?.color || "-"}</TableCell>
                  <TableCell>{item?.size_detail?.size || "-"}</TableCell>
                  <TableCell>{item.quantity}</TableCell>
                  <TableCell>
                    {formatRupee(Number(item.priceAtPurchase))}
                  </TableCell>
                  <TableCell className="font-medium">
                    {formatRupee(Number(rowTotal))}
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="link"
                      className="p-0 h-[20px]"
                      onClick={() =>
                        navigate(`/admin/products/${item?.id}`, {
                          state: {
                            variantId: item?.variant?.id,
                          },
                        })
                      }
                    >
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
            {/* Grand Total Row */}
            <TableRow className="font-semibold bg-gray-50">
              <TableCell colSpan={6} className="text-right pr-4">
                Grand Total
              </TableCell>
              <TableCell>{formatRupee(Number(totalPrice))}</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};

export default OrderItemsTable;
