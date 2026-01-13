import apiClient from './axios';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  email_verified_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface UserResponse {
  user: User;
}

// Login API
export const login = async (credentials: LoginCredentials): Promise<AuthResponse> => {
  const response = await apiClient.post<AuthResponse>('/login', credentials);
  return response.data;
};

// Register API
export const register = async (data: RegisterData): Promise<AuthResponse> => {
  const response = await apiClient.post<AuthResponse>('/register', data);
  return response.data;
};

// Logout API
export const logout = async (): Promise<{ message: string }> => {
  const response = await apiClient.post<{ message: string }>('/logout');
  return response.data;
};

// Get current user API
export const getUser = async (): Promise<UserResponse> => {
  const response = await apiClient.get<UserResponse>('/user');
  return response.data;
};
