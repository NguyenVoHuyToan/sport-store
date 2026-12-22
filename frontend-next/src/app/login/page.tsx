"use client";

import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, Lock, ArrowRight } from "lucide-react";
import { toast } from "react-toastify";

import { loginSuccess } from "@/store/authSlice";
import { AppDispatch } from "@/store";
import Input from "@/shared/ui/Input";
import Button from "@/shared/ui/Button";
import { API_BASE_URL } from "@/shared/api/config";

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();

  const handleLogin = async () => {
    if (!email || !password) {
      toast.warning("🔔 Vui lòng nhập email và mật khẩu!");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (res.ok) {
        if (typeof window !== 'undefined') {
          localStorage.setItem("token", data.token);
          localStorage.setItem("user", JSON.stringify(data.user));
        }
        dispatch(loginSuccess(data));
        toast.success(`👋 Chào mừng trở lại, ${data.user.name}!`);
        const redirect = new URLSearchParams(window.location.search).get("redirect");
        const destination = redirect?.startsWith("/") && !redirect.startsWith("//") && !redirect.startsWith("/\\")
          ? redirect
          : "/";
        router.push(destination);
      } else {
        toast.error(`❌ ${data.msg || "Sai thông tin đăng nhập"}`);
      }
    } catch (error) {
      toast.error("❌ Có lỗi xảy ra. Vui lòng kiểm tra lại kết nối!");
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white p-6 relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[120px] -z-10 animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/5 rounded-full blur-[120px] -z-10 animate-pulse"></div>

      <div className="w-full max-w-lg">
        {/* Logo / Brand */}
        <div className="flex flex-col items-center mb-16 gap-6">
           <Link href="/" className="w-16 h-16 bg-neutral-900 rounded-[2rem] flex items-center justify-center font-bold text-2xl text-white shadow-2xl transition-transform hover:scale-110">S</Link>
           <div className="text-center">
              <h1 className="text-3xl font-bold tracking-tight mb-2">Chào mừng trở lại</h1>
              <p className="text-neutral-500 font-medium">Đăng nhập để tiếp tục hành trình bứt phá cùng Sports Shop.</p>
           </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white border border-neutral-100 shadow-[0_48px_100px_-16px_rgba(0,0,0,0.06)] rounded-[3.5rem] p-12 md:p-16 relative z-10"
        >
          <div className="space-y-10">
            <Input
               label="Email của bạn"
               type="email"
               placeholder="name@example.com"
               value={email}
               onChange={(e) => setEmail(e.target.value)}
               icon={<Mail size={18} className="text-neutral-300" />}
            />
            
            <div className="space-y-4">
              <div className="flex items-center px-1">
                 <label className="text-xs font-bold uppercase tracking-widest text-neutral-400">Mật khẩu</label>
              </div>
              <Input
                type="password"
                placeholder="Nhập mật khẩu bí mật..."
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                icon={<Lock size={18} className="text-neutral-300" />}
              />
            </div>

            <Button
              fullWidth
              size="lg"
              onClick={handleLogin}
              isLoading={loading}
              className="py-10 rounded-3xl text-sm font-bold uppercase tracking-[0.2em] shadow-2xl shadow-primary/20 group/go"
            >
              Tiếp tục
              <ArrowRight size={20} className="ml-3 group-hover/go:translate-x-2 transition-transform" />
            </Button>
          </div>

        </motion.div>

        <p className="text-center mt-12 text-sm font-medium text-neutral-500">
          Chưa có thẻ thành viên? <Link href="/register" className="text-primary font-bold hover:underline underline-offset-4 ml-1">Đăng ký tham gia ngay</Link>
        </p>
      </div>

      {/* Footer link for branding */}
      <footer className="absolute bottom-12 text-[10px] font-bold text-neutral-300 uppercase tracking-[0.4em]">
         Sports Shop © 2026 Crafted for Professional
      </footer>
    </div>
  );
};

export default Login;
