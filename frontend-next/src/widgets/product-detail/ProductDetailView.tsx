"use client";

import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Star, ShoppingCart, CreditCard, MessageSquare, ShieldCheck, Truck, RotateCcw, AlertCircle } from "lucide-react";
import { toast } from "react-toastify";
import { motion } from "framer-motion";

import { addToCart } from "@/store/cartSlice";
import { RootState, AppDispatch } from "@/store";
import { useGetProductByIdQuery, useGetProductsQuery, useAddReviewMutation } from "@/store/api/productApiSlice";
import Button from "@/shared/ui/Button";
import Badge from "@/shared/ui/Badge";
import ProductCard from "@/entities/product/ui/ProductCard";
import ProductCardSkeleton from "@/entities/product/ui/ProductCardSkeleton";
import ErrorBoundary from "@/shared/error-handling/ErrorBoundary";
import { resolveAssetUrl } from "@/shared/api/config";

interface ProductDetailViewProps {
  productId: string;
}

const ProductDetailView: React.FC<ProductDetailViewProps> = ({ productId }) => {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector((state: RootState) => state.auth.user);

  const { data: product, isLoading, isError, refetch } = useGetProductByIdQuery(productId);
  const { data: allProducts = [], isLoading: isSimilarLoading } = useGetProductsQuery(product?.category || "All", {
    skip: !product, // Skip fetching until product category is known
  });
  
  const [addReviewApi, { isLoading: submitting }] = useAddReviewMutation();

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [selectedImage, setSelectedImage] = useState<{ productId: string; src: string } | null>(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);

  if (isLoading) {
    return (
      <div className="bg-neutral-50 min-h-screen py-32 flex flex-col items-center justify-center">
         <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
         <p className="mt-6 text-sm font-bold uppercase tracking-widest text-neutral-400">Đang tải sản phẩm...</p>
      </div>
    );
  }

  if (isError || !product) {
    return (
      <div className="bg-neutral-50 min-h-[80vh] flex flex-col items-center justify-center p-8">
        <div className="p-8 bg-danger/10 text-danger rounded-full mb-8">
           <AlertCircle size={64} />
        </div>
        <h2 className="text-4xl font-bold tracking-tight mb-4 text-neutral-900">Không thể tải chi tiết sản phẩm</h2>
        <p className="text-neutral-500 max-w-md mx-auto text-center mb-8">Sản phẩm có thể đã bị xóa, không tồn tại hoặc hệ thống đang bảo trì. Vui lòng thử lại sau.</p>
        <div className="flex gap-4">
           <button onClick={() => refetch()} className="px-8 py-4 bg-white text-neutral-900 border border-neutral-200 rounded-2xl font-bold shadow-sm hover:bg-neutral-50 transition-colors">Thử lại</button>
           <button onClick={() => router.push("/products")} className="px-8 py-4 bg-neutral-900 text-white rounded-2xl font-bold shadow-xl hover:bg-primary transition-colors">Quay lại cửa hàng</button>
        </div>
      </div>
    );
  }

  const similarProducts = allProducts.filter(p => p._id !== productId).slice(0, 4);
  const selectedImageSrc = selectedImage?.productId === product._id
    ? selectedImage.src
    : product.image || product.images?.[0] || "";

  const getProductImage = (img: string) => {
    if (!img || img.includes("example.com") || img.includes("image1.jpg")) {
        if (product.category.toLowerCase().includes("phụ kiện")) return "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80";
        if (product.category.toLowerCase().includes("quần áo")) return "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80";
        return "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80";
    }
    return resolveAssetUrl(img);
  };

  const handleAddToCart = () => {
    if ((product.sizes?.length && !selectedSize) || (product.colors?.length && !selectedColor)) {
      toast.warning("Vui lòng chọn size và màu sắc trước khi thêm vào giỏ hàng.");
      return false;
    }
    if (quantity > product.countInStock) {
      toast.warning("Số lượng đã vượt quá tồn kho hiện tại.");
      return false;
    }
    dispatch(addToCart({ product, quantity, selectedSize, selectedColor }));
    toast.success("Đã thêm sản phẩm vào giỏ hàng.");
    return true;
  };

  const handleCheckout = () => {
    if (!handleAddToCart()) return;
    router.push(user ? "/checkout" : "/login?redirect=/checkout");
  };

  const handleReviewSubmit = async () => {
    if (!user) {
      toast.error("❌ Bạn cần đăng nhập để đánh giá!");
      return;
    }
    if (!comment.trim()) {
      toast.warning("📝 Vui lòng nhập nội dung đánh giá!");
      return;
    }

    try {
      await addReviewApi({ id: product._id, review: { rating, comment } }).unwrap();
      setComment("");
      toast.success("✅ Cảm ơn bạn đã đánh giá!");
    } catch (err: unknown) {
      const errorMessage = typeof err === "object" && err !== null && "data" in err &&
        typeof err.data === "object" && err.data !== null && "message" in err.data &&
        typeof err.data.message === "string"
        ? err.data.message
        : typeof err === "object" && err !== null && "error" in err && typeof err.error === "string"
          ? err.error
          : "Lỗi khi gửi đánh giá";
      toast.error(errorMessage);
    }
  };

  return (
    <ErrorBoundary>
      <div className="bg-neutral-50 overflow-hidden">
        {/* Dynamic Background Elements */}
        <div className="fixed inset-0 -z-10 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/5 rounded-full blur-[120px]"></div>
        </div>

        {/* Breadcrumb */}
        <div className="py-6 pt-10">
          <div className="section-container">
            <nav className="flex items-center gap-3 text-sm font-medium text-neutral-400">
               <Link href="/" className="hover:text-primary transition-colors">Trang chủ</Link>
               <span className="text-neutral-300">/</span>
               <Link href="/products" className="hover:text-primary transition-colors">Sản phẩm</Link>
               <span className="text-neutral-300">/</span>
               <span className="text-neutral-900 font-semibold truncate">{product.name}</span>
            </nav>
          </div>
        </div>

        <div className="section-container pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            
            {/* Gallery Area */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex flex-col gap-6"
            >
              <div className="relative aspect-square rounded-[3rem] bg-white shadow-2xl shadow-neutral-200 overflow-hidden group touch-none border border-neutral-100">
                <Image
                  src={getProductImage(selectedImageSrc)}
                  alt={product.name}
                  fill
                  unoptimized
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-contain p-12 transition-transform duration-700 group-hover:scale-110"
                />
                {product.countInStock === 0 && (
                  <div className="absolute inset-0 bg-neutral-900/60 backdrop-blur-md flex items-center justify-center">
                     <Badge variant="danger" className="text-2xl py-4 px-10 shadow-2xl border-2 border-white/20">HẾT HÀNG</Badge>
                  </div>
                )}
              </div>
              
              <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide px-2">
                {(product.images || [product.image]).map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage({ productId: product._id, src: img || "" })}
                    className={`relative shrink-0 w-24 h-24 rounded-2xl bg-white transition-all overflow-hidden border-2 ${
                      selectedImageSrc === img ? "border-primary ring-4 ring-primary/10 scale-105 shadow-lg" : "border-transparent hover:border-neutral-200"
                    }`}
                  >
                    <Image
                      src={getProductImage(img || "")}
                      alt={`Thumbnail ${index + 1}`}
                      fill
                      unoptimized
                      sizes="96px"
                      className="object-contain p-2"
                    />
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Content Area */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex flex-col gap-8"
            >
              <div>
                <div className="flex items-center gap-2 mb-6">
                   <Badge variant="primary" className="px-3 py-1 text-xs font-bold uppercase tracking-wider">{product.category}</Badge>
                   {(product.isFeatured || product.featured) && (
                      <div className="flex items-center gap-1 bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                         <Star size={12} fill="currentColor" /> Editor&apos;s Choice
                      </div>
                   )}
                </div>
                
                <h1 className="text-4xl md:text-6xl font-bold mb-4 text-neutral-900 leading-[1.1] tracking-tight">
                  {product.name}
                </h1>

                <div className="flex items-center gap-6">
                   <div className="flex items-center gap-1">
                     {[...Array(5)].map((_, i) => (
                       <Star key={i} size={20} fill={i < Math.floor(product.rating) ? "#f59e0b" : "none"} color={i < Math.floor(product.rating) ? "#f59e0b" : "#d1d5db"} />
                     ))}
                     <span className="ml-2 font-bold text-lg text-neutral-900">{product.rating}</span>
                   </div>
                   <div className="w-px h-6 bg-neutral-200"></div>
                   <span className="text-neutral-500 font-medium">{product.numReviews} Đánh giá</span>
                </div>
              </div>

              <div className="bg-white p-8 rounded-3xl shadow-xl shadow-neutral-100/50 border border-neutral-100">
                 <div className="flex flex-col gap-1 mb-6 text-neutral-500 uppercase text-[10px] font-bold tracking-[0.2em]">
                     Giá bán ưu đãi
                 </div>
                 <div className="flex items-baseline gap-3">
                   <span className="text-5xl font-black text-primary">
                      {(product.discountPrice && product.discountPrice > 0
                        ? product.discountPrice
                        : product.price).toLocaleString("vi-VN")}
                   </span>
                   <span className="text-xl font-bold text-neutral-400 italic">VND</span>
                 </div>
                 
                 {product.countInStock > 0 ? (
                    <div className="mt-6 flex items-center gap-2 text-green-600 font-semibold text-sm">
                       <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                       Sẵn sàng giao hàng ngay (Còn lại {product.countInStock})
                    </div>
                 ) : (
                    <div className="mt-6 text-neutral-400 font-semibold text-sm italic">
                       Hàng sắp về - Nhận thông báo khi có hàng
                    </div>
                 )}
              </div>

              <p className="text-neutral-500 leading-relaxed text-lg font-medium">
                {product.description}
              </p>

              {/* Config Area */}
              <div className="flex flex-col gap-8">
                {/* Size */}
                {product.sizes && product.sizes.length > 0 && (
                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-xs font-black uppercase tracking-widest text-neutral-500">
                      <span>Kích thước</span>
                      <span className="text-primary font-bold">{selectedSize || "Vui lòng chọn"}</span>
                    </div>
                    <div className="flex gap-3 flex-wrap">
                      {product.sizes.map(size => (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`min-w-[64px] h-12 rounded-xl font-bold transition-all border-2 ${
                            selectedSize === size 
                            ? "bg-primary border-primary text-white shadow-lg shadow-primary/20 scale-105" 
                            : "bg-white border-neutral-100 text-neutral-600 hover:border-primary/40"
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Color */}
                {product.colors && product.colors.length > 0 && (
                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-xs font-black uppercase tracking-widest text-neutral-500">
                      <span>Màu sắc</span>
                      <span className="text-secondary font-bold">{selectedColor || "Vui lòng chọn"}</span>
                    </div>
                    <div className="flex gap-4 flex-wrap">
                      {product.colors.map(color => (
                        <button
                          key={color}
                          onClick={() => setSelectedColor(color)}
                          className={`px-6 py-2 rounded-full font-bold transition-all border-2 uppercase text-xs tracking-widest ${
                            selectedColor === color 
                            ? "bg-secondary border-secondary text-white shadow-lg shadow-secondary/20 -translate-y-1" 
                            : "bg-white border-neutral-100 text-neutral-500 hover:border-secondary/40"
                          }`}
                        >
                          {color}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Counter */}
                <div className="flex items-center gap-6 pt-2">
                  <span className="text-xs font-black uppercase tracking-widest text-neutral-500">Số lượng</span>
                  <div className="flex items-center bg-white border border-neutral-100 shadow-sm rounded-2xl p-1 select-none">
                    <button 
                      onClick={() => setQuantity(q => Math.max(1, q - 1))}
                      className="w-10 h-10 flex items-center justify-center hover:bg-neutral-50 rounded-xl transition-all font-bold text-xl"
                    >-</button>
                    <span className="w-12 text-center font-bold text-lg">{quantity}</span>
                    <button 
                      onClick={() => setQuantity(q => Math.min(product.countInStock, q + 1))}
                      disabled={quantity >= product.countInStock}
                      className="w-10 h-10 flex items-center justify-center hover:bg-neutral-50 rounded-xl transition-all font-bold text-xl"
                    >+</button>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6">
                <Button 
                  size="lg" 
                  variant="outline" 
                  onClick={handleAddToCart}
                  disabled={product.countInStock === 0}
                  className="py-8 rounded-3xl text-sm font-black uppercase tracking-[0.2em] group border-2"
                >
                  <ShoppingCart className="mr-3 group-hover:rotate-12 transition-transform" size={20} />
                  Thêm vào giỏ
                </Button>
                <Button 
                  size="lg" 
                  onClick={handleCheckout}
                  disabled={product.countInStock === 0}
                  className="py-8 rounded-3xl text-sm font-black uppercase tracking-[0.2em] shadow-2xl shadow-primary/30"
                >
                  <CreditCard className="mr-3" size={20} />
                  Mua ngay
                </Button>
              </div>

              {/* Guarantees */}
              <div className="grid grid-cols-3 gap-4 pt-6 text-center border-t border-neutral-200">
                 <div className="flex flex-col items-center gap-2">
                    <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center"><ShieldCheck size={20}/></div>
                    <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Bảo hành 12th</span>
                 </div>
                 <div className="flex flex-col items-center gap-2">
                    <div className="w-10 h-10 bg-green-50 text-green-600 rounded-full flex items-center justify-center"><Truck size={20}/></div>
                    <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Free Ship </span>
                 </div>
                 <div className="flex flex-col items-center gap-2">
                    <div className="w-10 h-10 bg-rose-50 text-rose-600 rounded-full flex items-center justify-center"><RotateCcw size={20}/></div>
                    <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">30 Ngày đổi trả</span>
                 </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Reviews Section */}
        <section className="bg-white py-32 rounded-t-[5rem] shadow-2xl relative z-10 border-t border-neutral-100">
          <div className="section-container max-w-4xl">
            <div className="flex flex-col items-center text-center gap-6 mb-20">
               <div className="p-5 bg-primary/10 text-primary rounded-3xl"><MessageSquare size={32} /></div>
               <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Cộng đồng bàn luận</h2>
               <div className="w-16 h-1 rounded-full bg-primary/20"></div>
            </div>

            <div className="flex flex-col gap-8">
              {!product.reviews || product.reviews.length === 0 ? (
                <div className="bg-neutral-50 p-16 rounded-[3rem] text-center border-2 border-dashed border-neutral-200">
                  <p className="text-neutral-400 font-medium text-lg leading-relaxed">Hãy là người đầu tiên bóc tem và đánh giá sản phẩm này!</p>
                </div>
              ) : (
                product.reviews.map((review, index) => (
                  <div key={index} className="p-8 rounded-[2.5rem] bg-neutral-50/50 hover:bg-neutral-50 transition-colors">
                     <div className="flex justify-between items-start mb-6">
                        <div className="flex items-center gap-4">
                           <div className="w-12 h-12 rounded-2xl bg-primary text-white flex items-center justify-center font-bold text-lg shadow-lg">
                              {review.name.charAt(0).toUpperCase()}
                           </div>
                           <div>
                              <p className="font-bold text-neutral-900">{review.name}</p>
                              <span className="text-[10px] font-bold text-green-600 uppercase tracking-widest">Đã mua hàng</span>
                           </div>
                        </div>
                        <div className="flex gap-1 text-amber-500">
                           {[...Array(5)].map((_, i) => (
                             <Star key={i} size={14} fill={i < review.rating ? "currentColor" : "none"} />
                           ))}
                        </div>
                     </div>
                     <p className="text-neutral-600 leading-relaxed font-medium">&quot;{review.comment}&quot;</p>
                  </div>
                ))
              )}

              {/* Review Form */}
              {user ? (
                <div className="mt-12 bg-neutral-900 p-10 md:p-14 rounded-[4rem] text-white shadow-2xl shadow-primary/20 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[80px]"></div>
                  <h3 className="text-2xl font-bold mb-10 text-center relative z-10">Viết đánh giá của bạn</h3>
                  <div className="flex flex-col gap-10 relative z-10">
                    <div className="flex flex-col items-center gap-6">
                      <span className="text-xs font-bold uppercase tracking-widest text-neutral-500">Chất lượng thế nào?</span>
                      <div className="flex gap-4">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            onClick={() => setRating(star)}
                            className={`w-14 h-14 rounded-2xl font-bold text-lg transition-all ${
                              rating >= star ? "bg-primary text-white scale-110 shadow-lg" : "bg-neutral-800 text-neutral-500 hover:bg-neutral-700"
                            }`}
                          >
                            {star}
                          </button>
                        ))}
                      </div>
                    </div>
                    
                    <textarea
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="Chia sẻ trải nghiệm của bạn về sản phẩm..."
                      className="w-full p-6 md:p-8 bg-neutral-800 border-2 border-neutral-700 rounded-3xl text-white focus:border-primary outline-none transition-all h-32 font-medium"
                    ></textarea>
                    
                    <Button size="lg" fullWidth onClick={handleReviewSubmit} isLoading={submitting} className="py-7 rounded-[2rem]">
                      Gửi đánh giá ngay
                    </Button>
                  </div>
                </div>
              ) : (
                <Link href="/login" className="mt-12 block group">
                  <div className="p-10 rounded-[3rem] bg-neutral-900 text-white text-center transition-all hover:shadow-2xl hover:shadow-primary/20">
                    <p className="font-bold text-lg mb-4 uppercase tracking-widest">Đăng nhập để đánh giá</p>
                    <div className="text-primary group-hover:underline font-semibold">Bắt đầu ngay →</div>
                  </div>
                </Link>
              )}
            </div>
          </div>
        </section>

        {/* Recommended Section */}
        {similarProducts.length > 0 || isSimilarLoading ? (
          <section className="section-container py-32">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 px-4">
               <div>
                  <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Gợi ý riêng cho bạn</h2>
                  <p className="text-neutral-500 font-medium">Khám phá những thiết kế có cùng tinh thần vận động tương tự.</p>
               </div>
               <Link href="/products" className="text-sm font-bold uppercase tracking-widest text-primary flex items-center gap-2 hover:translate-x-1 transition-transform">
                  Xem toàn bộ <span className="text-lg">→</span>
               </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {isSimilarLoading 
                ? [...Array(4)].map((_, i) => <ProductCardSkeleton key={i} />)
                : similarProducts.map((item) => (
                <ProductCard key={item._id} product={item} />
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </ErrorBoundary>
  );
};

export default ProductDetailView;
