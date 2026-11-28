import { create } from 'zustand';
import { axiosInstance } from '../libs/axios.js';

export const useAuthStore = create((set) => ({
  authUser: null,
  isLoggingUp: false,
  isLoggingOut: false,
  isCheckingAuth: true,
  authCheckError: null,

  checkAuth: async () => {
    set({ isCheckingAuth: true, authCheckError: null });

    try {
      const res = await axiosInstance.get('/api/auth/check-auth');
      set({ authUser: res.data });
    } catch (error) {
      if (error.response?.status === 401) {
        set({ authUser: null });
      } else {
        set({
          authCheckError:
            error.response?.data?.message || 'Unable to verify your session',
        });
      }
    } finally {
      set({ isCheckingAuth: false });
    }
  },

  login: async (role, email, password) => {
    set({ isLoggingUp: true });

    try {
      const res = await axiosInstance.post('/api/auth/login', {
        role,
        identity: email,
        password,
      });

      set({ authUser: res.data });
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Login failed');
    } finally {
      set({ isLoggingUp: false });
    }
  },

  logout: async () => {
    set({ isLoggingOut: true });

    try {
      await axiosInstance.post('/api/auth/logout');
      set({ authUser: null, authCheckError: null });
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Logout failed');
    } finally {
      set({ isLoggingOut: false });
    }
  },
}));
