import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import { fetchProducts as fetchFromApi } from "../services/productService";
import type { Product } from "../types/Products";
import { mapApiProductToUI } from "../utils/mapResults";
import toast from "react-hot-toast";

export type FilterType = {
  category: string[];
  fabric_type: string[];
  min_price?: number;
  max_price?: number;
  availability: string[];
};

const LIMIT = 12;

export const useSearchProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [next, setNext] = useState<string | null>(null);
  const [previous, setPrevious] = useState<string | null>(null);
  const [totalPage, setTotalPage] = useState<number>(1)
  const [page, setPage] = useState<number>(1)
  const [filters, setFilters] = useState<FilterType>({
    category: [],
    fabric_type: [],
    availability: [],
    min_price: undefined,
    max_price: undefined,
  });

  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    const newFilters: FilterType = {
      category: searchParams.get("category")?.split(',') || [],
      fabric_type: searchParams.get("fabric_type")?.split(',') || [],
      availability: searchParams.get("availability")?.split(',') || [],
      min_price: searchParams.get("min_price") ? Number(searchParams.get("min_price")) : undefined,
      max_price: searchParams.get("max_price") ? Number(searchParams.get("max_price")) : undefined,
    };
    setFilters(newFilters);
  }, [searchParams]);

  const load = async () => {
    setLoading(true);

    try {
      // Convert URLSearchParams to plain object for the API call
      const params = Object.fromEntries(searchParams.entries());
      console.log("Loading products with params:", params);
      const data = await fetchFromApi(params);
      console.log("API response:", data);

      setPage(Number(searchParams.get('page')) || 1)
      const uiProducts: Product[] = data.results.map(mapApiProductToUI);
      console.log("Mapped products:", uiProducts);

      setTotalPage(Math.ceil(data.count / LIMIT))
      setAllProducts(uiProducts);
      setProducts(uiProducts);
      setNext(data.next);
      setPrevious(data.previous);
    } catch (err) {
      console.error("Error loading products:", err);
      toast.error("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [searchParams]);

  // Apply client-side filtering when filters change
  const applyClientSideFiltering = (productsToFilter: Product[]) => {
    return productsToFilter.filter((product: Product) => {
      // Category filtering
      if (filters.category && filters.category.length > 0) {
        const productCategory = product.category?.name?.toLowerCase();
        const hasMatchingCategory = filters.category.some(cat => 
          productCategory?.includes(cat.toLowerCase())
        );
        if (!hasMatchingCategory) return false;
      }

      // Fabric type filtering
      if (filters.fabric_type && filters.fabric_type.length > 0) {
        const productFabricType = product.fabric_type?.toLowerCase() || '';
        const variantFabric = product.variants?.find(v => v.fabric)?.fabric?.toLowerCase() || '';
        const productDescription = product.description?.toLowerCase() || '';
        const productCode = product.variants?.find(v => v.product_code)?.product_code?.toLowerCase() || '';
        
        const hasMatchingFabric = filters.fabric_type.some(fabric => {
          const fabricLower = fabric.toLowerCase();
          const matches = productFabricType.includes(fabricLower) || 
                 variantFabric.includes(fabricLower) ||
                 productDescription.includes(fabricLower) ||
                 productCode.includes(fabricLower);
          
          if (matches) {
            console.log(`Fabric match found for product ${product.name}: fabric=${fabricLower}, productFabricType=${productFabricType}, variantFabric=${variantFabric}, description=${productDescription}, code=${productCode}`);
          }
          
          return matches;
        });
        
        if (!hasMatchingFabric) {
          console.log(`Fabric filter failed for product ${product.name}: filters=${filters.fabric_type}, productFabricType=${productFabricType}, variantFabric=${variantFabric}, description=${productDescription}, code=${productCode}`);
          return false;
        }
      }

      // Availability filtering
      if (filters.availability && filters.availability.length > 0) {
        const hasStock = product.variants?.some(variant => 
          variant.sizes?.some(size => size.current_stock > 0)
        ) || false;
        
        const isInStock = hasStock && product.variants?.some(variant => 
          variant.sizes?.some(size => size.current_stock >= 10)
        ) || false;
        
        const isLowStock = hasStock && !isInStock;
        
        const hasMatchingAvailability = filters.availability.some(av => {
          if (av === 'in_stock') return isInStock;
          if (av === 'low_stock') return isLowStock;
          return false;
        });
        
        if (!hasMatchingAvailability) return false;
      }

      // Price filtering
      if (filters.min_price !== undefined || filters.max_price !== undefined) {
        const allPrices = [product.price, ...product.variants.map(v => v.wholesale_price || 0)]
          .filter(p => !isNaN(Number(p)));
        const productPrice = Math.min(...allPrices);

        const min = Number(filters.min_price ?? 0);
        const max = Number(filters.max_price ?? Infinity);

        console.log(`Filtering product ${product.name}: price=${productPrice}, min=${min}, max=${max}, inRange=${productPrice >= min && productPrice <= max}`);
        
        if (productPrice < min || productPrice > max) return false;
      }

      return true;
    });
  };

  useEffect(() => {
    if (allProducts.length > 0) {
      const filteredProducts = applyClientSideFiltering(allProducts);
      console.log("Client-side filtered products:", filteredProducts);
      console.log("Active filters:", filters);
      setProducts(filteredProducts);
    }
  }, [filters.category, filters.fabric_type, filters.availability, filters.min_price, filters.max_price, allProducts]);


  const applyFilter = () => {
    const params = new URLSearchParams();

    if (filters.category?.length > 0) params.append("category", filters.category.join(','))
    if (filters.fabric_type?.length > 0) params.append("fabric_type", filters.fabric_type.join(','))
    if (filters.availability?.length > 0) params.append("availability", filters.availability.join(','))
    if (filters.min_price !== undefined) params.set("min_price", filters.min_price.toString());
    if (filters.max_price !== undefined) params.set("max_price", filters.max_price.toString());
    
    console.log("Applying filters:", filters);
    console.log("Price filters - min_price:", filters.min_price, "max_price:", filters.max_price);
    console.log("Generated params:", params.toString());
    
    setSearchParams(params);
    setPage(1)
  };

  const updatePage = (page: number) => {
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);
      params.set("page", page.toString());
      setPage(page)
      return params;
    });
  };

  return { products, loading, next, previous, filters, applyFilter, setFilters, updatePage, page, totalPage, refetch: load };
};
