"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import axios from "axios";
import { useSelector, useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { UserCheck, MapPin, Phone, CreditCard, ArrowLeft, ShieldCheck, Check, CircleCheck } from "lucide-react";
import { toast } from "react-toastify";

import { clearCart } from "@/store/cartSlice";
import { RootState, AppDispatch } from "@/store";
import Input from "@/shared/ui/Input";
import Button from "@/shared/ui/Button";
import { API_BASE_URL, resolveAssetUrl } from "@/shared/api/config";

const CheckOut: React.FC = () => {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const { items } = useSelector((state: RootState) => state.cart);
  const isCartHydrated = useSelector((state: RootState) => state.cart.isHydrated);
  const user = useSelector((state: RootState) => state.auth.user);
  const isAuthHydrated = useSelector((state: RootState) => state.auth.isHydrated);

  const [address, setAddress] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const paymentMethod = "COD";
  const [loading, setLoading] = useState(false);
  const [placedOrder, setPlacedOrder] = useState<{ _id: string; totalPrice: number } | null>(null);

  useEffect(() => {
    if (!isAuthHydrated || !isCartHydrated) return;
    if (!user) {
      router.replace("/login?redirect=/checkout");
    } else if (items.length === 0 && !placedOrder) {
      router.replace("/cart");
    }
  }, [isAuthHydrated, isCartHydrated, items.length, placedOrder, router, user]);

  const totalPrice = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleOrder = async () => {
    const normalizedPhone = phoneNumber.trim().replace(/[\s()-]/g, "");
    if (address.trim().length < 8 || !/^\+?\d{9,15}$/.test(normalizedPhone)) {
      toast.warning("Vui lòng nhập địa chỉ đầy đủ và số điện thoại hợp lệ.");
      return;
    }

    setLoading(true);
    try {
      const token = window.localStorage.getItem("token");
      if (!token) {
        router.replace("/login?redirect=/checkout");
        return;
      }

      const { data } = await axios.post(
        `${API_BASE_URL}/orders`,
        {
          orderItems: items.map((item) => ({
            productId: item._id,
            quantity: item.quantity,
            size: item.selectedSize,
            color: item.selectedColor,
          })),
          shippingAddress: { address: address.trim(), phoneNumber: normalizedPhone },
          paymentMethod,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setPlacedOrder({ _id: data._id, totalPrice: data.totalPrice });
      toast.success("Đặt hàng thành công. Cảm ơn bạn!");
      dispatch(clearCart());
    } catch (error) {
      const message = axios.isAxiosError(error)
        ? error.response?.data?.message || "Không thể đặt hàng. Vui lòng thử lại."
        : "Đã xảy ra lỗi khi đặt hàng. Vui lòng thử lại.";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthHydrated || !isCartHydrated) {
    return <div className="min-h-[60vh]" aria-busy="true" />;
  }

  if (placedOrder) {
    return (
      <section className="section-container flex min-h-[70vh] items-center justify-center py-16">
        <div className="w-full max-w-xl rounded-3xl border border-neutral-200 bg-white p-8 text-center shadow-xl shadow-neutral-200/50 sm:p-12">
          <CircleCheck className="mx-auto mb-6 text-emerald-500" size={56} />
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-emerald-600">Đặt hàng thành công</p>
          <h1 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">Đơn hàng đã được ghi nhận</h1>
          <p className="mb-8 text-neutral-500">
            Mã đơn hàng <span className="font-semibold text-neutral-900">{placedOrder._id}</span>
          </p>
          <p className="mb-8 text-2xl font-bold">
            {placedOrder.totalPrice.toLocaleString("vi-VN")} <span className="text-sm font-semibold text-neutral-500">VND</span>
          </p>
          <Button size="lg" onClick={() => router.push("/products")}>Tiếp tục mua sắm</Button>
        </div>
      </section>
    );
  }

  return (
    <div className="bg-white min-h-screen pb-32">
       <header className="py-24 border-b border-neutral-100 bg-neutral-50/30">
        <div className="section-container">
           <div className="flex items-center gap-3 mb-8 text-xs font-bold uppercase tracking-widest text-neutral-400">
              <button 
                onClick={() => router.back()}
                className="hover:text-primary transition-colors flex items-center gap-2"
              >
                 <ArrowLeft size={16} /> Quay lại giỏ hàng
              </button>
           </div>
           <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">
              Thanh Toán <span className="text-primary underline underline-offset-8 decoration-4">Đơn Hàng</span>
           </h1>
           <p className="text-neutral-500 font-medium text-lg">Hoàn tất thông tin để nhận hàng ngay.</p>
        </div>
      </header>

      <div className="section-container py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Form Side */}
          <div className="flex flex-col gap-12">
             <div className="space-y-10">
                <div className="flex items-center gap-4">
                   <div className="w-12 h-12 bg-primary/5 text-primary rounded-2xl flex items-center justify-center"><UserCheck size={24} /></div>
                   <h2 className="text-2xl font-bold tracking-tight">Thông tin người nhận</h2>
                </div>

                <div className="space-y-8 pl-4 border-l-2 border-neutral-100/50">
                   <Input
                     label="Họ và Tên"
                     value={user?.name || ""}
                     disabled
                     icon={<UserCheck size={18} />}
                   />
                   
                   <Input
                     label="Số điện thoại"
                     type="tel"
                     required
                     minLength={9}
                     maxLength={15}
                     placeholder="Số điện thoại nhận hàng..."
                     value={phoneNumber}
                     onChange={(e) => setPhoneNumber(e.target.value)}
                     icon={<Phone size={18} />}
                   />
                   
                   <div className="flex flex-col gap-3">
                      <label className="text-xs font-bold uppercase tracking-widest text-neutral-400 ml-1">Địa chỉ giao hàng</label>
                      <div className="relative">
                         <textarea
                           required
                           minLength={8}
                           value={address}
                           onChange={(e) => setAddress(e.target.value)}
                           placeholder="Số nhà, Tên đường, Phường/Xã, Quận/Huyện..."
                           className="w-full p-6 bg-neutral-50 border-2 border-neutral-100 rounded-3xl focus:border-primary outline-none transition-all h-32 font-medium"
                         ></textarea>
                         <MapPin className="absolute top-6 right-6 text-neutral-300" size={24} />
                      </div>
                   </div>
                </div>
             </div>

             <div className="space-y-10">
                <div className="flex items-center gap-4">
                   <div className="w-12 h-12 bg-primary/5 text-primary rounded-2xl flex items-center justify-center"><CreditCard size={24} /></div>
                   <h2 className="text-2xl font-bold tracking-tight">Phương thức thanh toán</h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pl-4">
                   <div className="relative rounded-2xl border-2 border-primary bg-primary/5 p-6">
                     <div className="absolute right-4 top-4 rounded-full bg-primary p-1 text-white"><Check size={12} strokeWidth={4} /></div>
                     <h3 className="mb-1 text-sm font-bold text-neutral-900">Thanh toán khi nhận hàng</h3>
                     <p className="text-xs font-medium text-neutral-500">Giao hàng và thanh toán trực tiếp</p>
                   </div>
                </div>
             </div>
          </div>

          {/* Order Summary Summary Side */}
          <div className="flex flex-col gap-12">
             <div className="bg-neutral-900 text-white p-12 rounded-[3.5rem] shadow-2xl relative overflow-hidden">
                {/* Glow Accent */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[100px] -z-10"></div>
                <h2 className="text-2xl font-bold tracking-tight mb-10 pb-4 border-b border-white/10 uppercase tracking-widest text-xs">Chi tiết đơn hàng</h2>
                
                <div className="space-y-6 mb-12 max-h-[300px] overflow-y-auto pr-4 scrollbar-hide">
                   {items.map((item) => (
                     <div key={item.cartItemId} className="flex justify-between items-center group">
                        <div className="flex items-center gap-6">
                           <div className="relative h-16 w-16 flex-shrink-0 rounded-2xl border border-white/5 bg-white/5 p-2.5 transition-transform group-hover:scale-110">
                              <Image
                                src={resolveAssetUrl(item.image)}
                                alt={item.name}
                                fill
                                unoptimized
                                sizes="64px"
                                className="object-contain p-2"
                              />
                           </div>
                           <div className="space-y-1">
                              <h4 className="text-sm font-bold line-clamp-1 group-hover:text-primary-light transition-colors">{item.name}</h4>
                              <p className="text-[10px] text-neutral-500 font-black uppercase tracking-widest">SL: {item.quantity}</p>
                              {(item.selectedSize || item.selectedColor) && (
                                <p className="text-[10px] text-neutral-400">
                                  {[item.selectedSize && `Size ${item.selectedSize}`, item.selectedColor].filter(Boolean).join(" · ")}
                                </p>
                              )}
                           </div>
                        </div>
                        <p className="font-bold text-sm text-neutral-300">{(item.price * item.quantity).toLocaleString()} VND</p>
                     </div>
                   ))}
                </div>

                <div className="space-y-5 pt-10 border-t border-white/10">
                   <div className="flex justify-between text-neutral-500 font-bold uppercase text-[10px] tracking-widest px-1">
                      <span>Phí giao hàng</span>
                      <span className="text-emerald-400">MIỄN PHÍ</span>
                   </div>
                   <div className="flex justify-between items-end bg-white/5 p-8 rounded-3xl border border-white/5">
                      <div className="space-y-1">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Tổng cộng thanh toán</p>
                        <p className="text-5xl font-bold tracking-tight text-primary-light leading-none">{totalPrice.toLocaleString()}</p>
                      </div>
                      <span className="text-sm font-bold text-primary-light tracking-widest">VND</span>
                   </div>
                </div>

                <Button 
                  fullWidth 
                  size="lg" 
                  onClick={handleOrder} 
                  isLoading={loading}
                  className="mt-12 py-10 shadow-2xl shadow-primary/40 text-sm font-bold uppercase tracking-widest rounded-3xl"
                >
                   Xác Nhận Thanh Toán & Đặt Hàng
                </Button>

                <div className="mt-10 pt-10 border-t border-white/5 flex flex-col items-center gap-4 text-neutral-500">
                   <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em]">
                      <ShieldCheck size={16} className="text-emerald-500" /> Thanh toán khi nhận hàng
                   </div>
                </div>
             </div>

             <div className="p-8 bg-neutral-50 rounded-[2.5rem] border border-neutral-100 flex items-center gap-6 group hover:translate-x-2 transition-transform cursor-pointer">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm group-hover:scale-110 transition-transform">
                   <CreditCard size={24} />
                </div>
                <div>
                   <p className="text-[10px] font-bold uppercase text-neutral-400 tracking-widest mb-1">Mã giảm giá (Coupon)</p>
                   <p className="text-sm font-bold text-neutral-900 line-clamp-1">Hệ thống mã khuyến mãi đang bảo trì</p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckOut;
