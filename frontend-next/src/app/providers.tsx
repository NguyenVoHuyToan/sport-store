"use client";

import React, { useEffect } from "react";
import { Provider, useDispatch } from "react-redux";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { store } from "../store";
import { AppDispatch } from "@/store";
import { hydrateCart } from "@/store/cartSlice";
import { hydrateAuth } from "@/store/authSlice";
import { User } from "@/shared/types/auth";
import { logger } from "@/shared/lib/logger";

function PersistedStateHydrator() {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    try {
      const savedCart = window.localStorage.getItem("sport-store-cart");
      dispatch(hydrateCart(savedCart ? JSON.parse(savedCart) : []));
    } catch (error) {
      logger.warn("Could not restore the saved shopping cart.", { error });
      dispatch(hydrateCart([]));
    }

    try {
      const savedUser = window.localStorage.getItem("user");
      const savedToken = window.localStorage.getItem("token");
      const parsedUser: unknown = savedUser ? JSON.parse(savedUser) : null;
      const candidate = parsedUser && typeof parsedUser === "object"
        ? parsedUser as Partial<User> & { id?: string }
        : null;
      const id = candidate?._id || candidate?.id;
      const user = candidate && id && typeof candidate.name === "string" && typeof candidate.email === "string"
        ? {
            _id: id,
            name: candidate.name,
            email: candidate.email,
            role: candidate.role === "admin" ? "admin" as const : "user" as const,
            avatar: candidate.avatar,
            address: candidate.address,
            phone: candidate.phone,
          }
        : null;
      dispatch(hydrateAuth({ user, token: savedToken }));
    } catch (error) {
      logger.warn("Could not restore the saved user session.", { error });
      dispatch(hydrateAuth({ user: null, token: null }));
    }
  }, [dispatch]);

  return null;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
       <PersistedStateHydrator />
       {children}
       <ToastContainer
         position="bottom-right"
         autoClose={3000}
         hideProgressBar={false}
         newestOnTop
         closeOnClick
         rtl={false}
         pauseOnFocusLoss
         draggable
         pauseOnHover
         theme="dark"
       />
    </Provider>
  );
}
