import React from "react";
import { Skeleton } from "../../../../components/ui/skeleton";

const CategoryListSkeleton: React.FC = () => {
  return (
    <div className="space-y-3">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="flex items-center justify-between border-b py-3">
          <div className="flex items-center gap-4">
            <Skeleton className="h-12 w-12 rounded" />
            <Skeleton className="h-5 w-32" />
          </div>
          <div className="flex gap-2">
            <Skeleton className="h-8 w-12 rounded" />
            <Skeleton className="h-8 w-12 rounded" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default CategoryListSkeleton;
