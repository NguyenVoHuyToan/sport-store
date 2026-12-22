"use client";

import React from "react";
import Button from "@/shared/ui/Button";

interface FilterState {
  category: string;
  brand: string;
  priceRange: number[];
}

interface SidebarFilterProps {
  filters: FilterState;
  brands: string[];
  setFilters: (filters: FilterState) => void;
}

const SidebarFilter: React.FC<SidebarFilterProps> = ({ filters, brands, setFilters }) => {
  const categories = ["Giày Thể Thao", "Quần Áo", "Phụ Kiện"];
  
  const priceOptions = [
    { label: "Dưới 500.000đ", range: [0, 500000] },
    { label: "500.000đ - 1 triệu", range: [500000, 1000000] },
    { label: "Trên 1 triệu", range: [1000000, 5000000] },
  ];

  return (
    <div className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-neutral-100/50 border border-neutral-100 flex flex-col gap-10">
      <div>
        <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-400 mb-6 px-2">Danh Mục</h3>
        <div className="flex flex-col gap-2">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setFilters({ ...filters, category: filters.category === item ? "" : item })}
              className={`px-6 py-3.5 rounded-xl text-sm font-bold text-left transition-all ${
                filters.category === item 
                ? "bg-primary text-neutral-900 shadow-lg shadow-primary/20 translate-x-1" 
                : "bg-transparent text-neutral-500 hover:bg-neutral-50"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="w-full h-px bg-neutral-100"></div>

      {brands.length > 0 && (
        <>
          <div>
            <h3 className="mb-6 px-2 text-xs font-bold uppercase tracking-[0.2em] text-neutral-400">Thương hiệu</h3>
            <div className="flex flex-col gap-2">
              {brands.map((brand) => (
                <button
                  key={brand}
                  onClick={() => setFilters({ ...filters, brand: filters.brand === brand ? "" : brand })}
                  className={`rounded-xl px-6 py-3.5 text-left text-sm font-bold transition-all ${
                    filters.brand === brand
                      ? "bg-primary text-neutral-900 shadow-lg shadow-primary/20"
                      : "text-neutral-500 hover:bg-neutral-50"
                  }`}
                >
                  {brand}
                </button>
              ))}
            </div>
          </div>
          <div className="h-px w-full bg-neutral-100"></div>
        </>
      )}

      <div>
        <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-400 mb-6 px-2">Khoảng Giá</h3>
        <div className="flex flex-col gap-2">
          {priceOptions.map(({ label, range }) => (
            <button
              key={label}
              onClick={() => setFilters({ ...filters, priceRange: range })}
              className={`px-6 py-3.5 rounded-xl text-sm font-bold text-left transition-all ${
                filters.priceRange[0] === range[0] && filters.priceRange[1] === range[1]
                ? "bg-neutral-900 text-white shadow-lg shadow-neutral-900/10 translate-x-1" 
                : "bg-transparent text-neutral-500 hover:bg-neutral-50"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <Button 
        variant="ghost" 
        fullWidth 
        size="md"
        onClick={() => setFilters({ category: "", brand: "", priceRange: [0, 5000000] })}
        className="mt-4 text-neutral-400 hover:text-rose-500"
      >
        Xóa tất cả bộ lọc
      </Button>
    </div>
  );
};

export default SidebarFilter;
