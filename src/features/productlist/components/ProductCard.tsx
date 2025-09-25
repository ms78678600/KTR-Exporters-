import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Star, Heart } from "lucide-react";
import { type Product } from "../types/Products";
import { placeholder } from "../../products/components/ProductCard";



interface Props {
  product: Product;
  inWishlist: boolean;
  onToggleWishlist: (payload: {
    productId: number;
    variantId: number;
    sizeId: number;

  }) => void;
  isLoading: boolean;
}

const ProductCard: React.FC<Props> = ({ product, inWishlist, onToggleWishlist,isLoading }) => {
  console.log(isLoading)
  const [displayImage, setDisplayImage] = useState<string>(placeholder);

  const firstVariant = product.variants?.[0];
  const productCode = firstVariant?.product_code;
  const fabric = product.fabric_type || "";

  const getPriceRange = (variants: Product["variants"]) => {
    if (!variants?.length) return null;
    const prices = variants.map((v) => Number(v.wholesale_price));
    const min = Math.min(...prices);
    const max = Math.max(...prices);
    return min === max
      ? `₹${min.toFixed(2)}`
      : `₹${min.toFixed(2)} - ₹${max.toFixed(2)}`;
  };

  const getStockStatus = (variants: Product["variants"]) => {
    if (!variants?.length) return "No Stock";
    const totalStock = variants.reduce(
      (acc, v) =>
        acc +
        (v.sizes?.reduce((sAcc, s) => sAcc + s.current_stock, 0) || 0),
      0
    );
    if (totalStock === 0) return "Out of Stock";
    if (totalStock < 10) return "Low Stock";
    return "In Stock";
  };

  const stockStatus = getStockStatus(product.variants);
  const stockColorClass =
    stockStatus === "Out of Stock"
      ? "bg-red-100 text-red-700"
      : stockStatus === "Low Stock"
      ? "bg-yellow-100 text-yellow-700"
      : "bg-green-100 text-green-700";

  const variantWithImages = product.variants?.find((v) => v.images?.length > 0);
  const mainImage =
    product.thumbnail ||
    variantWithImages?.images?.[0]?.image ||
    product.category?.image ||
    placeholder;
  const hoverImage = variantWithImages?.images?.[1]?.image || mainImage;

  useEffect(() => {
    setDisplayImage(mainImage);
  }, [mainImage]);

  return (
    <Link
      to={`/products/${product.id}`}
      className={`bg-white p-4 rounded-2xl shadow-md hover:shadow-lg transition duration-300 flex flex-col gap-2 group relative ${
        stockStatus !== "In Stock" ? "opacity-80" : ""
      }`}
      onMouseEnter={() => setDisplayImage(hoverImage)}
      onMouseLeave={() => setDisplayImage(mainImage)}
    >
      <button
        type="button"
        disabled={stockStatus === "Out of Stock" || isLoading} 
        className={`absolute top-6 right-6 z-10 p-1 rounded-full bg-white shadow hover:scale-110 transition ${
          stockStatus === "Out of Stock" || isLoading ? "opacity-50 cursor-not-allowed" : ""
        }`}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();

          const firstVariant = product.variants?.[0];
          const firstSize = firstVariant?.sizes?.[0];

          if (firstVariant && firstSize) {
            onToggleWishlist({
              productId: product.id,
              variantId: firstVariant.id,
              sizeId: firstSize.id,
            });
          }
        }}
      >
        <Heart
          size={18}
          className={inWishlist ? "text-red-500 fill-red-500" : "text-gray-600"}
        />
      </button>

      <div className="aspect-square w-full overflow-hidden rounded-xl bg-gray-100">
        <img
          src={displayImage}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
          onError={(e) => {
            (e.target as HTMLImageElement).src = placeholder;
          }}
        />
      </div>

      <h2 className="text-base font-semibold text-gray-800 truncate">
        {product.name}
      </h2>

      <p className="text-sm text-gray-500 truncate">
        {productCode || "N/A"} {fabric ? ` · ${fabric}` : ""}
      </p>

      {stockStatus !== "In Stock" && (
        <div className={`inline-block px-2 py-1 text-xs font-semibold rounded ${stockColorClass}`}>
          {stockStatus}
        </div>
      )}

      <div className="flex items-center gap-1 text-yellow-500 mt-1">
        {Array.from({ length: 4 }, (_, idx) => (
          <Star key={idx} size={16} fill="currentColor" stroke="none" />
        ))}
        <Star size={16} strokeWidth={1.5} />
      </div>

      <div className="mt-1 flex items-center gap-2">
        <span className="font-bold text-base text-gray-900">{getPriceRange(product.variants)}</span>
      </div>
    </Link>
  );
};

export default ProductCard;
