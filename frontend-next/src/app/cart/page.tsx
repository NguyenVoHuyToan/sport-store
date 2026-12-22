"use client";

import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, CreditCard, ArrowRight } from "lucide-react";
import { toast } from "react-toastify";

import { removeFromCart, updateQuantity, clearCart } from "@/store/cartSlice";
import { RootState, AppDispatch } from "@/store";
import Button from "@/shared/ui/Button";
import { resolveAssetUrl } from "@/shared/api/config";

const Cart: React.FC = () => {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const { items } = useSelector((state: RootState) => state.cart);
  const isHydrated = useSelector((state: RootState) => state.cart.isHydrated);
  const user = useSelector((state: RootState) => state.auth.user);

  const totalPrice = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleUpdateQuantity = (id: string, quantity: number) => {
    if (quantity < 1) return;
    dispatch(updateQuantity({ id, quantity }));
  };

  const handleCheckout = () => {
    if (!user) {
      toast.info("🔐 Vui lòng đăng nhập để thanh toán!");
      router.push("/login?redirect=/checkout");
      return;
    }
    router.push("/checkout");
  };

  if (!isHydrated) {
    return <div className="min-h-[60vh]" aria-busy="true" />;
  }

  if (items.length === 0) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center bg-white px-6">
        <div className="w-40 h-40 bg-neutral-50 rounded-[3rem] shadow-2xl shadow-neutral-100 flex items-center justify-center mb-12 border border-neutral-100 group hover:scale-105 transition-transform duration-500">
           <ShoppingBag size={64} className="text-neutral-200 group-hover:text-primary transition-colors" />
        </div>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Giỏ hàng của bạn đang trống</h2>
        <p className="text-neutral-500 font-medium mb-12 max-w-md text-center leading-relaxed">Hãy khám phá những bộ sưu tập mới nhất của chúng tôi và chọn cho mình những món đồ ưng ý.</p>
        <Link href="/products">
          <Button size="lg" className="px-12 py-6 rounded-2xl font-bold uppercase text-xs tracking-widest shadow-xl shadow-primary/20">
             Khám phá cửa hàng
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen pb-32">
      <header className="py-24 border-b border-neutral-100 bg-neutral-50/50">
        <div className="section-container">
           <div className="flex items-center gap-3 mb-8 text-xs font-bold uppercase tracking-widest text-neutral-400">
              <Link href="/" className="hover:text-primary transition-colors">TRANG CHỦ</Link>
              <span className="text-neutral-200">/</span>
              <span className="text-neutral-900">GIỎ HÀNG CỦA BẠN</span>
           </div>
           <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">
              Giỏ Hàng <span className="text-primary underline underline-offset-8 decoration-4">Của Bạn</span>
           </h1>
           <p className="text-neutral-500 font-medium text-lg">Bạn đang có {items.length} mặt hàng trong giỏ.</p>
        </div>
      </header>

      <div className="section-container py-20">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Main List */}
          <div className="flex-1 space-y-8">
             <div className="hidden md:grid grid-cols-12 gap-4 pb-6 border-b border-neutral-100 text-[10px] font-black uppercase tracking-widest text-neutral-400">
                <div className="col-span-6">Sản phẩm</div>
                <div className="col-span-3 text-center">Số lượng</div>
                <div className="col-span-3 text-right">Tổng tiền</div>
             </div>

             {items.map((item) => (
               <div key={item.cartItemId} className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-neutral-100 items-center group">
                  <div className="col-span-1 md:col-span-6 flex items-center gap-8">
                     <div className="relative h-32 w-32 flex-shrink-0 overflow-hidden rounded-3xl border border-neutral-100 bg-neutral-50 p-4 transition-all group-hover:bg-white group-hover:shadow-2xl group-hover:shadow-neutral-200">
                        <Image
                          src={resolveAssetUrl(item.image)}
                          alt={item.name}
                          fill
                          unoptimized
                          sizes="128px"
                          className="object-contain p-4 transition-transform duration-700 group-hover:scale-110"
                        />
                     </div>
                     <div className="space-y-2">
                        <span className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">{item.category}</span>
                        <h3 className="text-xl font-bold tracking-tight group-hover:text-primary transition-colors">{item.name}</h3>
                        {(item.selectedSize || item.selectedColor) && (
                          <p className="text-xs font-medium text-neutral-500">
                            {[item.selectedSize && `Size ${item.selectedSize}`, item.selectedColor].filter(Boolean).join(" · ")}
                          </p>
                        )}
                        <p className="text-sm font-medium text-neutral-500">{item.price.toLocaleString()} VND</p>
                     </div>
                  </div>
                  
                  <div className="col-span-1 md:col-span-3 flex justify-center">
                     <div className="flex items-center bg-neutral-50 rounded-2xl p-1.5 border border-neutral-100">
                        <button 
                           onClick={() => handleUpdateQuantity(item.cartItemId, item.quantity - 1)}
                           className="w-10 h-10 flex items-center justify-center hover:bg-white hover:shadow-sm rounded-xl transition-all text-neutral-900"
                        ><Minus size={16} /></button>
                        <span className="w-12 text-center font-bold text-lg">{item.quantity}</span>
                        <button 
                           onClick={() => handleUpdateQuantity(item.cartItemId, item.quantity + 1)}
                           disabled={item.quantity >= item.countInStock}
                           aria-label={`Tăng số lượng ${item.name}`}
                           className="w-10 h-10 flex items-center justify-center hover:bg-white hover:shadow-sm rounded-xl transition-all text-neutral-900"
                        ><Plus size={16} /></button>
                     </div>
                  </div>

                  <div className="col-span-1 md:col-span-3 text-right relative">
                     <p className="text-2xl font-bold tracking-tight text-neutral-900">{ (item.price * item.quantity).toLocaleString() } <span className="text-xs font-medium uppercase text-neutral-400 italic">VND</span></p>
                     <button 
                        onClick={() => dispatch(removeFromCart(item.cartItemId))}
                        className="text-[10px] font-black uppercase text-neutral-400 hover:text-rose-500 mt-3 flex items-center gap-2 justify-end ml-auto transition-all"
                     >
                        <Trash2 size={14} /> Gỡ bỏ
                     </button>
                  </div>
               </div>
             ))}
             
             <div className="pt-8 flex justify-between items-center">
                <Link href="/products" className="flex items-center gap-2 text-sm font-bold text-neutral-500 hover:text-primary transition-all">
                   <ArrowLeft size={18} />
                   Tiếp tục mua sắm
                </Link>
                <button 
                  onClick={() => dispatch(clearCart())}
                  className="text-xs font-bold uppercase text-neutral-400 hover:text-rose-500 flex items-center gap-2 transition-all"
                >
                   <Trash2 size={16} /> Làm trống giỏ hàng
                </button>
             </div>
          </div>

          {/* Checkout Panel */}
          <aside className="w-full lg:w-[400px] flex-shrink-0">
             <div className="bg-neutral-50 p-12 rounded-[3.5rem] sticky top-32 border border-neutral-100 shadow-2xl shadow-neutral-100">
                <h3 className="text-2xl font-bold tracking-tight mb-10 pb-4 border-b border-neutral-200">Tổng kết đơn hàng</h3>
                
                <div className="space-y-6 mb-12">
                   <div className="flex justify-between text-neutral-500 font-bold text-sm">
                      <span>Tạm tính</span>
                      <span>{totalPrice.toLocaleString()} VND</span>
                   </div>
                   <div className="flex justify-between text-neutral-500 font-bold text-sm">
                      <span>Vận chuyển</span>
                      <span className="text-emerald-600">Miễn phí toàn quốc</span>
                   </div>
                   <div className="h-px bg-neutral-200 my-8"></div>
                   <div className="flex justify-between items-end">
                      <div className="space-y-1">
                        <p className="text-xs font-bold uppercase tracking-widest text-neutral-400">Tổng chi phí</p>
                        <p className="text-4xl font-bold tracking-tighter text-neutral-900">{totalPrice.toLocaleString()}</p>
                      </div>
                      <span className="text-lg font-bold text-neutral-400">VND</span>
                   </div>
                </div>

                <div className="space-y-4">
                   <Button 
                     fullWidth 
                     size="lg" 
                     onClick={handleCheckout} 
                     className="py-8 rounded-3xl text-sm font-bold uppercase tracking-[0.2em] shadow-xl shadow-primary/20 group/go"
                   >
                      Tiến hành thanh toán
                      <ArrowRight size={20} className="ml-3 group-hover/go:translate-x-2 transition-transform" />
                   </Button>
                </div>

                <div className="mt-12 flex flex-col items-center gap-6">
                   <div className="flex gap-4 opacity-30 grayscale items-center">
                   </div>
                   <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest flex items-center gap-2">
                       <CreditCard size={14} /> Thanh toán khi nhận hàng
                   </p>
                </div>
             </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default Cart;
