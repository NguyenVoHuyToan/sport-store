"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";
import { ArrowRight, Sparkles, BookOpen } from "lucide-react";
import ProductCard from "@/entities/product/ui/ProductCard";
import { Product } from "@/shared/types/product";
import Button from "@/shared/ui/Button";
import { API_BASE_URL } from "@/shared/api/config";

interface BlogData {
  title: string;
  description: string;
  products: Product[];
}

export default function BlogPage({ params }: { params: Promise<{ category: string }> }) {
  const [blog, setBlog] = useState<BlogData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      const { category: cat } = await params;
      try {
        const { data } = await axios.get(`${API_BASE_URL}/blogs/${encodeURIComponent(cat)}`);
        setBlog(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [params]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="flex flex-col items-center gap-6">
           <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
           <p className="text-xs font-bold uppercase tracking-widest text-neutral-400">Đang tải câu chuyện của chúng tôi...</p>
        </div>
      </div>
    );
  }

  if (!blog) return (
    <div className="section-container text-center py-40 bg-white min-h-[70vh] flex flex-col items-center justify-center">
       <div className="w-32 h-32 bg-neutral-50 rounded-[3rem] flex items-center justify-center mb-10 border border-neutral-100">
          <BookOpen className="text-neutral-200" size={48} />
       </div>
       <h2 className="text-4xl font-bold tracking-tight mb-4">Blog không tồn tại</h2>
       <p className="text-neutral-500 mb-10 max-w-md">Chúng tôi không tìm thấy bài viết bạn đang tìm kiếm. Có thể nó đã được di dời hoặc đã hết hạn.</p>
       <Link href="/">
         <Button variant="outline" className="rounded-2xl px-10">Quay lại trang chủ</Button>
       </Link>
    </div>
  );

  return (
    <div className="bg-white min-h-screen pb-40 overflow-hidden relative">
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 left-0 w-full h-[60vh] bg-neutral-900 -z-10 pointer-events-none">
         <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent"></div>
         <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] bg-primary/20 rounded-full blur-[150px]"></div>
      </div>

      <header className="py-40 px-6 text-center text-white relative z-10">
        <div className="max-w-4xl mx-auto flex flex-col items-center gap-8 animate-in fade-in slide-in-from-bottom duration-1000">
           <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-5 py-2 rounded-full text-[10px] font-bold uppercase tracking-[0.3em] border border-white/20 shadow-2xl">
              <Sparkles size={14} className="text-primary-light" />
              Community Exclusive Story
           </div>
           
           <h1 className="text-5xl md:text-8xl font-bold tracking-tight mb-2 text-white">
              {blog.title}
           </h1>
           
           <p className="text-xl md:text-2xl text-neutral-300 font-medium max-w-3xl leading-relaxed opacity-90 italic">
              {blog.description}
           </p>
           
           <div className="w-20 h-1.5 bg-primary rounded-full mt-4"></div>
        </div>
      </header>

      <div className="section-container relative z-20">
        <div className="bg-white p-10 md:p-20 rounded-[4rem] shadow-[0_48px_100px_-24px_rgba(0,0,0,0.06)] border border-neutral-100 relative overflow-hidden">
          {/* Subtle Accent Glow */}
          <div className="absolute top-1/4 -right-20 w-96 h-96 bg-primary/5 rounded-full blur-[100px] -z-10 animate-pulse"></div>
          
          <div className="flex flex-col gap-16">
            <div className="flex flex-col gap-4">
               <h3 className="text-xs font-bold uppercase tracking-[0.4em] text-primary">Sản phẩm nổi bật trong bài viết</h3>
               <div className="w-12 h-1 bg-primary/20 rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
              {blog.products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
            
            {blog.products.length === 0 && (
               <div className="text-center py-24 bg-neutral-50 rounded-[3rem] border-2 border-dashed border-neutral-200">
                  <p className="text-neutral-400 font-bold uppercase tracking-widest text-sm">Các sản phẩm đang được cập nhật cho chuyên mục này...</p>
               </div>
            )}
          </div>
        </div>
        
        {/* Modern Call to Action */}
        <div className="mt-32 relative group overflow-hidden">
           <div className="bg-neutral-900 rounded-[3.5rem] p-16 md:p-24 text-center shadow-3xl shadow-neutral-200 relative z-10">
              {/* Background Glow */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[80px] group-hover:scale-150 transition-transform duration-1000"></div>
              
              <h3 className="text-4xl md:text-6xl font-bold tracking-tight mb-8 text-white max-w-3xl mx-auto leading-[1.1]">
                 Sẵn sàng để bắt đầu hành trình chuyên nghiệp?
              </h3>
              
              <p className="text-neutral-400 font-medium mb-12 max-w-2xl mx-auto text-lg leading-relaxed">
                 Tham gia cùng hàng nghìn vận động viên đã lựa chọn Sports Shop làm người bạn đồng hành tin cậy trên con đường chinh phục đỉnh cao.
              </p>
              
              <Link href="/products">
                <Button size="lg" className="px-16 py-8 rounded-3xl font-bold uppercase tracking-widest text-sm shadow-2xl shadow-primary/30 group/btn">
                   Khám phá toàn bộ cửa hàng
                   <ArrowRight size={20} className="ml-3 group-hover/btn:translate-x-2 transition-transform" />
                </Button>
              </Link>
           </div>
        </div>
      </div>

      <footer className="mt-32 pb-20 text-center">
         <p className="text-[10px] font-bold text-neutral-300 uppercase tracking-[0.5em]">Sports Shop Stories • Crafted for Excellence</p>
      </footer>
    </div>
  );
}
