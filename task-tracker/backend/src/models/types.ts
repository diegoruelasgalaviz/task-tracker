// Database entity types

export interface Project {
  id: number;
  name: string;
  createdAt: Date;
}

export interface Task {
  id: number;
  title: string;
  description?: string;
  status: 'todo' | 'in_progress' | 'done';
  projectId: number;
  assignee?: string;
  createdAt: Date;
  updatedAt: Date;
}

//  requests

export interface CreateProjectRequest {
  name: string;
}

export interface CreateTaskRequest {
  title: string;
  description?: string;
  status?: 'todo' | 'in_progress' | 'done';
  projectId: number;
  assignee?: string;
}

export interface UpdateTaskRequest {
  status: 'todo' | 'in_progress' | 'done';
}

export interface TaskFilters {
  projectId?: number;
  status?: 'todo' | 'in_progress' | 'done';
}

// API responses
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}