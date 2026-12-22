import React from "react";
import ProductsView from "./ProductsView";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sản Phẩm | Sports Shop",
  description: "Khám phá bộ sưu tập thể thao chuyên nghiệp mới nhất.",
};

export default function ProductsPage() {
  return (
    <div className="bg-neutral-50 min-h-screen">
       <ProductsView />
    </div>
  );
}
