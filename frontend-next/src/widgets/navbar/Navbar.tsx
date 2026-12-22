"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { Menu, X, Search, ShoppingCart, LogOut, User } from "lucide-react";
import { toast } from "react-toastify";
import axios from "axios";

import { logout, updateAvatar } from "@/store/authSlice";
import { RootState, AppDispatch } from "@/store/index";
import Button from "@/shared/ui/Button";
import Modal from "@/widgets/search-modal/Modal";
import { API_BASE_URL, API_ORIGIN } from "@/shared/api/config";

const Navbar: React.FC = () => {
  const router = useRouter();
  const pathname = usePathname();
  const dispatch = useDispatch<AppDispatch>();

  const cartCount = useSelector((state: RootState) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
  );
  const user = useSelector((state: RootState) => state.auth.user);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [avatar, setAvatar] = useState(user?.avatar || "");
  const [loading, setLoading] = useState(false);
  const closeSearch = useCallback(() => setIsModalOpen(false), []);

  useEffect(() => {
    if (user?.avatar) {
      setAvatar(user.avatar);
    }
  }, [user]);

  const handleAvatarChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!user?._id) {
      toast.error("❌ Bạn cần đăng nhập để đổi avatar!");
      return router.push("/login");
    }

    const formData = new FormData();
    formData.append("avatar", file);
    formData.append("userId", user._id);

    try {
      setLoading(true);
      const token = typeof window !== 'undefined' ? localStorage.getItem("token") : null;
      const { data } = await axios.post(
        `${API_BASE_URL}/user/avatar`,
        formData,
        {
          headers: { 
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${token}`
          },
        }
      );
      
      const fullPath = data.avatar.startsWith("http") ? data.avatar : `${API_ORIGIN}${data.avatar}`;
      
      setAvatar(fullPath);
      dispatch(updateAvatar(fullPath));

      if (typeof window !== 'undefined') {
        const storedUserRaw = localStorage.getItem("user");
        if (storedUserRaw) {
          const storedUser = JSON.parse(storedUserRaw);
          localStorage.setItem("user", JSON.stringify({ ...storedUser, avatar: fullPath }));
        }
      }
      
      toast.success("✅ Cập nhật ảnh đại diện thành công!");
    } catch (error) {
      toast.error("❌ Lỗi khi tải ảnh lên!");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const navLinks = [
    { label: "Trang Chủ", href: "/" },
    { label: "Sản Phẩm", href: "/products" },
  ];

  return (
    <nav className="bg-white/80 backdrop-blur-xl sticky top-0 w-full z-50 border-b border-neutral-100 transition-all">
      <div className="section-container py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity group">
          <div className="w-10 h-10 bg-neutral-900 rounded-2xl flex items-center justify-center font-bold text-white shadow-lg shadow-neutral-200 group-hover:scale-110 transition-transform">S</div>
          <span className="text-xl font-bold tracking-tight text-neutral-900">SPORTS SHOP</span>
        </Link>

        {/* Menu Desktop */}
        <ul className="hidden lg:flex items-center space-x-12">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link 
                href={link.href} 
                className={`text-sm font-bold tracking-widest uppercase transition-colors ${
                  pathname === link.href ? 'text-primary' : 'text-neutral-500 hover:text-primary'
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Search & Actions */}
        <div className="flex items-center gap-6">
          <div className="relative hidden md:flex items-center">
            <button 
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-3 px-4 py-2 bg-neutral-50 border border-neutral-100 rounded-2xl text-neutral-400 hover:bg-neutral-100 transition-all text-sm w-[200px]"
            >
              <Search size={16} />
              <span>Tìm kiếm...</span>
            </button>
          </div>

          <div className="flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-4">
                <div className="relative w-10 h-10 rounded-2xl border-2 border-neutral-100 overflow-hidden group shadow-sm bg-neutral-50">
                  <label htmlFor="avatar-upload" className="cursor-pointer block w-full h-full">
                    {loading ? (
                      <div className="flex items-center justify-center w-full h-full animate-pulse">
                         <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                      </div>
                    ) : avatar ? (
                      <Image
                        src={avatar}
                        alt="Profile" 
                        fill
                        unoptimized
                        sizes="40px"
                        className="object-cover group-hover:opacity-50 transition-opacity" 
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-neutral-400"><User size={20} /></div>
                    )}
                  </label>
                  <input id="avatar-upload" type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
                </div>
                
                <button 
                  onClick={() => {
                    dispatch(logout());
                    router.push("/login");
                  }} 
                  className="p-2 text-neutral-400 hover:text-rose-500 transition-colors"
                  aria-label="Logout"
                >
                   <LogOut size={20} />
                </button>
              </div>
            ) : (
              <div className="hidden sm:flex gap-4">
                <Link href="/login" className="text-sm font-bold text-neutral-500 hover:text-neutral-900 transition-colors self-center">Đăng nhập</Link>
                <Link href="/register">
                  <Button size="md" className="rounded-2xl shadow-xl shadow-primary/20">Gia nhập</Button>
                </Link>
              </div>
            )}

            <Link
              href="/cart"
              aria-label={`Giỏ hàng, ${cartCount} sản phẩm`}
              className="relative p-2.5 bg-neutral-900 text-white rounded-2xl hover:bg-neutral-800 transition-all group shadow-lg shadow-neutral-200"
            >
              <ShoppingCart size={20} className="group-hover:scale-110 transition-transform" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-secondary text-white text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-lg border-2 border-white shadow-lg">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>

          <button 
            className="lg:hidden p-2 text-neutral-900 hover:bg-neutral-50 rounded-2xl transition-colors border border-neutral-100" 
            onClick={() => setIsOpen(!isOpen)} 
            aria-label="Toggle menu"
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Search Modal */}
      <Modal isOpen={isModalOpen} onClose={closeSearch} />
      
      {/* Mobile Drawer */}
      {isOpen && (
        <div id="mobile-navigation" className="lg:hidden bg-white border-t border-neutral-100 p-8 flex flex-col gap-8 animate-in fade-in slide-in-from-top-4 duration-300">
          <button
            type="button"
            onClick={() => {
              setIsOpen(false);
              setIsModalOpen(true);
            }}
            className="flex items-center justify-center gap-3 rounded-2xl border border-neutral-200 bg-neutral-50 px-5 py-4 text-sm font-semibold text-neutral-700"
          >
            <Search size={18} /> Tìm kiếm sản phẩm
          </button>
          <ul className="flex flex-col gap-6 text-center">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link 
                  href={link.href} 
                  onClick={() => setIsOpen(false)}
                  className={`text-lg font-bold tracking-widest uppercase transition-colors ${
                    pathname === link.href ? 'text-primary' : 'text-neutral-500'
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          {!user && (
            <div className="flex flex-col gap-4 pt-8 border-t border-neutral-100">
               <Link href="/login" onClick={() => setIsOpen(false)}><Button fullWidth variant="outline" size="lg" className="rounded-3xl">Đăng nhập</Button></Link>
               <Link href="/register" onClick={() => setIsOpen(false)}><Button fullWidth size="lg" className="rounded-3xl shadow-xl shadow-primary/20">Tham gia ngay</Button></Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
