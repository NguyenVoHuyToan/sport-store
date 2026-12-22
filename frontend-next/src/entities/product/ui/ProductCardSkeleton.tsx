import React from "react";

const ProductCardSkeleton: React.FC = () => {
  return (
    <div className="flex flex-col bg-white rounded-3xl overflow-hidden border border-neutral-100 shadow-sm animate-pulse">
      {/* Image Skeleton */}
      <div className="w-full aspect-[4/5] bg-neutral-200"></div>

      {/* Content Skeleton */}
      <div className="p-6 flex flex-col flex-grow gap-4">
        {/* Title & Subtitle */}
        <div>
          <div className="h-3 w-1/3 bg-neutral-200 rounded-full mb-3"></div>
          <div className="h-5 w-3/4 bg-neutral-200 rounded-full mb-2"></div>
        </div>

        {/* Rating Skeleton */}
        <div className="flex gap-1 mb-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="w-3 h-3 bg-neutral-200 rounded-full"></div>
          ))}
          <div className="w-8 h-3 bg-neutral-200 rounded-full ml-2"></div>
        </div>

        {/* Footer Skeleton */}
        <div className="mt-auto flex flex-col gap-3">
          <div className="h-6 w-1/2 bg-neutral-200 rounded-full"></div>
          <div className="h-10 w-full bg-neutral-200 rounded-2xl"></div>
        </div>
      </div>
    </div>
  );
};

export default ProductCardSkeleton;
