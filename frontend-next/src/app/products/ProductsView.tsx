"use client";

import React, { useState, useMemo, useCallback } from "react";
import { Filter, X, SlidersHorizontal, AlertCircle } from "lucide-react";
import ProductCard from "@/entities/product/ui/ProductCard";
import ProductCardSkeleton from "@/entities/product/ui/ProductCardSkeleton";
import SidebarFilter from "@/widgets/sidebar/SidebarFilter";
import { useGetProductsQuery } from "@/store/api/productApiSlice";
import ErrorBoundary from "@/shared/error-handling/ErrorBoundary";

const ProductsView: React.FC = () => {
  const [filters, setFilters] = useState({
    category: "",
    brand: "",
    priceRange: [0, 5000000],
  });
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Use RTK Query to fetch products based on category filter
  // RTK Query handles caching, deduplication, and retries natively
  const { data: products = [], isLoading, isFetching, isError, error, refetch } = useGetProductsQuery({
    category: filters.category,
    brand: filters.brand,
  });
  const brands = useMemo(
    () => [...new Set(products.map((product) => product.brand).filter((brand): brand is string => Boolean(brand)))],
    [products]
  );

  // Client-side filtering for price (could also be moved to backend if supported)
  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const price = p.discountPrice && p.discountPrice > 0 ? p.discountPrice : p.price;
      const matchPrice = price >= filters.priceRange[0] && price <= filters.priceRange[1];
      return matchPrice;
    });
  }, [products, filters.priceRange]);

  const clearFilters = useCallback(() => {
    setFilters({ category: "", brand: "", priceRange: [0, 5000000] });
  }, []);

  return (
    <div className="section-container py-12">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
        <div>
           <div className="flex items-center gap-3 mb-4 text-primary font-bold text-xs uppercase tracking-widest">
              <span className="w-8 h-1 bg-primary rounded-full"></span>
              QUẢN LÝ BỘ SƯU TẬP
           </div>
           <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-0">Sản Phẩm <span className="text-primary">Mới</span></h1>
        </div>
        
        <div className="flex items-center gap-4 w-full md:w-auto">
           <button 
             onClick={() => setIsMobileFilterOpen(true)}
             className="flex-1 md:hidden flex items-center justify-center gap-2 bg-neutral-900 text-white px-6 py-4 rounded-2xl font-black uppercase text-xs"
           >
             <SlidersHorizontal size={18} /> Bộ lọc
           </button>
           <div className="hidden lg:flex items-center gap-3 bg-white px-6 py-3 rounded-2xl border border-neutral-200">
              <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Hiển thị {filteredProducts.length} kết quả</span>
           </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar for Desktop */}
        <aside className="hidden lg:block w-72 shrink-0 sticky top-32 h-fit">
          <SidebarFilter filters={filters} brands={brands} setFilters={setFilters} />
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          <ErrorBoundary>
            {isError ? (
              <div className="bg-danger/5 p-12 rounded-[3rem] text-center border-2 border-danger/20 flex flex-col items-center">
                 <div className="p-6 bg-danger/10 text-danger rounded-full mb-6">
                    <AlertCircle size={48} />
                 </div>
                 <h3 className="text-2xl font-bold text-neutral-900 mb-2">Không thể tải sản phẩm</h3>
                 <p className="text-neutral-500 mb-8">{error?.toString() || "Đã xảy ra lỗi khi tải dữ liệu từ máy chủ."}</p>
                 <button onClick={() => refetch()} className="px-8 py-3 bg-neutral-900 text-white rounded-xl font-bold hover:bg-neutral-800 transition-colors">
                    Thử lại ngay
                 </button>
              </div>
            ) : isLoading || isFetching ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8 md:gap-10">
                {[...Array(6)].map((_, i) => (
                  <ProductCardSkeleton key={i} />
                ))}
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="bg-white rounded-[3rem] text-center py-32 border-2 border-neutral-100 flex flex-col items-center justify-center">
                 <div className="p-10 bg-neutral-50 rounded-full inline-block mb-10 text-neutral-200">
                    <Filter size={64} />
                 </div>
                 <h3 className="text-2xl font-bold mb-4 tracking-tight">Không tìm thấy sản phẩm</h3>
                 <p className="text-neutral-500 font-medium mb-12 max-w-sm mx-auto">Vui lòng thử thay đổi tiêu chí tìm kiếm hoặc xóa các bộ lọc hiện tại.</p>
                 <button onClick={clearFilters} className="px-10 py-4 bg-neutral-900 text-white rounded-2xl font-bold uppercase text-xs tracking-widest hover:bg-primary transition-all shadow-xl">
                    Xóa tất cả bộ lọc
                 </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8 md:gap-10">
                {filteredProducts.map((p) => (
                  <ProductCard key={p._id} product={p} />
                ))}
              </div>
            )}
          </ErrorBoundary>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-100 lg:hidden">
           <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsMobileFilterOpen(false)}></div>
           <div className="absolute right-0 top-0 h-full w-[85%] max-w-md bg-white p-8 flex flex-col animate-in slide-in-from-right duration-300">
              <div className="flex justify-between items-center mb-10">
                 <h2 className="text-2xl font-black uppercase">Bộ lọc</h2>
                 <button onClick={() => setIsMobileFilterOpen(false)} className="p-2 bg-neutral-100 rounded-xl"><X size={24} /></button>
              </div>
              <div className="flex-1 overflow-y-auto">
                 <SidebarFilter filters={filters} brands={brands} setFilters={setFilters} />
              </div>
              <div className="pt-8 border-t border-neutral-100 mt-auto">
                 <button 
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="w-full bg-neutral-900 text-white py-5 rounded-2xl font-black uppercase tracking-widest shadow-xl"
                 >
                   Áp dụng
                 </button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default ProductsView;
