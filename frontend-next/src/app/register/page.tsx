"use client";

import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { User, Mail, Lock, ArrowRight, Shield } from "lucide-react";
import { toast } from "react-toastify";

import { loginSuccess } from "@/store/authSlice";
import { AppDispatch } from "@/store";
import Input from "@/shared/ui/Input";
import Button from "@/shared/ui/Button";
import { API_BASE_URL } from "@/shared/api/config";

const Register: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();

  const handleRegister = async () => {
    if (!name || !email || !password) {
      toast.warning("Vui lòng điền đầy đủ thông tin.");
      return;
    }

    if (password.length < 8) {
      toast.warning("Mật khẩu cần có ít nhất 8 ký tự.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();
      if (res.ok) {
        if (typeof window !== 'undefined') {
          localStorage.setItem("token", data.token);
          localStorage.setItem("user", JSON.stringify(data.user));
        }
        dispatch(loginSuccess(data));
        toast.success("🎉 Chào mừng bạn gia nhập Sports Shop!");
        router.push("/");
      } else {
        toast.error(`❌ ${data.msg || "Đăng ký thất bại"}`);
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
      {/* Background Accent */}
      <div className="absolute top-[-15%] right-[-10%] w-[50%] h-[50%] bg-primary/5 rounded-full blur-[150px] -z-10 animate-pulse"></div>
      
      <div className="w-full max-w-lg">
        {/* Header Branding */}
        <div className="flex flex-col items-center mb-16 gap-6">
           <Link href="/" className="w-16 h-16 bg-neutral-900 rounded-[2rem] flex items-center justify-center font-bold text-2xl text-white shadow-2xl transition-transform hover:scale-110">S</Link>
           <div className="text-center">
              <h1 className="text-3xl font-bold tracking-tight mb-2">Trở thành thành viên PRO</h1>
              <p className="text-neutral-500 font-medium">Nhận ưu đãi sớm nhất và tham gia cộng đồng giới hạn.</p>
           </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white shadow-[0_48px_100px_-24px_rgba(0,0,0,0.08)] rounded-[3.5rem] p-12 md:p-16 border border-neutral-100 relative z-10"
        >
          <div className="space-y-8">
            <Input
              label="Họ và Tên"
              placeholder="Nhập tên của bạn..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              icon={<User size={18} className="text-neutral-300" />}
            />
            
            <Input
              label="Địa chỉ Email"
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              icon={<Mail size={18} className="text-neutral-300" />}
            />
            
            <Input
              label="Mật khẩu"
              type="password"
              placeholder="Tối thiểu 8 ký tự..."
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              icon={<Lock size={18} className="text-neutral-300" />}
            />

            <Button
              fullWidth
              size="lg"
              onClick={handleRegister}
              isLoading={loading}
              className="mt-8 py-10 rounded-3xl text-sm font-bold uppercase tracking-[0.2em] shadow-2xl shadow-primary/20 group/go"
            >
              Đăng ký ngay
              <ArrowRight size={20} className="ml-3 group-hover/go:translate-x-2 transition-transform" />
            </Button>
          </div>

          <div className="mt-16 pt-10 border-t border-neutral-50 flex flex-col items-center gap-8">
              <div className="flex items-center gap-3 text-neutral-400 font-medium text-[10px] uppercase tracking-widest leading-relaxed text-center">
                 <Shield size={14} className="text-emerald-500" /> Dữ liệu của bạn luôn được bảo mật tuyệt đối.
              </div>
          </div>
        </motion.div>

        <p className="text-center mt-12 text-sm font-medium text-neutral-500">
          Đã có thẻ thành viên? <Link href="/login" className="text-primary font-bold hover:underline underline-offset-4 ml-1">Truy cập ngay</Link>
        </p>
      </div>

      <footer className="mt-20 py-8 text-[10px] font-bold text-neutral-300 uppercase tracking-[0.4em]">
         Driven by Excellence • Sports Shop 2026
      </footer>
    </div>
  );
};

export default Register;
