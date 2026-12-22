"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import axios from "axios";
import { X, Search as SearchIcon, ArrowRight, Package } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Product } from "@/shared/types/product";
import { API_BASE_URL, resolveAssetUrl } from "@/shared/api/config";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchError, setSearchError] = useState(false);

  useEffect(() => {
    const query = searchTerm.trim();
    if (!isOpen || !query) {
      setResults([]);
      setLoading(false);
      setSearchError(false);
      return;
    }

    const controller = new AbortController();
    setLoading(true);
    setResults([]);
    setSearchError(false);
    const timeout = window.setTimeout(async () => {
      try {
        const { data } = await axios.get<Product[]>(
          `${API_BASE_URL}/products/search`,
          { params: { q: query }, signal: controller.signal }
        );
        setResults(data);
      } catch (error) {
        if (!axios.isCancel(error)) {
          console.error("Product search failed:", error);
          setResults([]);
          setSearchError(true);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, 250);

    return () => {
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [isOpen, searchTerm]);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-12 md:pt-20">
          <motion.button
            type="button"
            aria-label="Đóng tìm kiếm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-neutral-950/80 backdrop-blur-xl"
            onClick={onClose}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Tìm kiếm sản phẩm"
            initial={{ opacity: 0, y: -20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.97 }}
            className="relative z-10 flex max-h-[85vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-2xl"
          >
            <div className="flex items-center gap-4 border-b border-neutral-100 bg-neutral-50 p-5 sm:p-8">
              <div className="rounded-xl bg-primary p-3 text-neutral-900">
                <SearchIcon size={22} />
              </div>
              <div className="min-w-0 flex-1">
                <label htmlFor="product-search" className="sr-only">Tìm sản phẩm</label>
                <input
                  id="product-search"
                  autoFocus
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Tìm giày, quần áo, phụ kiện..."
                  className="w-full bg-transparent text-lg font-semibold text-neutral-900 outline-none placeholder:font-normal placeholder:text-neutral-400"
                />
                <p className="mt-1 text-xs text-neutral-500">
                  {loading ? "Đang tìm sản phẩm..." : `${results.length} kết quả`}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Đóng"
                className="rounded-xl border border-neutral-200 bg-white p-3 text-neutral-600 transition hover:bg-neutral-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 sm:p-8">
              {loading ? (
                <div className="flex flex-col items-center justify-center gap-5 py-20">
                  <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent" />
                  <p className="text-sm font-medium text-neutral-500">Đang tìm sản phẩm phù hợp</p>
                </div>
              ) : searchError ? (
                <div role="alert" className="py-20 text-center">
                  <h3 className="text-lg font-bold text-neutral-900">Tìm kiếm tạm thời không khả dụng</h3>
                  <p className="mt-1 text-sm text-neutral-500">Vui lòng thử lại sau ít phút.</p>
                </div>
              ) : results.length > 0 ? (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {results.map((product) => (
                    <Link
                      key={product._id}
                      href={`/product/${product._id}`}
                      onClick={onClose}
                      className="group flex items-center gap-4 rounded-2xl border border-neutral-100 bg-neutral-50 p-4 transition hover:border-primary/40 hover:bg-white hover:shadow-lg"
                    >
                      <div className="relative h-20 w-20 shrink-0 rounded-xl bg-white p-2">
                        <Image
                          src={resolveAssetUrl(product.image)}
                          alt={product.name}
                          fill
                          unoptimized
                          sizes="80px"
                          className="object-contain"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="mb-1 text-xs font-semibold text-neutral-500">{product.category}</p>
                        <h3 className="line-clamp-2 text-sm font-bold text-neutral-900 group-hover:text-neutral-700">{product.name}</h3>
                        <p className="mt-2 font-bold text-neutral-900">
                          {(product.discountPrice && product.discountPrice > 0 ? product.discountPrice : product.price).toLocaleString("vi-VN")} VND
                        </p>
                      </div>
                      <ArrowRight size={18} className="shrink-0 text-neutral-300 transition group-hover:translate-x-1 group-hover:text-neutral-900" />
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center gap-5 py-20 text-center">
                  <div className="rounded-2xl bg-neutral-100 p-6 text-neutral-400"><Package size={36} /></div>
                  <div>
                    <h3 className="text-lg font-bold text-neutral-900">
                      {searchTerm.trim() ? "Không tìm thấy sản phẩm" : "Bắt đầu tìm kiếm"}
                    </h3>
                    <p className="mt-1 text-sm text-neutral-500">
                      {searchTerm.trim() ? "Thử từ khóa khác để khám phá thêm." : "Nhập tên sản phẩm bạn đang tìm."}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default Modal;
