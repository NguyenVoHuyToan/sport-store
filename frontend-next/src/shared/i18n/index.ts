/**
 * Internationalization (i18n) Foundation
 * 
 * This module sets up the initial structure for multi-language support. 
 * By importing dictionaries and utilizing the useTranslation hook, 
 * components can dynamically shift between English, Vietnamese, etc.
 */

export type Locale = "vi" | "en";

export const defaultLocale: Locale = "vi";

export const dictionaries = {
  vi: {
    common: {
      search: "Tìm kiếm",
      cart: "Giỏ hàng",
      login: "Đăng nhập",
      logout: "Đăng xuất",
      backToHome: "Quay về trang chủ",
      loading: "Đang tải...",
      error: "Đã xảy ra lỗi. Vui lòng thử lại.",
    },
    product: {
      addToCart: "Thêm vào giỏ",
      buyNow: "Mua ngay",
      outOfStock: "Hết hàng",
      reviews: "Đánh giá",
      description: "Mô tả sản phẩm",
    }
  },
  en: {
    common: {
      search: "Search",
      cart: "Cart",
      login: "Login",
      logout: "Logout",
      backToHome: "Back to Home",
      loading: "Loading...",
      error: "An error occurred. Please try again.",
    },
    product: {
      addToCart: "Add to Cart",
      buyNow: "Buy Now",
      outOfStock: "Out of Stock",
      reviews: "Reviews",
      description: "Product Description",
    }
  }
};

export type Dictionary = typeof dictionaries['vi'];

/**
 * A basic translation hook that can be expanded to hook into Redux Context 
 * or Next.js params for routing-based locales in the future.
 */
export const useTranslation = (locale: Locale = defaultLocale) => {
  const t = <Namespace extends keyof Dictionary>(
    namespace: Namespace,
    key: keyof Dictionary[Namespace]
  ) => {
    const translation = dictionaries[locale][namespace][key];
    return typeof translation === "string" ? translation : key;
  };
  
  return { t, locale };
};
