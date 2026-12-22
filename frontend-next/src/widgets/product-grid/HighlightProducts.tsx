"use client";

import React from "react";
import ProductCard from "@/entities/product/ui/ProductCard";
import { Product } from "@/shared/types/product";

interface HighlightProductsProps {
  products: Product[];
}

const HighlightProducts: React.FC<HighlightProductsProps> = ({ products }) => {
  if (!products || products.length === 0) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 md:gap-12 px-4">
      {products.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
};

export default HighlightProducts;
