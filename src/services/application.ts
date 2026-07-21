import type { Application, DashboardStats } from '../types';
import apiClient from './api-client';


export interface ApplicationQueryParams {
  search?: string;
  status?: string;
  source?: string;
  sort?: string;
}

// Get All Applications (Supports Search & Filter)
export const getApplicationsAPI = async (params?: ApplicationQueryParams): Promise<Application[]> => {
  const response = await apiClient.get<Application[]>('/applications', { params });
  return response.data;
};

// Get Single Application by ID
export const getApplicationByIdAPI = async (id: string): Promise<Application> => {
  const response = await apiClient.get<Application>(`/applications/${id}`);
  return response.data;
};

// Create New Application
export const createApplicationAPI = async (data: Omit<Application, '_id' | 'userId'>): Promise<Application> => {
  const response = await apiClient.post<Application>('/applications', data);
  return response.data;
};

// Update Application
export const updateApplicationAPI = async (id: string, data: Partial<Application>): Promise<Application> => {
  const response = await apiClient.patch<Application>(`/applications/${id}`, data);
  return response.data;
};

// Delete Application
export const deleteApplicationAPI = async (id: string): Promise<{ message: string }> => {
  const response = await apiClient.delete<{ message: string }>(`/applications/${id}`);
  return response.data;
};

// Get Dashboard Stats
export const getDashboardStatsAPI = async (): Promise<DashboardStats> => {
  const response = await apiClient.get<DashboardStats>('/dashboard/stats');
  return response.data;
};