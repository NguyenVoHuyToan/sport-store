"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { LayoutDashboard, Users, ShoppingCart, Package, BarChart3, Settings, LogOut, Bell } from "lucide-react";

import { RootState } from "@/store";
import Button from "@/shared/ui/Button";
import { resolveAssetUrl } from "@/shared/api/config";

const AdminDashBoard: React.FC = () => {
  const router = useRouter();
  const { user, token } = useSelector((state: RootState) => state.auth);
  const [activeTab, setActiveTab] = useState("Dashboard");

  useEffect(() => {
    if (!token || user?.role !== "admin") {
      router.push("/");
    }
  }, [token, user, router]);

  if (!user || user.role !== "admin") return null;

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-neutral-100 font-body">
      {/* Sidebar sidebar */}
      <aside className="w-full lg:w-72 bg-neutral-900 text-white p-8 flex flex-col gap-10 flex-shrink-0 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -z-10"></div>
        
        <div className="flex flex-col gap-2 border-b border-neutral-800 pb-8">
           <h2 className="text-2xl font-black uppercase tracking-tighter text-primary-light italic">
             Admin <span className="text-white">CP</span>
           </h2>
           <p className="text-[10px] font-black uppercase tracking-[0.4em] text-neutral-500">Identity Control Engine</p>
        </div>
        
        <nav className="flex flex-col gap-3">
          {[
            { icon: <LayoutDashboard size={22} />, label: "Dashboard" },
            { icon: <Package size={22} />, label: "Sản phẩm" },
            { icon: <ShoppingCart size={22} />, label: "Đơn hàng" },
            { icon: <Users size={22} />, label: "Người dùng" },
            { icon: <BarChart3 size={22} />, label: "Thống kê" },
            { icon: <Settings size={22} />, label: "Cài đặt" },
          ].map((item) => (
            <button
              key={item.label}
              onClick={() => setActiveTab(item.label)}
              className={`flex items-center gap-4 px-6 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${
                activeTab === item.label ? "bg-primary text-neutral-900 shadow-xl shadow-primary/20 scale-105" : "text-neutral-500 hover:bg-neutral-800 hover:text-white"
              }`}
            >
              {item.icon} {item.label}
            </button>
          ))}
        </nav>

        <div className="mt-auto pt-10 border-t border-neutral-800 flex flex-col gap-6">
           <div className="flex items-center gap-3">
              <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-primary/20 bg-neutral-800 shadow-lg">
                 {user.avatar ? (
                   <Image src={resolveAssetUrl(user.avatar)} alt={user.name} fill unoptimized sizes="40px" className="object-cover" />
                 ) : (
                   <span aria-hidden="true" className="text-sm font-bold text-white">{user.name.charAt(0).toUpperCase()}</span>
                 )}
              </div>
              <div>
                 <p className="text-xs font-black uppercase tracking-tighter truncate max-w-[120px]">{user.name}</p>
                 <span className="text-[10px] font-bold text-primary-light uppercase tracking-widest">Global Master</span>
              </div>
           </div>
           <button onClick={() => router.push("/")} className="text-[10px] font-black uppercase tracking-widest text-neutral-500 hover:text-danger flex items-center gap-2 transition-colors">
              <LogOut size={14} /> Trở về cửa hàng
           </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-14 overflow-y-auto">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
               <span className="w-10 h-[2.5px] bg-primary-dark rounded-full"></span>
               <span className="text-[10px] font-black uppercase tracking-widest text-neutral-400">Systems Management</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black uppercase mb-0 tracking-tighter italic shadow-primary/10 drop-shadow-xl">{activeTab}</h1>
            <p className="text-neutral-400 font-bold uppercase tracking-[0.4em] text-[10px] mt-4">Automated Data Hub v2.0</p>
          </div>
          
          <div className="flex gap-4 w-full md:w-auto">
             <button className="p-4 bg-white rounded-2xl shadow-sm border border-neutral-200 hover:bg-primary/10 transition-colors text-neutral-400 hover:text-primary relative group">
                <Bell size={24} />
                <span className="absolute top-3 right-3 w-3 h-3 bg-danger border-4 border-white rounded-full group-hover:scale-125 transition-transform animate-ping"></span>
                <span className="absolute top-3 right-3 w-3 h-3 bg-danger border-4 border-white rounded-full"></span>
             </button>
             <Button variant="primary" size="lg" className="flex-1 md:flex-none py-6 px-10 text-xs font-black uppercase tracking-widest shadow-2xl shadow-primary/20">
                🚀 Cập nhật hệ thống
             </Button>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
           {[
             { label: "Tổng doanh thu", value: "1.25B", delta: "+18.2%", color: "primary", icon: <BarChart3 /> },
             { label: "Đơn hàng mới", value: "852", delta: "+8.4%", color: "green", icon: <ShoppingCart /> },
             { label: "Sản phẩm tồn", value: "15,200", delta: "-2.1%", color: "orange", icon: <Package /> },
             { label: "Khách hàng mới", value: "1,200", delta: "+24.5%", color: "purple", icon: <Users /> },
           ].map((stat) => (
             <div key={stat.label} className="bg-white p-8 rounded-[40px] shadow-sm border border-neutral-200 group hover:shadow-2xl transition-all relative overflow-hidden flex flex-col gap-4">
                <div className={`p-3 rounded-2xl w-fit mb-2 bg-neutral-50 text-neutral-300 group-hover:bg-primary/20 group-hover:text-primary transition-colors`}>
                   {stat.icon}
                </div>
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-neutral-400 mb-0">{stat.label}</p>
                <div className="flex justify-between items-baseline">
                   <p className="text-4xl font-black uppercase tracking-tighter leading-none">{stat.value}</p>
                   <span className={`text-[10px] font-bold px-3 py-1 rounded-full border-2 ${stat.delta.startsWith('+') ? 'bg-green-50 text-green-700 border-green-100' : 'bg-red-50 text-red-700 border-red-100'}`}>
                      {stat.delta}
                   </span>
                </div>
                <div className="absolute top-0 right-0 w-24 h-24 bg-neutral-50 rounded-full -m-12 -z-10 group-hover:bg-primary/5 transition-colors"></div>
             </div>
           ))}
        </div>

        <div className="bg-white rounded-[60px] p-10 md:p-14 shadow-xl border border-neutral-100 relative overflow-hidden group">
           <div className="absolute top-0 left-0 w-full h-4 bg-gradient-to-r from-primary via-secondary to-primary-light"></div>
           <div className="flex justify-between items-center mb-12">
              <h3 className="text-2xl font-black mb-0 uppercase italic tracking-widest border-b-4 border-primary pb-2 inline-block">Real-time Growth Matrix</h3>
              <div className="flex gap-2">
                 {['Daily', 'Weekly', 'Monthly'].map(it => (
                    <button key={it} className="px-5 py-2.5 rounded-xl border-2 border-neutral-100 hover:border-primary text-[10px] font-black uppercase tracking-widest text-neutral-400 hover:text-primary transition-all">{it}</button>
                 ))}
              </div>
           </div>
           <div className="h-[400px] bg-neutral-900 rounded-[40px] border-4 border-neutral-800 flex flex-col items-center justify-center text-neutral-500 font-bold italic relative group">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent opacity-50 group-hover:opacity-100 transition-opacity"></div>
              <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin mb-6 shadow-2xl"></div>
              <p className="font-heading uppercase tracking-widest text-xs animate-pulse">Synchronizing Neural Engine Analytics...</p>
              <p className="text-[10px] mt-4 font-black uppercase text-neutral-700 tracking-[0.5em]">Phase 3 Deployment Pending</p>
           </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashBoard;
