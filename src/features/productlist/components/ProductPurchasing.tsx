import React from "react";
import { Heart } from "lucide-react";
import type { Variant } from "../types/Products";
import { Button } from "../../../components/ui/button";
import { useNavigate } from "react-router-dom";

interface Props {
  productName: string;
  productVariants: Variant[];
  availableSizes: string[];
  selectedColor: string | null;
  setSelectedColor: (c: string | null) => void;
  selectedSize: string | null;
  setSelectedSize: (s: string | null) => void;
  quantity: number;
  setQuantity: (n: number) => void;
  selectedVariant?: Variant;
  onAddToCart: () => void;
  onBuyNow: () => void;
  onWishlistToggle: () => void;
  inWishlist: boolean;
  onShowSizeChart: () => void;
  inCart: boolean | undefined;
  wishlistDisabled?: boolean;
}

const ProductPurchasing: React.FC<Props> = ({
  productVariants,
  availableSizes,
  selectedColor,
  setSelectedColor,
  selectedSize,
  setSelectedSize,
  quantity,
  setQuantity,
  selectedVariant,
  onAddToCart,
  onBuyNow,
  onWishlistToggle,
  inWishlist,
  onShowSizeChart,
  inCart,
  wishlistDisabled,
}) => {
  const navigate = useNavigate();
  const colors = Array.from(new Set(productVariants.map((v) => v.color)));

  const stock =
    selectedSize && selectedVariant
      ? selectedVariant.sizes?.find(
          (s) => s.size.toLowerCase() === selectedSize.toLowerCase()
        )?.current_stock ?? 0
      : null;

  const isOutOfStock = stock === 0 && selectedSize !== null;

  return (
    <div className="mt-6 space-y-4">
      {/* Pricing */}
      <div className="text-2xl font-bold text-black">
        ₹{Number(selectedVariant?.wholesale_price || 0) * quantity}
      </div>
      <div className="text-gray-500 line-through">
        ₹{Number(selectedVariant?.cost_price || 0) * quantity}
      </div>

      {/* Quantity Selector */}
      <div className="flex items-center gap-3">
        <label htmlFor="quantity" className="text-sm font-medium">
          Quantity:
        </label>
        <div className="flex border rounded-md">
          <button
            className="px-3 py-1 text-lg"
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            disabled={isOutOfStock || quantity <= 1}
          >
            –
          </button>

          <input
            id="quantity"
            type="number"
            value={quantity}
            onChange={(e) => {
              const val = Math.max(1, Number(e.target.value) || 1);
              if (stock !== null) {
                setQuantity(val > stock ? stock : val);
              } else {
                setQuantity(val);
              }
            }}
            className="w-12 text-center border-l border-r"
            min={1}
            max={stock ?? undefined}
            disabled={isOutOfStock}
          />

          <button
            className="px-3 py-1 text-lg"
            onClick={() =>
              setQuantity(
                stock !== null ? Math.min(stock, quantity + 1) : quantity + 1
              )
            }
            disabled={isOutOfStock || (stock !== null && quantity >= stock)}
          >
            +
          </button>
        </div>
      </div>

      <div className="mt-4">
        <h3 className="font-semibold text-sm mb-1">Available Colors</h3>
        <div className="flex flex-wrap items-center gap-2">
          {colors.map((color) => (
            <button
              key={color}
              onClick={() => {
                setSelectedColor(color);
                setSelectedSize(null);
              }}
              className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${
                selectedColor === color ? "border-blue-600" : "border-gray-300"
              }`}
              style={{
                backgroundColor: color.toLowerCase(),
                borderColor:
                  color.toLowerCase() === "white" ? "#ccc" : undefined,
              }}
              title={color}
            />
          ))}
          <button
            onClick={onShowSizeChart}
            className="ml-2 text-xs text-blue-600 hover:underline"
          >
            Size Chart
          </button>
        </div>
      </div>

      <div className="mt-4">
        <h3 className="font-semibold text-sm mb-1">Select Size</h3>
        <div className="flex flex-wrap gap-2">
          {availableSizes.map((size) => {
            // Find the stock for this size in the selected color variant
            const sizeStock = selectedColor 
              ? productVariants
                  .find(v => v.color === selectedColor)
                  ?.sizes?.find(s => s.size.toLowerCase() === size.toLowerCase())?.current_stock || 0
              : productVariants
                  .flatMap(v => v.sizes || [])
                  .find(s => s.size.toLowerCase() === size.toLowerCase())?.current_stock || 0;

            const isAvailable = sizeStock > 0;

            return (
              <button
                key={`${selectedColor}-${size}`}
                onClick={() => isAvailable && setSelectedSize(size)}
                disabled={!isAvailable}
                className={`px-4 py-2 border rounded-lg text-sm flex flex-col items-center min-w-[60px] ${
                  selectedSize === size
                    ? "bg-blue-700 text-white shadow-md border-blue-800"
                    : "bg-white hover:bg-gray-50"
                } ${
                  !isAvailable
                    ? "opacity-40 cursor-not-allowed"
                    : "cursor-pointer"
                }`}
              >
                <span className="font-medium">{size}</span>
                <span className={`text-xs ${
                  selectedSize === size 
                    ? "text-blue-100" 
                    : isAvailable 
                      ? "text-green-600" 
                      : "text-red-500"
                }`}>
                  {isAvailable ? `${sizeStock} left` : "Out of stock"}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex gap-4 mt-4 items-center">
        <Button
          onClick={onBuyNow}
          className={`px-5 py-2 rounded-md text-sm ${
            isOutOfStock
              ? "bg-gray-400 cursor-not-allowed opacity-50"
              : "bg-green-500 hover:bg-green-600 text-white"
          }`}
          disabled={isOutOfStock}
        >
          {isOutOfStock ? "Out of Stock" : "Buy Now"}
        </Button>

        {typeof inCart === "boolean" ? (
          inCart ? (
            <Button onClick={() => navigate("/cart")} variant="outline">
              Go to Cart
            </Button>
          ) : (
            <Button
              onClick={onAddToCart}
              variant="outline"
              disabled={isOutOfStock}
            >
              Add to Cart
            </Button>
          )
        ) : (
          <Button
            onClick={onAddToCart}
            variant="outline"
            disabled
          >
            Loading...
          </Button>
        )}

        <div className="ml-auto">
          <button
            onClick={onWishlistToggle}
            type="button"
            aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
            className={`p-2 rounded-full border hover:scale-105 transition bg-white shadow disabled:opacity-50`}
            disabled={wishlistDisabled}
          >
            <Heart
              size={20}
              fill={inWishlist ? "currentColor" : "none"}
              className={`transition-transform duration-200 ${
                inWishlist ? "text-red-500 animate-pop" : "text-gray-600"
              }`}
              strokeWidth={1.5}
            />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductPurchasing;
