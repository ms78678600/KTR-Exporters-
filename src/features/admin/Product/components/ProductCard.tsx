import { useNavigate } from "react-router-dom";
import { Pencil } from "lucide-react";
import type { Product } from "../../../products/types/Products";
import api, { baseURL } from "../../../../lib/api";
import { placeholder } from "../../../products/components/ProductCard";
import { Card } from "../../../../components/ui/card";
import DeleteDialogAlert from "./DeleteDialog";

interface Props {
  product: Product;
  refetch: () => void;
}

const ProductCard = ({ product, refetch }: Props) => {
  const navigate = useNavigate();

  // Find first variant with images
  const variantWithImages = product.variants.find(
    (v) => v.images && v.images.length > 0
  );

  // Get primary image URL safely
  let primaryImage = "";
  if (variantWithImages?.images?.[0]?.image) {
    primaryImage = variantWithImages.images[0].image.trim();
  } else if (product.category?.image) {
    primaryImage = product.category.image.trim();
  }

  // Construct full image URL
  const fullImageUrl = primaryImage
    ? /^https?:\/\//i.test(primaryImage)
      ? primaryImage
      : `${baseURL}${primaryImage}`
    : "";

  // Calculate total stock
  const totalStock = product.variants.reduce((sum, v) => {
    return (
      sum + v.sizes.reduce((sizeSum, s) => sizeSum + (s.current_stock || 0), 0)
    );
  }, 0);

  return (
    <Card className="border p-0 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <div className="aspect-square bg-gray-100 relative group">
        <div className="absolute top-2 right-2 p-2 flex items-center gap-2">
          <button
            onClick={() => navigate(`/admin/products/${product.id}/edit`)}
            className=" bg-white h-10 w-10 flex items-center justify-center rounded-full shadow hover:bg-gray-100 transition"
            title="Edit Product"
            aria-label="Edit product"
          >
            <Pencil className="w-4 h-4 text-blue-600" />
          </button>
          <DeleteDialogAlert
            onDelete={async () => {
              const res = await api.delete(`/products/${product.id}`);
              refetch();
              return res;
            }}
          />
        </div>

        <img
          src={fullImageUrl || placeholder}
          alt={product.name || "Unnamed Product"}
          className="w-full h-full object-cover aspect-square"
          loading="lazy"
          onError={(e) => (e.currentTarget.src = placeholder)}
        />
      </div>

      <div className="p-4">
        <h3 className="font-medium text-lg line-clamp-1">
          {product.name || "Unnamed Product"}
        </h3>
        <p className="text-gray-600 text-sm">{product.product_type || "N/A"}</p>
        <div className="mt-2 space-y-1">
          <p className="text-sm">
            Variants:{" "}
            <span className="font-medium">{product.variants.length}</span>
          </p>
          <p className="text-sm">
            Total Stock: <span className="font-medium">{totalStock}</span>
          </p>
        </div>
      </div>
    </Card>
  );
};

export default ProductCard;
