import ProductCard from "./ProductCard";
import ProductCardSkeleton from "./ProductCardSkeleton";
import type { Product } from "../types/Products";
import { useWishlist } from "../hooks/useWishlist";
import type { FilterType } from "../hooks/useSearchProducts";
import { Button } from "../../../components/ui/button";

interface Props {
  products: Product[];
  loading: boolean;
  filters?: FilterType;
  onClearFilters?: () => void;
}

const ProductGrid: React.FC<Props> = ({ products, loading, filters, onClearFilters }) => {
  const { wishlist, isLoading, addToWishlist, removeFromWishlist, updatingIds } =
    useWishlist();

  // Check if any filters are applied
  const hasActiveFilters = filters && (
    (filters.category && filters.category.length > 0) ||
    (filters.fabric_type && filters.fabric_type.length > 0) ||
    (filters.availability && filters.availability.length > 0) ||
    filters.min_price !== undefined ||
    filters.max_price !== undefined
  );

  if (!loading && !products.length) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4">
        <div className="text-center">
          <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
            <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">
            {hasActiveFilters ? "No products match your filters" : "No products found"}
          </h3>
          <p className="text-gray-500 mb-6 max-w-md">
            {hasActiveFilters 
              ? "Try adjusting your filters or clearing them to see more products."
              : "There are no products available at the moment."
            }
          </p>
          {hasActiveFilters && (
            <div className="text-sm text-gray-600">
              <p className="mb-2">Active filters:</p>
              <div className="flex flex-wrap gap-2 justify-center">
                {filters.category && filters.category.length > 0 && (
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
                    Categories: {filters.category.join(", ")}
                  </span>
                )}
                {filters.fabric_type && filters.fabric_type.length > 0 && (
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs">
                    Fabrics: {filters.fabric_type.join(", ")}
                  </span>
                )}
                {filters.availability && filters.availability.length > 0 && (
                  <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs">
                    Availability: {filters.availability.map(av => av === "in_stock" ? "In Stock" : "Low Stock").join(", ")}
                  </span>
                )}
                {(filters.min_price !== undefined || filters.max_price !== undefined) && (
                  <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-xs">
                    Price: ₹{filters.min_price || 0} - {filters.max_price ? `₹${filters.max_price}` : "∞"}
                  </span>
                )}
              </div>
            </div>
          )}
          {hasActiveFilters && onClearFilters && (
            <Button 
              onClick={onClearFilters}
              variant="outline"
              className="mt-4"
            >
              Clear All Filters
            </Button>
          )}
        </div>
      </div>
    );
  }

  const isInWishlist = (productId: number, variantId: number, sizeId: number) =>
    wishlist.some(
      (item) =>
        item.productId === productId &&
        item.variantId === variantId &&
        item.sizeId === sizeId
    );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-2 pt-4">
      {loading &&
        Array.from({ length: 12 }).map((_, idx) => (
          <ProductCardSkeleton key={idx} />
        ))}

      {!loading &&
        products.map((product) => {
          const variant = product.variants?.[0];
          const size = variant?.sizes?.[0];
          const inWishlist = isInWishlist(product.id, variant?.id || 0, size?.id || 0);

          const wishlistItem = wishlist.find(
            (item) =>
              item.productId === product.id &&
              item.variantId === variant?.id &&
              item.sizeId === size?.id
          );

          return (
            <ProductCard
              key={product.id}
              product={product}
              inWishlist={inWishlist}
              onToggleWishlist={() => {
                if (inWishlist && wishlistItem?.wishlistId) {
                  removeFromWishlist(wishlistItem.wishlistId);
                } else {
                  addToWishlist({
                    productId: product.id,
                    variantId: variant?.id || 0,
                    sizeId: size?.id || 0,
                  });
                }
              }}
              isLoading={
                loading || isLoading || updatingIds.includes(wishlistItem?.wishlistId || 0)
              }
            />
          );
        })}
    </div>
  );
};

export default ProductGrid;
