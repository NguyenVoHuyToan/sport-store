"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation, EffectFade } from "swiper/modules";
import { ArrowRight } from "lucide-react";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

import Button from "@/shared/ui/Button";
import { resolveAssetUrl } from "@/shared/api/config";

interface BannerData {
  _id: string;
  image: string;
  title: string;
  description: string;
  link: string;
}

interface BannerProps {
  banners: BannerData[];
}

const Banner: React.FC<BannerProps> = ({ banners }) => {
  if (!banners || banners.length === 0) return null;

  const getFallbackImage = (img: string, index: number) => {
    if (!img || img.includes("example.com") || img.includes("image1.jpg")) {
      const fallbacks = [
        "https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=2200&q=85",
        "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=2200&q=85",
        "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=2200&q=85",
      ];
      return fallbacks[index % 3];
    }
    return resolveAssetUrl(img);
  };

  return (
    <section className="relative h-[560px] w-full overflow-hidden bg-neutral-950 md:h-[680px]">
      <Swiper
        modules={[Autoplay, Pagination, Navigation, EffectFade]}
        effect="fade"
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true, dynamicBullets: true }}
        navigation={{
          prevEl: ".banner-prev",
          nextEl: ".banner-next",
        }}
        className="w-full h-full"
      >
        {banners.map((banner, index) => (
          <SwiperSlide key={banner._id} className="relative group overflow-hidden">
            {/* Content Overlay */}
            <div className="absolute inset-0 z-20 flex flex-col justify-center items-center text-white text-center px-6 md:px-20 bg-gradient-to-r from-neutral-900/80 via-neutral-900/40 to-transparent">
              <div className="max-w-4xl flex flex-col items-start text-left gap-8 animate-in fade-in slide-in-from-left-8 duration-1000">
                <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[0.3em] border border-white/20 shadow-xl">
                   <span className="w-2 h-2 rounded-full bg-primary-light animate-pulse"></span>
                    SPORTS SHOP · MOVE BETTER
                </div>
                
                <h2 className="mb-0 text-4xl font-bold leading-[1.08] tracking-tight drop-shadow-2xl sm:text-6xl md:text-7xl">
                  {banner.title}
                </h2>
                
                <p className="text-xl md:text-2xl max-w-2xl font-medium opacity-80 text-neutral-100 leading-relaxed">
                  {banner.description}
                </p>
                
                <Link href={banner.link || "/products"}>
                  <Button size="lg" className="rounded-2xl px-10 py-7 text-sm font-bold uppercase tracking-widest group/btn shadow-2xl shadow-primary/30">
                    Khám phá ngay
                    <ArrowRight className="ml-3 group-hover/btn:translate-x-2 transition-transform" size={20} />
                  </Button>
                </Link>
              </div>
            </div>
            
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
               <div className="absolute inset-0 bg-neutral-900/30 z-10"></div>
               <Image
                src={getFallbackImage(banner.image, index)}
                alt={banner.title}
                fill
                unoptimized
                sizes="100vw"
                className="object-cover transition-transform duration-[20s] ease-out scale-110 group-hover:scale-100"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      
      {/* Custom Navigation */}
      <div className="absolute bottom-12 right-12 z-30 flex gap-4 hidden md:flex">
         <button className="banner-prev w-14 h-14 flex items-center justify-center rounded-full border-2 border-white/20 hover:border-white hover:bg-white/10 transition-all text-white backdrop-blur-md">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
         </button>
         <button className="banner-next w-14 h-14 flex items-center justify-center rounded-full border-2 border-white/20 hover:border-white hover:bg-white/10 transition-all text-white backdrop-blur-md">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
         </button>
      </div>

      {/* Fade Overlays */}
      <div className="absolute top-0 w-full h-40 bg-gradient-to-b from-neutral-900/40 to-transparent z-10 pointer-events-none"></div>
      <div className="absolute bottom-0 w-full h-60 bg-gradient-to-t from-white to-transparent z-10 pointer-events-none"></div>
    </section>
  );
};

export default Banner;
