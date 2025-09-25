import React from "react";
import { Skeleton } from "../../../components/ui/skeleton";

const ProductCardSkeleton: React.FC = () => {
  return (
    <div className="bg-white p-4 rounded-2xl shadow-md animate-pulse flex flex-col gap-2">
      <Skeleton className="aspect-square w-full rounded-xl bg-gray-200" />

      <Skeleton className="h-4 w-3/4 rounded-md bg-gray-200 mt-2" />

      <Skeleton className="h-3 w-1/2 rounded-md bg-gray-200" />

      <Skeleton className="h-6 w-1/4 rounded-md bg-gray-200 mt-1" />

      <Skeleton className="h-4 w-1/2 rounded-md bg-gray-200 mt-1" />
    </div>
  );
};

export default ProductCardSkeleton;
