import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Product } from "../shared/types/product";

export interface CartItem extends Product {
  cartItemId: string;
  quantity: number;
  selected: boolean;
  selectedSize?: string;
  selectedColor?: string;
}

interface CartState {
  items: CartItem[];
  totalPrice: number;
  selectedAll: boolean;
  isHydrated: boolean;
}

interface AddToCartPayload {
  product: Product;
  quantity?: number;
  selectedSize?: string;
  selectedColor?: string;
}

const parseCartItems = (value: unknown): CartItem[] => {
  if (!Array.isArray(value)) return [];

  return value.flatMap((entry): CartItem[] => {
    if (!entry || typeof entry !== "object") return [];
    const item = entry as Partial<CartItem>;
    const quantity = Number(item.quantity);
    if (
      typeof item._id !== "string" ||
      typeof item.name !== "string" ||
      typeof item.price !== "number" ||
      !Number.isInteger(quantity) ||
      quantity < 1
    ) {
      return [];
    }

    const selectedSize = item.selectedSize || "";
    const selectedColor = item.selectedColor || "";
    return [{
      ...(item as Product),
      cartItemId: item.cartItemId || `${item._id}::${selectedSize}::${selectedColor}`,
      quantity,
      selected: Boolean(item.selected),
      selectedSize,
      selectedColor,
    }];
  });
};

const initialState: CartState = {
  items: [],
  totalPrice: 0,
  selectedAll: false,
  isHydrated: false,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    hydrateCart: (state, action: PayloadAction<unknown>) => {
      state.items = parseCartItems(action.payload);
      state.totalPrice = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
      state.selectedAll = state.items.length > 0 && state.items.every((item) => item.selected);
      state.isHydrated = true;
    },
    addToCart: (state, action: PayloadAction<AddToCartPayload>) => {
      const { product, selectedSize = "", selectedColor = "" } = action.payload;
      const quantity = Math.max(1, Math.floor(action.payload.quantity || 1));
      const cartItemId = `${product._id}::${selectedSize}::${selectedColor}`;
      const existing = state.items.find((item) => item.cartItemId === cartItemId);
      const price = product.discountPrice && product.discountPrice > 0
        ? product.discountPrice
        : product.price;

      if (existing) {
        existing.quantity += quantity;
        existing.price = price;
      } else {
        state.items.push({
          ...product,
          price,
          cartItemId,
          quantity,
          selected: false,
          selectedSize,
          selectedColor,
        });
      }
      state.totalPrice = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    },
    removeFromCart: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(
        (item) => item.cartItemId !== action.payload && item._id !== action.payload
      );
      state.totalPrice = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
      state.selectedAll = state.items.length > 0 && state.items.every((item) => item.selected);
    },
    increaseQuantity: (state, action: PayloadAction<string>) => {
      const item = state.items.find((entry) => entry.cartItemId === action.payload || entry._id === action.payload);
      if (item) item.quantity += 1;
      state.totalPrice = state.items.reduce((sum, entry) => sum + entry.price * entry.quantity, 0);
    },
    decreaseQuantity: (state, action: PayloadAction<string>) => {
      const item = state.items.find((entry) => entry.cartItemId === action.payload || entry._id === action.payload);
      if (item && item.quantity > 1) item.quantity -= 1;
      state.totalPrice = state.items.reduce((sum, entry) => sum + entry.price * entry.quantity, 0);
    },
    toggleSelectItem: (state, action: PayloadAction<string>) => {
      const item = state.items.find((entry) => entry.cartItemId === action.payload || entry._id === action.payload);
      if (item) item.selected = !item.selected;
      state.selectedAll = state.items.length > 0 && state.items.every((entry) => entry.selected);
    },
    toggleSelectAll: (state) => {
      state.selectedAll = !state.selectedAll;
      state.items = state.items.map((item) => ({ ...item, selected: state.selectedAll }));
    },
    updateQuantity: (state, action: PayloadAction<{ id: string; quantity: number }>) => {
      const item = state.items.find(
        (entry) => entry.cartItemId === action.payload.id || entry._id === action.payload.id
      );
      if (item && Number.isInteger(action.payload.quantity) && action.payload.quantity > 0) {
        item.quantity = action.payload.quantity;
      }
      state.totalPrice = state.items.reduce((sum, entry) => sum + entry.price * entry.quantity, 0);
    },
    clearCart: (state) => {
      state.items = [];
      state.totalPrice = 0;
      state.selectedAll = false;
    },
  },
});

export const {
  hydrateCart,
  addToCart,
  removeFromCart,
  clearCart,
  increaseQuantity,
  decreaseQuantity,
  updateQuantity,
  toggleSelectItem,
  toggleSelectAll,
} = cartSlice.actions;
export default cartSlice.reducer;
