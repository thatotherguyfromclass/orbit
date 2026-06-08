import { create } from "zustand";
import { api } from "../config/api";
import toast from "react-hot-toast";

export const useAuthStore = create((set) => ({
  user: null,
  loading: true,

  login: async (data) => {
    try {
      const res = await api.post("/api/auth/login", data);

      set({ user: res.data.user });

      toast.success(res.data.message);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Login failed"
      );

      throw error;
    }
  },

  register: async (data) => {
    try {
      const res = await api.post("/api/auth/register", data);

      set({ user: res.data.user });

      toast.success(res.data.message);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Registration failed"
      );

      throw error;
    }
  },

  logout: async () => {
    try {
      const res = await api.post("/api/auth/logout");

      set({ user: null });

      toast.success(res.data.message);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Logout failed"
      );

      throw error;
    }
  },

  fetchUser: async () => {
    try {
      const res = await api.get("/api/auth/me");

      set({
        user: res.data.user,
        loading: false,
      });
    } catch {
      set({
        user: null,
        loading: false,
      });
    }
  },
}));