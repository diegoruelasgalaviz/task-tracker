import {
  Project,
  Task,
  CreateProjectRequest,
  CreateTaskRequest,
  UpdateTaskRequest,
  TaskFilters,
  ApiResponse
} from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

class ApiClient {
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${API_BASE_URL}${endpoint}`;

    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || `HTTP error! status: ${response.status}`);
      }

      return data;
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Projects
  async getProjects(): Promise<Project[]> {
    const response = await this.request<Project[]>('/api/projects');
    if (!response.success || !response.data) {
      throw new Error(response.error || 'Failed to fetch projects');
    }
    return response.data;
  }

  async createProject(projectData: CreateProjectRequest): Promise<Project> {
    const response = await this.request<Project>('/api/projects', {
      method: 'POST',
      body: JSON.stringify(projectData),
    });
    if (!response.success || !response.data) {
      throw new Error(response.error || 'Failed to create project');
    }
    return response.data;
  }

  // Tasks
  async getTasks(filters?: TaskFilters): Promise<Task[]> {
    const params = new URLSearchParams();
    if (filters?.projectId) {
      params.append('projectId', filters.projectId.toString());
    }
    if (filters?.status) {
      params.append('status', filters.status);
    }

    const queryString = params.toString();
    const endpoint = `/api/tasks${queryString ? `?${queryString}` : ''}`;

    const response = await this.request<Task[]>(endpoint);
    if (!response.success || !response.data) {
      throw new Error(response.error || 'Failed to fetch tasks');
    }
    return response.data;
  }

  async createTask(taskData: CreateTaskRequest): Promise<Task> {
    const response = await this.request<Task>('/api/tasks', {
      method: 'POST',
      body: JSON.stringify(taskData),
    });
    if (!response.success || !response.data) {
      throw new Error(response.error || 'Failed to create task');
    }
    return response.data;
  }

  async updateTaskStatus(id: number, status: UpdateTaskRequest): Promise<Task> {
    const response = await this.request<Task>(`/api/tasks/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(status),
    });
    if (!response.success || !response.data) {
      throw new Error(response.error || 'Failed to update task status');
    }
    return response.data;
  }

  async deleteTask(id: number): Promise<void> {
    const response = await this.request<null>(`/api/tasks/${id}`, {
      method: 'DELETE',
    });
    if (!response.success) {
      throw new Error(response.error || 'Failed to delete task');
    }
  }
}

export const apiClient = new ApiClient();