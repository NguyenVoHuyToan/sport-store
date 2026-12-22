import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

const Footer: React.FC = () => (
  <footer className="bg-neutral-950 py-16 text-white sm:py-20">
    <div className="section-container">
      <div className="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-5">
          <Link href="/" className="inline-flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary font-bold text-neutral-950">S</span>
            <span className="text-xl font-bold tracking-tight">SPORTS SHOP</span>
          </Link>
          <p className="max-w-xs text-sm leading-6 text-neutral-400">
            Trang bị thể thao được chọn lọc cho chuyển động mỗi ngày.
          </p>
        </div>

        <div>
          <h2 className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-neutral-300">Khám phá</h2>
          <ul className="space-y-3 text-sm text-neutral-400">
            <li><Link href="/" className="transition hover:text-white">Trang chủ</Link></li>
            <li><Link href="/products" className="transition hover:text-white">Sản phẩm</Link></li>
            <li><Link href="/cart" className="transition hover:text-white">Giỏ hàng</Link></li>
            <li><Link href="/login" className="transition hover:text-white">Tài khoản</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-neutral-300">Hỗ trợ</h2>
          <p className="max-w-xs text-sm leading-6 text-neutral-400">
            Cần tư vấn sản phẩm hoặc hỗ trợ đơn hàng? Liên hệ với cửa hàng qua email hoặc điện thoại.
          </p>
          <p className="mt-4 text-sm font-semibold text-white">Thanh toán khi nhận hàng (COD)</p>
        </div>

        <div>
          <h2 className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-neutral-300">Liên hệ</h2>
          <ul className="space-y-4 text-sm text-neutral-300">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 shrink-0 text-primary-light" size={18} />
              <span>123 Đường Vận Động, Quận 1, TP. Hồ Chí Minh</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="shrink-0 text-primary-light" size={18} />
              <a href="tel:19006789" className="transition hover:text-white">1900 6789</a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="shrink-0 text-primary-light" size={18} />
              <a href="mailto:contact@sportsshop.vn" className="break-all transition hover:text-white">contact@sportsshop.vn</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="flex flex-col gap-5 pt-8 text-xs text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Sports Shop. Thiết kế cho mọi chuyển động.</p>
        <Link href="/products" className="font-semibold text-neutral-300 transition hover:text-primary-light">
          Khám phá sản phẩm
        </Link>
      </div>
    </div>
  </footer>
);

export default Footer;
