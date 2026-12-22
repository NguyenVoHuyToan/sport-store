import axios from "axios";
import Link from "next/link";
import Image from "next/image";
import Banner from "@/widgets/banner/Banner";
import FeaturedProducts from "@/widgets/product-grid/FeaturedProducts";
import HighlightProducts from "@/widgets/product-grid/HighlightProducts";
import { API_BASE_URL } from "@/shared/api/config";

// Configure ISR (Incremental Static Regeneration)
export const revalidate = 60; // 1 minute for demonstration

async function getData() {
  try {
    const [featuredRes, highlightRes, bannerRes] = await Promise.all([
      axios.get(`${API_BASE_URL}/products/featured`),
      axios.get(`${API_BASE_URL}/products/highlight`),
      axios.get(`${API_BASE_URL}/banners`),
    ]);

    return {
      featuredProducts: featuredRes.data,
      highlightProducts: highlightRes.data,
      banners: bannerRes.data,
      apiError: false,
    };
  } catch (error) {
    console.error("Failed to fetch page data:", error);
    return {
      featuredProducts: [],
      highlightProducts: [],
      banners: [],
      apiError: true,
    };
  }
}

export default async function HomePage() {
  const { featuredProducts, highlightProducts, banners, apiError } = await getData();
  const heroBanners = banners.length > 0
    ? banners
    : [{
        _id: "store-hero",
        title: "Bứt phá giới hạn của chính bạn.",
        description: "Trang bị tốt hơn cho mỗi buổi tập, mỗi cuộc chơi và mọi mục tiêu phía trước.",
        image: "https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=2200&q=85",
        link: "/products",
      }];

  return (
    <main className="bg-white overflow-hidden">
      <Banner banners={heroBanners} />

      {apiError && (
        <p role="status" className="bg-amber-50 px-4 py-3 text-center text-sm font-medium text-amber-900">
          Danh mục sản phẩm đang tạm thời không khả dụng. Vui lòng thử lại sau.
        </p>
      )}

      <section className="border-b border-neutral-100 bg-white">
        <div className="section-container grid grid-cols-2 gap-4 py-6 text-center sm:grid-cols-4 sm:py-8">
          {[
            ["01", "Chính hãng tuyển chọn"],
            ["02", "Giao hàng toàn quốc"],
            ["03", "Hỗ trợ sau mua"],
            ["04", "Tư vấn đúng nhu cầu"],
          ].map(([number, label]) => (
            <div key={number} className="flex items-center justify-center gap-3">
              <span className="text-xs font-bold text-neutral-300">{number}</span>
              <span className="text-xs font-semibold text-neutral-700 sm:text-sm">{label}</span>
            </div>
          ))}
        </div>
      </section>
      
      {featuredProducts.length > 0 && <section className="relative overflow-hidden py-16 md:py-24">
        {/* Background Accent */}
        <div className="absolute top-0 right-0 w-[30%] h-[30%] bg-primary/5 rounded-full blur-[100px] -z-10"></div>
        
        <div className="section-container">
           <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 px-4">
              <div className="space-y-2">
                 <p className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-500">Được cộng đồng lựa chọn</p>
                 <h2 className="mb-0 text-3xl font-bold tracking-tight md:text-5xl">Thiết kế được yêu thích</h2>
                 <p className="font-medium text-neutral-500">Những món đồ nổi bật, sẵn sàng đồng hành cùng buổi tập tiếp theo.</p>
              </div>
              <Link href="/products" className="text-sm font-bold text-neutral-900 underline decoration-primary decoration-2 underline-offset-4">Xem tất cả sản phẩm</Link>
           </div>
           <FeaturedProducts products={featuredProducts} />
        </div>
      </section>}

      {highlightProducts.length > 0 && <section className="relative mx-3 overflow-hidden rounded-[2rem] border border-neutral-100 bg-neutral-50 py-16 sm:mx-6 sm:rounded-[3rem] md:py-24">
        {/* Glow Effects */}
        <div className="absolute top-[-10%] left-1/4 w-[40%] h-[40%] bg-secondary/5 rounded-full blur-[120px]"></div>

        <div className="section-container relative z-10">
           <div className="text-center mb-16">
              <span className="mb-4 block text-xs font-bold uppercase tracking-[0.25em] text-neutral-500">Lựa chọn nổi bật</span>
              <h2 className="mb-4 text-4xl font-bold tracking-tight md:text-6xl">Nâng cấp trang bị.</h2>
              <p className="mx-auto max-w-2xl font-medium text-neutral-500">Sản phẩm được chọn lọc cho những người luôn muốn tiến thêm một bước.</p>
           </div>
           
           <div className="bg-white p-4 md:p-12 rounded-[4rem] shadow-2xl shadow-neutral-200/50">
             <HighlightProducts products={highlightProducts} />
           </div>
        </div>
      </section>}
      
      <section className="py-16 md:py-24">
        <div className="section-container">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-neutral-500">Tìm cảm hứng</p>
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Chọn môn chơi. Bắt đầu hành trình.</h2>
            </div>
            <Link href="/products" className="text-sm font-bold text-neutral-900 underline decoration-primary decoration-2 underline-offset-4">Khám phá bộ sưu tập</Link>
          </div>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {[
              {
                title: "Tập luyện mỗi ngày",
                description: "Trang bị đa năng cho sức mạnh và sự bền bỉ.",
                image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80",
              },
              {
                title: "Chạy theo nhịp riêng",
                description: "Tìm đôi giày phù hợp với từng kilomet.",
                image: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=1200&q=80",
              },
            ].map((collection) => (
              <Link key={collection.title} href="/products" className="group relative h-72 overflow-hidden rounded-3xl bg-neutral-900 sm:h-96">
                <Image
                  src={collection.image}
                  alt=""
                  fill
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover opacity-75 transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-neutral-950/10 to-transparent p-7 sm:p-10">
                  <div className="flex h-full flex-col justify-end">
                    <h3 className="mb-2 text-2xl font-bold text-white sm:text-3xl">{collection.title}</h3>
                    <p className="text-sm text-white/80">{collection.description}</p>
                    <span className="mt-5 inline-flex w-fit items-center rounded-full bg-primary px-4 py-2 text-xs font-bold text-neutral-900">Mua sắm ngay</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
