import ProductCardSkeleton from "../../../products/components/ProductCardSkeleton";
import type { Product } from "../../../products/types/Products";
import ProductCard from "./ProductCard";

interface Props {
  products: Product[];
  loading: boolean;
  refetch: () => void;
}

const ProductGrid: React.FC<Props> = ({ products, loading,refetch }) => {
  if (!loading && !products.length) return <p>No products found.</p>;
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-2 pt-4">
      {loading &&
        Array.from({ length: 12 }).map((_, idx) => (
          <ProductCardSkeleton key={idx} />
        ))}

      {!loading &&
        products.map((product) => {
          return <ProductCard refetch={refetch} key={product.id} product={product} />;
        })}
    </div>
  );
};

export default ProductGrid;
