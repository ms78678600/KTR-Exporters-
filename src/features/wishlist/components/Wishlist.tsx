import { useWishlist } from "../hooks/useWishlist";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

export default function Wishlist() {
  const { wishlist, loading, removeItem } = useWishlist();
  const navigate = useNavigate();
  
  // ✅ Confirmation before removing item
  const handleRemove = (id: number) => {
    Swal.fire({
      title: "Remove item?",
      text: "Are you sure you want to remove this item from your wishlist?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, remove it",
    }).then((result) => {
      if (result.isConfirmed) {
        removeItem(id);
        Swal.fire(
          "Removed!",
          "The item has been removed from your wishlist.",
          "success"
        );
      }
    });
  };

  // Normalize images similar to ProductDetails component
  const normalizeImages = (images: any[] | undefined, categoryImage?: string) => {
    if (!images || images.length === 0) {
      return categoryImage ? [categoryImage] : ["/placeholder-image.png"];
    }
    return images.map((img) =>
      typeof img === "string" ? img : img?.image || String(img)
    );
  };

  // Get product details with proper fallbacks
  const getProductDetails = (item: any) => {
    console.log("Wishlist item data:", item); // Debug log
    
    // Try multiple data paths to find the correct structure
    const variantDetails = item.variant_details || item.product_details;
    const productDetails = item.product_details || item.variant_details?.product;
    
    // Try to extract category from multiple possible paths
    // let category = "";
    // if (productDetails?.category?.name) {
    //   category = productDetails.category.name;
    // } else if (variantDetails?.category?.name) {
    //   category = variantDetails.category.name;
    // } else if (item.category?.name) {
    //   category = item.category.name;
    // } else if (item.product_details?.category?.name) {
    //   category = item.product_details.category.name;
    // }
    
    // Try to extract color from multiple possible paths
    let color = "N/A";
    if (variantDetails?.color) {
      color = variantDetails.color;
    } else if (productDetails?.color) {
      color = productDetails.color;
    } else if (item.color) {
      color = item.color;
    } else if (item.product_details?.color) {
      color = item.product_details.color;
    }
    
    // Try to extract size from multiple possible paths
    let size = "N/A";
    if (variantDetails?.size) {
      size = variantDetails.size;
    } else if (productDetails?.size) {
      size = productDetails.size;
    } else if (item.size) {
      size = item.size;
    } else if (item.product_details?.size) {
      size = item.product_details.size;
    }
    
    // Try to extract price from multiple possible paths
    let price = null;
    if (variantDetails?.wholesale_price) {
      price = variantDetails.wholesale_price;
    } else if (productDetails?.wholesale_price) {
      price = productDetails.wholesale_price;
    } else if (item.wholesale_price) {
      price = item.wholesale_price;
    } else if (item.product_details?.wholesale_price) {
      price = item.product_details.wholesale_price;
    }
    
    // Try to extract product ID from multiple possible paths (strongest first)
    const productId =
      (variantDetails && typeof variantDetails.product?.id === "number"
        ? variantDetails.product.id
        : undefined) ??
      (productDetails && typeof productDetails.id === "number"
        ? productDetails.id
        : undefined) ??
      (typeof item.product_id === "number" ? item.product_id : undefined) ??
      (typeof item.product === "number" ? item.product : undefined) ??
      (typeof item.product_details?.id === "number"
        ? item.product_details.id
        : undefined) ??
      (typeof item.variant_details?.product === "number"
        ? item.variant_details.product
        : undefined) ??
      null;
    
    // Try to extract images from multiple possible paths
    let images = [];
    if (variantDetails?.images) {
      images = variantDetails.images;
    } else if (productDetails?.images) {
      images = productDetails.images;
    } else if (item.images) {
      images = item.images;
    } else if (item.product_details?.images) {
      images = item.product_details.images;
    }
    
    // Try to extract category image from multiple possible paths
    let categoryImage = null;
    if (productDetails?.category?.image) {
      categoryImage = productDetails.category.image;
    } else if (variantDetails?.category?.image) {
      categoryImage = variantDetails.category.image;
    } else if (item.category?.image) {
      categoryImage = item.category.image;
    } else if (item.product_details?.category?.image) {
      categoryImage = item.product_details.category.image;
    }
    
    
    return {
      color,
      size,
      price,
      productId,
      images,
      categoryImage
    };
  };

  if (loading) {
    return (
      <p className="text-center mt-6 text-gray-500">Loading wishlist...</p>
    );
  }

  if (wishlist.length === 0) {
    return (
      <p className="text-center mt-6 text-gray-500">Your wishlist is empty.</p>
    );
  }

  return (
    <div className="sm:p-6">
      {wishlist.map((item) => {
        const details = getProductDetails(item);
        const images = normalizeImages(details.images, details.categoryImage);
        const mainImage = images[0];
        
        return (
          <div
            key={item.id}
            className="flex items-center justify-between bg-white shadow rounded-lg p-4 mb-3"
          >
            {/* Product image & details */}
            <div className="flex items-center gap-4">
              <img
                src={mainImage}
                alt={item.product_name}
                onError={(e) => {
                  // If image fails to load, try other images or category image
                  const target = e.currentTarget as HTMLImageElement;
                  if (images.length > 1) {
                    target.src = images[1];
                  } else if (details.categoryImage) {
                    target.src = details.categoryImage;
                  } else {
                    target.src = "/placeholder-image.png";
                  }
                }}
                className="w-20 h-20 object-cover rounded cursor-pointer hover:opacity-80 transition"
                onClick={() => {
                  if (typeof details.productId === "number") {
                    navigate(`/products/${details.productId}`);
                  } else {
                    console.warn("No valid productId for wishlist item", item);
                  }
                }}
              />
              <div className="flex-1">
                <h3
                  className="text-lg font-medium text-blue-600 cursor-pointer hover:underline mb-1"
                  onClick={() => {
                    if (typeof details.productId === "number") {
                      navigate(`/products/${details.productId}`);
                    } else {
                      console.warn("No valid productId for wishlist item", item);
                    }
                  }}
                >
                  {item.product_name}
                </h3>
                
                <p className="text-sm text-gray-600 mb-1">
                  <span className="font-medium">Color:</span> {details.color} | <span className="font-medium">Size:</span> {details.size}
                </p>
                {details.price && (
                  <p className="text-sm font-medium text-green-600">
                    <span className="font-medium">Price:</span> ₹{details.price}
                  </p>
                )}
              </div>
            </div>

            {/* Remove button with confirmation */}
            <button
              onClick={() => handleRemove(item.id)}
              className="text-red-500 hover:text-red-700 hover:underline px-3 py-1 rounded transition-colors"
            >
              Remove
            </button>
          </div>
        );
      })}
    </div>
  );
}
