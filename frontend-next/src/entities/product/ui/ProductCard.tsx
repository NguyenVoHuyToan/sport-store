import React from "react";
import Link from "next/link";
import Card from "@/shared/ui/Card";
import Badge from "@/shared/ui/Badge";
import { Product } from "@/shared/types/product";
import { Star } from "lucide-react";
import { resolveAssetUrl } from "@/shared/api/config";

interface ProductCardProps {
  product: Product;
  className?: string;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, className = "" }) => {
  const getProductImage = (img?: string) => {
    if (!img || img.includes("example.com") || img.includes("image1.jpg")) {
        const category = product.category.toLowerCase();
        if (category.includes("phụ kiện")) return "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80";
        if (category.includes("quần áo")) return "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80";
        return "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80";
    }
    return resolveAssetUrl(img);
  };

  const image = getProductImage(product.image || (product.images && product.images[0]));
  const displayPrice = product.discountPrice && product.discountPrice > 0
    ? product.discountPrice
    : product.price;

  return (
    <Link href={`/product/${product._id}`} className="h-full block">
      <Card
        image={image}
        title={product.name}
        subtitle={product.category}
        className={className}
        footer={
          <div className="flex flex-col gap-3 w-full">
            <div className="flex justify-between items-center w-full">
              <span className="font-black text-xl text-neutral-900">
                {displayPrice.toLocaleString("vi-VN")} <span className="text-sm font-bold text-neutral-400">VND</span>
                {product.discountPrice && product.discountPrice > 0 && (
                  <span className="ml-2 text-xs font-semibold text-neutral-400 line-through">{product.price.toLocaleString("vi-VN")}</span>
                )}
              </span>
              {product.countInStock === 0 && (
                <Badge variant="danger" className="text-[10px] uppercase font-bold tracking-widest">Hết hàng</Badge>
              )}
            </div>
            <span className="w-full rounded-xl bg-neutral-900 py-3 text-center text-xs font-bold uppercase tracking-widest text-white transition-colors group-hover:bg-primary">
              Chi tiết
            </span>
          </div>
        }
      >
        <div className="flex items-center gap-2">
          <div className="flex gap-0.5 text-amber-500">
             {[...Array(5)].map((_, i) => (
                <Star key={i} size={12} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} />
             ))}
          </div>
          <span className="text-xs font-bold text-neutral-400">({product.numReviews})</span>
        </div>
      </Card>
    </Link>
  );
};

export default ProductCard;
