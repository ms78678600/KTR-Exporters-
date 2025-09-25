import { useEffect, useState } from "react";
import { BestSaleCard } from "./ProductCard";
import { useSkeletonLoader } from "../../../hooks/useSkeletonLoader";
import { getBestSellers } from "../apis/bestsaleService";
import type { PaginatedBestSellerResponse } from "../apis/bestsaleService";
import { useNavigate } from "react-router-dom";
import { Button } from "../../../components/ui/button";
import api from "../../../lib/api";

const BestSalePage = () => {
  const [pageData, setPageData] = useState<PaginatedBestSellerResponse>({
    count: 0,
    next: null,
    previous: null,
    results: [],
  });
  const [currentUrl, setCurrentUrl] = useState("/products/best-sellers/");
  const [loading, setLoading] = useState(true);

  const [totalPages, setTotalPages] = useState(1);

  const navigate = useNavigate();

  useEffect(() => {
    let ignore = false;
    setLoading(true);

    getBestSellers(currentUrl)
      .then((data) => {
        if (!ignore) {
          setPageData(data);
        }
        const a = Math.ceil(pageData.count / perPage);
        setTotalPages(a);
      })
      .catch()
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [currentUrl]);

  const perPage = 12;
  useEffect(() => {
    setTotalPages(Math.ceil(pageData.count / perPage) || 1);
  }, [pageData.count, perPage]);

  function getPageNumber(
    _nextUrl: string | null,
    prevUrl: string | null,
    currentUrl: string
  ): number {
    // If prevUrl is null, we are on page 1
    if (!prevUrl) return 1;
    // Otherwise, extract the page from currentUrl (e.g. ?page=2)
    const search = new URLSearchParams(currentUrl.split("?")[1] || "");
    return parseInt(search.get("page") || "1", 10);
  }

  // Enhanced product ID extraction function
  const extractProductId = (product: any): number | null => {
    // Try multiple possible product ID locations
    const possibleIds = [
      // Direct product ID references
      product?.product_id,
      product?.productId,
      product?.product?.id,
      product?.product,
      // If the product itself has an ID and seems to be a product (not variant)
      product?.id && !product?.color && !product?.stock_keeping_unit ? product.id : null,
    ];

    for (const id of possibleIds) {
      if (typeof id === "number" && id > 0) {
        return id;
      }
    }
    
    return null;
  };

  // Enhanced navigation handler
  const createHandleClick = (product: any) => async () => {
    // First try to get direct product ID
    const directId = extractProductId(product);
    
    if (directId) {
      navigate(`/products/${directId}`);
      return;
    }

    // If no direct ID, try different fallback strategies
    try {
      let resolvedId: number | null = null;

      // Strategy 1: If this looks like a variant (has color, SKU, etc), try variant API
      if (product?.id && (product?.color || product?.stock_keeping_unit)) {
        try {
          const variantRes = await api.get(`/variants/${product.id}/`);
          const variantProduct = variantRes.data?.product;
          resolvedId = typeof variantProduct === "number" 
            ? variantProduct 
            : typeof variantProduct?.id === "number" 
            ? variantProduct.id 
            : null;
        } catch (variantErr) {
          console.warn("Variant lookup failed for ID:", product.id, variantErr);
        }
      }

      // Strategy 2: Try using product_code to search for product
      if (!resolvedId && product?.product_code) {
        try {
          const searchRes = await api.get(`/products/?search=${product.product_code}`);
          const products = searchRes.data?.results || searchRes.data;
          if (Array.isArray(products) && products.length > 0) {
            resolvedId = products[0]?.id;
          }
        } catch (searchErr) {
          console.warn("Product code search failed:", product.product_code, searchErr);
        }
      }

      // Strategy 3: If this item has an ID, try treating it as a product directly
      if (!resolvedId && product?.id) {
        try {
          const productRes = await api.get(`/products/${product.id}/`);
          if (productRes.data?.id) {
            resolvedId = product.id;
          }
        } catch (directErr) {
          console.warn("Direct product lookup failed for ID:", product.id, directErr);
        }
      }

      if (resolvedId) {
        navigate(`/products/${resolvedId}`);
      } else {
        console.error("Could not resolve product ID for:", product);
        // Optionally show a user-friendly error message
        alert("Sorry, this product page is currently unavailable.");
      }
    } catch (err) {
      console.error("Failed to resolve product navigation:", err);
      alert("Sorry, there was an error loading the product page.");
    }
  };

  return (
    <div className="min-h-screen bg-[#001F5B] px-4 py-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-white text-center text-2xl font-semibold mb-4">
          Fast-Moving Wholesale Favorites
        </h1>

        {useSkeletonLoader(
          loading,
          <div className="grid grid-cols-2 gap-4">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="h-64 bg-gray-300 animate-pulse rounded-md"
              ></div>
            ))}
          </div>,
          <div className="grid grid-cols-2 gap-4">
            {pageData.results.map((product) => {
              return (
                <BestSaleCard
                  key={product.id}
                  product={product}
                  onClick={createHandleClick(product)}
                />
              );
            })}
          </div>
        )}
        <div className="flex justify-center items-center gap-4 my-6">
          <Button 
            variant="outline" 
            className="text-white rounded hover:text-white"
            onClick={() => setCurrentUrl(pageData.previous!)}
            disabled={
              !pageData.previous ||
              getPageNumber(pageData.next, pageData.previous, currentUrl) <= 1
            }
          >
            Prev
          </Button>

          <span className="text-lg font-medium text-white select-none">
            Page {getPageNumber(pageData.next, pageData.previous, currentUrl)}{" "}
            of {totalPages}
          </span>

          <Button 
            variant="outline" 
            className="text-white rounded hover:text-white"
            onClick={() => setCurrentUrl(pageData.next!)}
            disabled={
              !pageData.next ||
              totalPages <=
                getPageNumber(pageData.next, pageData.previous, currentUrl)
            }
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
};

export default BestSalePage;