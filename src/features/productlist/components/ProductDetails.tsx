import React, { useEffect, useState } from "react";
import type { Product } from "../types/Products";
import ProductImageMain from "../components/ProductImageMain";
import ProductImageThumbnails from "../components/ProductImageThumbnails";
import ProductInfo from "../components/ProductInfo";
import ProductPurchasing from "../components/ProductPurchasing";
import ProductReviews from "../components/ProductReviews";
import { SizeChartModal } from "../components/SizeChartModal";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import api from "../../../lib/api";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../../features/cart/slice/CartSlice";
import type { AppDispatch, RootState } from "../../../store/type";
import { useWishlist } from "../../products/hooks/useWishlist";
import type { CartItemType } from "../../../features/cart/types/cart.types";
import toast from "react-hot-toast";
import { placeholder } from "../../products/components/ProductCard";

interface Props {
  product: Product;
}

const normalizeImages = (images: any[] | undefined, categoryImage?: string) => {
  if (!images || images.length === 0) {
    return categoryImage ? [categoryImage] : [placeholder];
  }
  return images.map((img) =>
    typeof img === "string" ? img : img?.image || String(img)
  );
};

const ProductDetails: React.FC<Props> = ({ product }) => {
  const [inCart, setInCart] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [showSizeChart, setShowSizeChart] = useState(false);
  const [loadingReviews, setLoadingReviews] = useState(true);
  const [reviews, setReviews] = useState<any[]>([]);
  const [deliveryAddress, setDeliveryAddress] = useState<{
    location: string;
    pincode: string;
  } | null>(null);
  const [newReview, setNewReview] = useState({
    user: "",
    comment: "",
    rating: 0,
    lastSeenWorking: false,
  });
  const [selectedColor, setSelectedColor] = useState<string | null>(null);

  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const { items: cartItems, isLoading } = useSelector(
    (state: RootState) => state.cart
  );

  const { wishlist, addToWishlist, removeFromWishlist, updatingIds } =
    useWishlist();

  const availableSizes = [
    ...new Set(
      product.variants
        .filter((v) => (selectedColor ? v.color === selectedColor : true))
        .flatMap((v) => v.sizes?.map((s) => s.size) || [])
    ),
  ];

  const selectedVariant =
    product.variants.find(
      (v) =>
        (!selectedColor || v.color === selectedColor) &&
        (!selectedSize || v.sizes?.some((s) => s.size === selectedSize))
    ) || product.variants[0];

  const sizeObj = selectedVariant?.sizes?.find((s) => s.size === selectedSize);

  const images = normalizeImages(
    selectedVariant?.images as any[] | undefined,
    product.category?.image
  );

  const totalRatings = reviews.length;
  const averageRating =
    totalRatings > 0
      ? reviews.reduce((sum, r) => sum + r.rating, 0) / totalRatings
      : 0;

  const fetchReviews = async () => {
    try {
      const response = await api.get(
        `/review/product/${product.id}/reviewlist/`
      );
      const results = response.data?.results ?? [];
      if (Array.isArray(results)) setReviews(results);
    } catch {}
  };

  useEffect(() => {
    const fetchAddress = async () => {
      try {
        const res = await api.get("/orders/addresses/");
        const addresses = res.data?.results || [];
        if (Array.isArray(addresses) && addresses.length > 0) {
          const defaultAddress =
            addresses.find((a: any) => a.is_default) || addresses[0];
          setDeliveryAddress({
            location: `${defaultAddress.city}, ${defaultAddress.state}`,
            pincode: defaultAddress.pincode,
          });
        }
      } catch {}
    };
    fetchAddress();
  }, []);

  useEffect(() => {
    const loadReviews = async () => {
      setLoadingReviews(true);
      await fetchReviews();
      setLoadingReviews(false);
    };
    if (product?.id) loadReviews();
  }, [product.id]);

  useEffect(() => {
    if (!selectedSize || !selectedVariant) {
      setInCart(false);
      return;
    }
    setInCart(
      cartItems.some(
        (item: CartItemType) =>
          item.productId === product.id &&
          item.variantId === selectedVariant.id &&
          item.size === sizeObj
      )
    );
    console.log("cart items :",cartItems)
  }, [cartItems, product.id, selectedSize, selectedVariant]);

  const handleNextImage = () =>
    setSelectedImageIndex((prev) => (prev + 1) % images.length);
  const handlePrevImage = () =>
    setSelectedImageIndex((prev) => (prev - 1 + images.length) % images.length);

  const handleQuantityChange = (value: number) => {
    if (value >= 1) setQuantity(value);
  };

  const handleBuyNow = () => {
    if (!selectedColor) {
      Swal.fire("Please select a color ", "", "info");
      return;
    }
    if (!selectedSize) {
      Swal.fire("Please select a size ", "", "info");
      return;
    }
    if (!sizeObj || sizeObj.current_stock < quantity) {
      Swal.fire(
        "Out of stock",
        "Selected size is not available in requested quantity.",
        "warning"
      );
      return;
    }

    const productArray = [
      {
        productId: product.id,
        name: product.name,
        variantId: selectedVariant?.id,
        color: selectedVariant?.color,
        size: sizeObj,
        quantity,
        price: selectedVariant?.wholesale_price,
        image: selectedVariant?.images?.[0]?.image || product.category?.image,
        stock: sizeObj.current_stock,
      },
    ];

    navigate("/checkout", { state: { products: productArray } });
  };

  const handleAddToCart = async () => {
    if (!selectedColor) {
      Swal.fire("Please select a color ", "", "info");
      return;
    }
    if (!selectedSize) {
      Swal.fire("Please select a size ", "", "info");
      return;
    }
    if (!selectedVariant) return;

    if (!sizeObj || sizeObj.current_stock < quantity) {
      Swal.fire(
        "Out of stock",
        "Selected size is not available in requested quantity.",
        "warning"
      );
      return;
    }

    const existsInCart = cartItems.some(
      (item: CartItemType) =>
        item.productId === product.id &&
        item.variantId === selectedVariant.id &&
        item.size === sizeObj
    );

    if (existsInCart) {
      Swal.fire({
        icon: "info",
        title: "Already in cart",
        text: `${product.name} (${selectedSize}) is already in your cart.`,
        toast: true,
        position: "top-end",
        showConfirmButton: false,
        timer: 1500,
      });
      return;
    }

    dispatch(
      addToCart({
        id: Date.now(),
        productId: product.id,
        variantId: selectedVariant.id,
        sizeId: sizeObj.id,
        size: sizeObj,
        name: product.name,
        image: selectedVariant?.images?.[0]?.image || product.category?.image,
        seller: "Fashions",
        price: selectedVariant?.wholesale_price,
        quantity,
        stock: sizeObj.current_stock,
      })
    );

    Swal.fire({
      icon: "success",
      title: "Added to cart!",
      text: `${product.name} has been added to your cart.`,
      toast: true,
      position: "top-end",
      showConfirmButton: false,
      timer: 2000,
    });

    try {
      await api.post("/cart/", {
        product: product.id,
        variant: selectedVariant.id,
        size: sizeObj.id,
        quantity,
      });
    } catch (err) {
      toast.error("Failed to add to the cart.");
    }
  };

  const handleWishlist = () => {
    if (!sizeObj) {
      Swal.fire("Please select a size ", "", "info");
      return;
    }

    const existingItem = wishlist.find(
      (item) =>
        item.productId === product.id &&
        item.variantId === selectedVariant.id &&
        item.sizeId === sizeObj.id
    );

    if (existingItem?.wishlistId) {
      removeFromWishlist(existingItem.wishlistId);
    } else {
      addToWishlist({
        productId: product.id,
        variantId: selectedVariant.id,
        sizeId: sizeObj.id,
      });
    }
  };

  const isInWishlist =
    !!sizeObj &&
    wishlist.some(
      (item) =>
        item.productId === product.id &&
        item.variantId === selectedVariant.id &&
        item.sizeId === sizeObj.id
    );

  const submitReview = async () => {
    if (!newReview.comment || newReview.rating === 0) {
      Swal.fire("Please fill in comment and rating", "", "warning");
      return;
    }
    try {
      const response = await api.post("/review/reviewcreate/", {
        rating: newReview.rating,
        comment: newReview.comment,
        product: product.id,
      });
      Swal.fire("Review submitted!", "", "success");
      setReviews([response.data, ...reviews]);
      setNewReview({
        user: "",
        comment: "",
        rating: 0,
        lastSeenWorking: false,
      });
    } catch {}
  };

  return (
    <div className="max-w-5xl mx-auto p-4">
      <ProductInfo
        product={{ ...product, rating: averageRating, totalRatings }}
        reviewsCount={reviews.length}
      />

      <div className="flex flex-col md:flex-row gap-6 mt-6">
        <ProductImageMain
          images={images}
          selectedIndex={selectedImageIndex}
          onPrev={handlePrevImage}
          onNext={handleNextImage}
        />
        <ProductImageThumbnails
          images={images}
          selectedIndex={selectedImageIndex}
          onSelect={setSelectedImageIndex}
        />
      </div>

      <ProductPurchasing
        productName={product.name}
        productVariants={product.variants}
        availableSizes={availableSizes}
        selectedColor={selectedColor}
        setSelectedColor={setSelectedColor}
        selectedSize={selectedSize}
        setSelectedSize={setSelectedSize}
        quantity={quantity}
        setQuantity={handleQuantityChange}
        selectedVariant={selectedVariant}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
        onWishlistToggle={handleWishlist}
        inWishlist={isInWishlist}
        wishlistDisabled={
          !!sizeObj &&
          updatingIds.includes(
            wishlist.find(
              (item) =>
                item.productId === product.id &&
                item.variantId === selectedVariant.id &&
                item.sizeId === sizeObj.id
            )?.wishlistId || 0
          )
        }
        onShowSizeChart={() => setShowSizeChart(true)}
        inCart={isLoading ? undefined : inCart}
      />

      <div className="text-sm text-gray-600 space-y-1 mt-4">
        <div className="flex justify-between items-center">
          <p className="text-black font-medium">
            Deliver to:{" "}
            {deliveryAddress ? (
              <span className="text-gray-700">
                {deliveryAddress.location} • {deliveryAddress.pincode}
              </span>
            ) : (
              <span className="text-gray-500">Loading address...</span>
            )}
          </p>
        </div>
      </div>

      <div className="border-t pt-6 mt-6">
        <h3 className="text-lg font-semibold mb-2">Specifications</h3>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 text-sm">
          <li>
            <strong>Category:</strong> {product.category?.name}
          </li>
          <li>
            <strong>Sizes:</strong>{" "}
            {selectedVariant?.sizes?.map((s) => s.size).join(", ") || "N/A"}
          </li>
          <li>
            <strong>Product Code:</strong> {selectedVariant?.product_code}
          </li>
          <li>
            <strong>SKU:</strong> {selectedVariant?.stock_keeping_unit}
          </li>
        </ul>
      </div>

      <ProductReviews
        reviews={reviews}
        newReview={newReview}
        setNewReview={setNewReview}
        onSubmitReview={submitReview}
        loading={loadingReviews}
      />

      {showSizeChart && (
        <SizeChartModal
          isOpen={showSizeChart}
          onClose={() => setShowSizeChart(false)}
        />
      )}
    </div>
  );
};

export default ProductDetails;
