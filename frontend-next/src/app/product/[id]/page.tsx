import type { Metadata } from "next";
import ProductDetailView from "@/widgets/product-detail/ProductDetailView";

import axios from "axios";
import { API_BASE_URL, resolveAssetUrl } from "@/shared/api/config";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  
  try {
    const { data } = await axios.get(`${API_BASE_URL}/products/${id}`);
    
    return {
      title: `${data.name} | Sports Shop`,
      description: data.description || "Khám phá ngay sản phẩm cao cấp tại Sports Shop.",
      openGraph: {
        title: data.name,
        description: data.description,
        images: [{ url: resolveAssetUrl(data.image) || "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80" }],
      },
      twitter: {
        card: "summary_large_image",
        title: data.name,
      }
    };
  } catch {
    return {
      title: "Sản phẩm không tìm thấy | Sports Shop",
      description: "Có lỗi xảy ra khi tải dữ liệu sản phẩm.",
    };
  }
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  return (
    <div className="bg-neutral-50 min-h-screen">
       <ProductDetailView productId={id} />
    </div>
  );
}
