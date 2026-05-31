import axios from 'axios';
import { Task, TaskFilter, TaskFormData } from '../types/task';
import { authStorage } from './authService';

// Vite proxy kullanarak backend'e bağlanıyoruz
const API_BASE_URL = '/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Helper function to get current user ID
const getUserId = (): number => {
  const user = authStorage.getCurrentUser();
  if (!user || !user.userId) {
    throw new Error('User not authenticated');
  }
  return user.userId;
};

export const taskService = {
  getAllTasks: async (): Promise<Task[]> => {
    const userId = getUserId();
    const response = await apiClient.get<Task[]>(`/tasks?userId=${userId}`);
    return response.data;
  },

  getFilteredTasks: async (filter: TaskFilter): Promise<Task[]> => {
    const userId = getUserId();
    const params = new URLSearchParams();
    params.append('userId', userId.toString());
    if (filter.status) params.append('status', filter.status);
    if (filter.category) params.append('category', filter.category);
    
    const response = await apiClient.get<Task[]>(`/tasks?${params.toString()}`);
    return response.data;
  },

  getTaskById: async (id: number): Promise<Task> => {
    const userId = getUserId();
    const response = await apiClient.get<Task>(`/tasks/${id}?userId=${userId}`);
    return response.data;
  },

  createTask: async (taskData: TaskFormData): Promise<Task> => {
    const userId = getUserId();
    const response = await apiClient.post<Task>(`/tasks?userId=${userId}`, taskData);
    return response.data;
  },

  updateTask: async (id: number, taskData: Partial<TaskFormData>): Promise<Task> => {
    const userId = getUserId();
    const response = await apiClient.put<Task>(`/tasks/${id}?userId=${userId}`, taskData);
    return response.data;
  },

  updateTaskStatus: async (id: number, status: string): Promise<Task> => {
    const userId = getUserId();
    const response = await apiClient.patch<Task>(`/tasks/${id}/status?status=${status}&userId=${userId}`);
    return response.data;
  },

  deleteTask: async (id: number): Promise<void> => {
    const userId = getUserId();
    await apiClient.delete(`/tasks/${id}?userId=${userId}`);
  },

  getTaskStatistics: async (userId?: number): Promise<any> => {
    const currentUserId = userId || getUserId();
    const response = await apiClient.get(`/tasks/stats?userId=${currentUserId}`);
    return response.data;
  },
};
