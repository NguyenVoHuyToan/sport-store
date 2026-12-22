"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation, FreeMode } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/free-mode";

import ProductCard from "@/entities/product/ui/ProductCard";
import { Product } from "@/shared/types/product";

interface FeaturedProductsProps {
  products: Product[];
}

const FeaturedProducts: React.FC<FeaturedProductsProps> = ({ products }) => {
  if (!products || products.length === 0) return null;

  return (
    <div className="w-full relative px-10 group/featured">
      <Swiper
        modules={[Autoplay, Pagination, Navigation, FreeMode]}
        spaceBetween={30}
        slidesPerView={1}
        freeMode={true}
        loop={true}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        pagination={{ clickable: true, dynamicBullets: true }}
        breakpoints={{
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
          1280: { slidesPerView: 4 },
        }}
        navigation={{
           prevEl: '.featured-prev',
           nextEl: '.featured-next',
        }}
        className="pb-16"
      >
        {products.map((product) => (
          <SwiperSlide key={product._id} className="h-auto">
            <ProductCard product={product} className="h-full" />
          </SwiperSlide>
        ))}
      </Swiper>
      
      {/* Custom Navigation buttons */}
      <button className="featured-prev absolute left-0 top-1/2 -translate-y-1/2 p-4 bg-white/80 hover:bg-white text-neutral-900 rounded-full shadow-2xl z-20 opacity-0 group-hover/featured:opacity-100 transition-opacity hover:scale-110">
         <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
      </button>
      <button className="featured-next absolute right-0 top-1/2 -translate-y-1/2 p-4 bg-white/80 hover:bg-white text-neutral-900 rounded-full shadow-2xl z-20 opacity-0 group-hover/featured:opacity-100 transition-opacity hover:scale-110">
         <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
      </button>
    </div>
  );
};

export default FeaturedProducts;
