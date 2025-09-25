import { useState } from "react";
import type { CheckoutCartItem } from "../types/checkoutCartItem";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../../components/ui/card";
import { Input } from "../../../components/ui/input";
import { ScrollArea, ScrollBar } from "../../../components/ui/scroll-area";
import { Separator } from "../../../components/ui/separator";
import { formatRupee } from "../../../utils/helpers/formatters";

interface Props {
  cartItems: CheckoutCartItem[];
  quantities: Record<number, number>;
  onQuantityChange: (itemId: number, quantity: number) => void;
  setIsOutOfStock: React.Dispatch<React.SetStateAction<boolean>>;
}

export const ProductSection = ({
  cartItems,
  quantities,
  onQuantityChange,
  setIsOutOfStock,
}: Props) => {
  const [localQuantities, setLocalQuantities] = useState<
    Record<number, string>
  >(() =>
    cartItems.reduce((acc, item) => {
      acc[item.id] = (quantities[item.id] ?? item.quantity).toString();
      return acc;
    }, {} as Record<number, string>)
  );

  const [quantityErrors, setQuantityErrors] = useState<Record<number, string>>(
    {}
  );

  const handleQuantityChange = (
    itemId: number,
    value: string,
    currentStock: number
  ) => {
    setLocalQuantities((prev) => ({ ...prev, [itemId]: value }));

    let quantity = parseInt(value);
    if (Number.isNaN(quantity) || quantity < 1) {
      quantity = 1;
    }

    if (quantity > currentStock) {
      // Set error
      setQuantityErrors((prev) => ({ ...prev, [itemId]: "Not enough stock" }));
    } else {
      // Clear error
      setQuantityErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[itemId];
        return newErrors;
      });
      onQuantityChange(itemId, quantity);
    }

    // Check if any errors remain after this change
    setQuantityErrors((prevErrors) => {
      const newErrors = { ...prevErrors };
      if (quantity > currentStock) {
        newErrors[itemId] = "Not enough stock";
      } else {
        delete newErrors[itemId];
      }

      setIsOutOfStock(Object.keys(newErrors).length > 0);
      return newErrors;
    });
  };

  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold">Products</h2>
      <Separator />
      <ScrollArea className="w-full">
        <div className="flex space-x-4 pb-4">
          {cartItems.map((item, idx) => {
            const unitPrice =
              item.quantity > 0
                ? item.total_price / item.quantity
                : item.total_price;
            const image =
              item.image ||
              item.variant_details?.thumbnail ||
              "/placeholder.jpg";
            const stock = item.variant_details?.current_stock ?? 1;

            return (
              <Card key={idx} className="w-64 flex-shrink-0">
                <CardHeader className="p-2">
                  <CardTitle className="text-base">{item.name}</CardTitle>
                </CardHeader>
                <CardContent className="p-4 space-y-2">
                  <img
                    src={image}
                    alt={item.name}
                    onError={(e) =>
                      (e.currentTarget.src =
                        "https://cdn.pixabay.com/photo/2017/11/10/04/47/image-2935360_1280.png")
                    }
                    className="w-full h-32 object-cover rounded-md"
                  />
                  <div className="text-sm text-muted-foreground">
                    Size: {item.size?.size}
                  </div>
                  <div className="text-lg font-semibold text-primary">
                    {formatRupee(unitPrice)}
                  </div>

                  <div className="space-y-1">
                    <label
                      htmlFor={`quantity-${item.id}`}
                      className="text-sm font-medium"
                    >
                      Quantity (Max: {stock})
                    </label>
                    <Input
                      id={`quantity-${item.id}`}
                      type="number"
                      min={1}
                      max={stock}
                      value={
                        localQuantities[item.id] ??
                        (quantities[item.id] ?? item.quantity).toString()
                      }
                      onChange={(e) =>
                        handleQuantityChange(item.id, e.target.value, stock)
                      }
                      aria-invalid={!!quantityErrors[item.id]}
                      aria-describedby={`error-${item.id}`}
                    />
                    {quantityErrors[item.id] && (
                      <p
                        id={`error-${item.id}`}
                        className="text-xs text-destructive mt-1"
                        role="alert"
                      >
                        {quantityErrors[item.id]}
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </section>
  );
};
