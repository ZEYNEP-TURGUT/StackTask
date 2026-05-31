import axios from 'axios';

const API_BASE_URL = '/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface RegisterData {
  name: string;
  email: string;
  password: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface AuthResponse {
  userId: number;
  name: string;
  email: string;
  message: string;
  success: boolean;
}

export const authService = {
  register: async (data: RegisterData): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>('/auth/register', data);
    return response.data;
  },

  login: async (data: LoginData): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>('/auth/login', data);
    return response.data;
  },
};

// LocalStorage için helper functions
export const authStorage = {
  getCurrentUser: (): AuthResponse | null => {
    const userStr = localStorage.getItem('currentUser');
    if (!userStr) return null;
    try {
      return JSON.parse(userStr);
    } catch {
      return null;
    }
  },

  setCurrentUser: (user: AuthResponse): void => {
    localStorage.setItem('currentUser', JSON.stringify(user));
  },

  clearCurrentUser: (): void => {
    localStorage.removeItem('currentUser');
  },

  isAuthenticated: (): boolean => {
    return authStorage.getCurrentUser() !== null;
  },
};

