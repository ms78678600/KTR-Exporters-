import React from "react";
import type { BestSeller } from "../types/bestSeller";
import { placeholder } from "../../products/components/ProductCard";
import { formatRupee } from "../../../utils/helpers/formatters";
import { Card } from "../../../components/ui/card";

interface Props {
  product: BestSeller;
  onClick?: () => void;
}

export const BestSaleCard: React.FC<Props> = ({ product, onClick }) => {
  const imageUrl =
    product.images && product.images.length > 0
      ? product.images[0].image
      : "/placeholder.jpg";

  return (
    <Card
      onClick={onClick}
      className="bg-white overflow-hidden transform transition duration-300 hover:scale-[101%] p-0 hover:shadow-xl cursor-pointer"
    >
      <div className="relative w-full h-48 overflow-hidden">
        <img
          src={imageUrl || placeholder}
          alt={product.product_code}
          className="w-full h-full object-contain"
          onError={(e) => (e.currentTarget.src = placeholder)}
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        {/* Product code text */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-center">
          <span className="text-white text-sm font-semibold px-3 py-1 bg-black/50 rounded-full">
            {product.product_code} - {product?.color}
          </span>
        </div>
      </div>

      <div className="p-3 flex items-center justify-center">
        <span className="font-bold text-green-600 bg-green-100 px-3 py-1 rounded-full shadow-sm">
          {formatRupee(Number(product.wholesale_price))}
        </span>
      </div>
    </Card>
  );
};
