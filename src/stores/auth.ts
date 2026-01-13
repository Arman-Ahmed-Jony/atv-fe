import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { AxiosError } from 'axios';
import type { User } from '../api/auth';
import { login as loginApi, register as registerApi, logout as logoutApi, getUser as getUserApi } from '../api/auth';
import type { LoginCredentials, RegisterData } from '../api/auth';

interface ApiErrorResponse {
  message?: string;
}

export const useAuthStore = defineStore(
  'auth',
  () => {
    const token = ref<string | null>(null);
    const user = ref<User | null>(null);
    const loading = ref(false);
    const error = ref<string | null>(null);

    const isAuthenticated = computed(() => !!token.value && !!user.value);

    // Login action
    async function login(credentials: LoginCredentials) {
      loading.value = true;
      error.value = null;
      try {
        const response = await loginApi(credentials);
        token.value = response.token;
        user.value = response.user;
        // Store token in localStorage (pinia-plugin-persistedstate will handle this)
        localStorage.setItem('auth_token', response.token);
        return response;
      } catch (err) {
        const axiosError = err as AxiosError<ApiErrorResponse>;
        error.value = axiosError.response?.data?.message || 'Login failed';
        throw err;
      } finally {
        loading.value = false;
      }
    }

    // Register action
    async function register(data: RegisterData) {
      loading.value = true;
      error.value = null;
      try {
        const response = await registerApi(data);
        token.value = response.token;
        user.value = response.user;
        // Store token in localStorage
        localStorage.setItem('auth_token', response.token);
        return response;
      } catch (err) {
        const axiosError = err as AxiosError<ApiErrorResponse>;
        error.value = axiosError.response?.data?.message || 'Registration failed';
        throw err;
      } finally {
        loading.value = false;
      }
    }

    // Logout action
    async function logout() {
      loading.value = true;
      error.value = null;
      try {
        await logoutApi();
        token.value = null;
        user.value = null;
        localStorage.removeItem('auth_token');
      } catch (err) {
        const axiosError = err as AxiosError<ApiErrorResponse>;
        error.value = axiosError.response?.data?.message || 'Logout failed';
        throw err;
      } finally {
        loading.value = false;
      }
    }

    // Get current user
    async function fetchUser() {
      loading.value = true;
      error.value = null;
      try {
        const response = await getUserApi();
        user.value = response.user;
        return response;
      } catch (err) {
        const axiosError = err as AxiosError<ApiErrorResponse>;
        error.value = axiosError.response?.data?.message || 'Failed to fetch user';
        throw err;
      } finally {
        loading.value = false;
      }
    }

    // Initialize auth from localStorage
    function initAuth() {
      const storedToken = localStorage.getItem('auth_token');
      if (storedToken) {
        token.value = storedToken;
        // Fetch user data if token exists
        fetchUser().catch(() => {
          // If fetch fails, clear token
          token.value = null;
          localStorage.removeItem('auth_token');
        });
      }
    }

    return {
      token,
      user,
      loading,
      error,
      isAuthenticated,
      login,
      register,
      logout,
      fetchUser,
      initAuth,
    };
  },
  {
    persist: {
      key: 'auth-store',
      storage: localStorage,
      paths: ['token', 'user'],
    },
  }
);
