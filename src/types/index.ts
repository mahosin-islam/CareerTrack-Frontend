// User Type
// src/types/index.ts
export interface User {
  id?: string;
  _id?: string;
  name: string;
  email: string;
}

// Application Status & Source Types
export type ApplicationStatus = 
  | 'Applied' 
  | 'Screening' 
  | 'Interview' 
  | 'Offer' 
  | 'Rejected';

export type JobSource = 'LinkedIn' | 'BDJobs' | 'Company Website' | 'Referral' | 'Other';

// Application Model Interface
export interface Application {
  _id: string;
  companyName: string;
  jobTitle: string;
  jobLocation?: string;
  salaryRange?: string;
  status: ApplicationStatus;
  source: JobSource;
  appliedDate: string;
  notes?: string;
  userId: string;
  createdAt?: string;
  updatedAt?: string;
}

// Dashboard Stats Interface
export interface DashboardStats {
  total: number;
  applied: number;
  screening: number;
  interview: number;
  offer: number;
  rejected: number;
}

// API Response Wrappers
export interface AuthResponse {
  user: User;
  token: string;
}