import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";
import { User, AuthState } from "../shared/types/auth";
import { API_BASE_URL } from "@/shared/api/config";

interface LoginCredentials {
  email: string;
  password: string;
}

interface LoginResponse {
  user: User;
  token: string;
}

interface LoginError {
  msg?: string;
}

// Async thunk for login
export const login = createAsyncThunk<LoginResponse, LoginCredentials, { rejectValue: LoginError }>(
  "auth/login",
  async (userData, { rejectWithValue }) => {
    try {
      const response = await axios.post<LoginResponse>(`${API_BASE_URL}/auth/login`, userData);
      if (typeof window !== "undefined") {
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("user", JSON.stringify(response.data.user));
      }
      return response.data;
    } catch (error) {
      if (axios.isAxiosError<LoginError>(error)) {
        return rejectWithValue(error.response?.data || { msg: "Connection error" });
      }
      return rejectWithValue({ msg: "Connection error" });
    }
  }
);

const initialState: AuthState = {
  user: null,
  token: null,
  isLoading: false,
  isError: false,
  message: "",
  isHydrated: false,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    hydrateAuth: (state, action: PayloadAction<{ user: User | null; token: string | null }>) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isHydrated = true;
    },
    loginSuccess: (state, action: PayloadAction<{ user: User; token: string }>) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isLoading = false;
      state.isError = false;
    },
    updateAvatar: (state, action: PayloadAction<string>) => {
      if (state.user) {
        state.user.avatar = action.payload;
      }
    },
    logout: (state) => {
      if (typeof window !== "undefined") {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
      }
      state.user = null;
      state.token = null;
    },
    reset: (state) => {
      state.isLoading = false;
      state.isError = false;
      state.message = "";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
      })
      .addCase(login.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload?.msg || action.error.message || "Login failed";
      });
  },
});

export const { hydrateAuth, loginSuccess, updateAvatar, logout, reset } = authSlice.actions;
export default authSlice.reducer;
