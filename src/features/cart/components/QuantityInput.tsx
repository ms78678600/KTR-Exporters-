import { useState } from "react";
import { Input } from "../../../components/ui/input";
import { Button } from "../../../components/ui/button";
import { Check } from "lucide-react";
import toast from "react-hot-toast";

interface QuantityInputProps {
  quantity: number;
  stock: number;
  onQuantityChange: (val: number) => void;
}

export function QuantityInput({
  quantity,
  stock,
  onQuantityChange,
}: QuantityInputProps) {
  const [qty, setQty] = useState<string>(quantity ? String(quantity) : "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = Number(qty);

    if (!parsed || isNaN(parsed)) {
      toast.error("Please enter a valid quantity");
      return;
    }
    if (parsed > stock) {
      toast.error(`Only ${stock} items in stock`);
      return;
    }
    if (parsed < 1) {
      toast.error("Quantity must be at least 1");
      return;
    }
    onQuantityChange(parsed);
  };

  return (
    <div className="flex items-center border border-gray-300 rounded-md shadow-sm overflow-hidden w-fit px-2">
      <form onSubmit={handleSubmit} className="flex items-center gap-1">
        <Input
          type="number"
          value={qty}
          onChange={(e) => setQty(e.target.value)}
          className="w-16 text-center border-0 focus-visible:ring-0 focus:outline-none
            appearance-none
            [&::-webkit-inner-spin-button]:appearance-none
            [&::-webkit-outer-spin-button]:appearance-none"
        />
        {qty !== String(quantity) && qty !== "" && (
          <Button
            type="submit"
            size="icon"
            variant="ghost"
            className="text-blue-600 hover:bg-blue-50 rounded-md"
          >
            <Check className="h-4 w-4" />
          </Button>
        )}
      </form>
    </div>
  );
}
