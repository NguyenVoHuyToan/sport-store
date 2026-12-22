import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import cartReducer from "./cartSlice";
import { apiSlice } from "./api/apiSlice";
import { logger } from "@/shared/lib/logger";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer,
    [apiSlice.reducerPath]: apiSlice.reducer,
  },
  // Adding the api middleware enables caching, validation, polling, and other useful features of RTK Query.
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(apiSlice.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

if (typeof window !== "undefined") {
  let previousItems = store.getState().cart.items;
  store.subscribe(() => {
    const items = store.getState().cart.items;
    if (items === previousItems) return;
    previousItems = items;

    try {
      window.localStorage.setItem("sport-store-cart", JSON.stringify(items));
    } catch (error) {
      logger.warn("Could not save the shopping cart to local storage.", { error });
    }
  });
}

// Optional, but required for refetchOnFocus/refetchOnReconnect behaviors
// setupListeners(store.dispatch)
