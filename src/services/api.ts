// API Service for MongoDB Backend
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5174/api';

// Helper function for API calls
async function apiCall<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    ...options,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(error.error || `HTTP error! status: ${response.status}`);
  }

  return response.json();
}

// Project API
export const projectAPI = {
  getAll: (userId?: string, status?: string) => {
    const params = new URLSearchParams();
    if (userId) params.append('userId', userId);
    if (status) params.append('status', status);
    return apiCall<any[]>(`/projects?${params.toString()}`);
  },

  getById: (id: string) => apiCall<any>(`/projects/${id}`),

  create: (data: any) =>
    apiCall<any>('/projects', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  update: (id: string, data: any) =>
    apiCall<any>(`/projects/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  delete: (id: string) =>
    apiCall<any>(`/projects/${id}`, {
      method: 'DELETE',
    }),
};

// Task API
export const taskAPI = {
  getAll: (projectId?: string, status?: string, assignedTo?: string) => {
    const params = new URLSearchParams();
    if (projectId) params.append('projectId', projectId);
    if (status) params.append('status', status);
    if (assignedTo) params.append('assignedTo', assignedTo);
    return apiCall<any[]>(`/tasks?${params.toString()}`);
  },

  getById: (id: string) => apiCall<any>(`/tasks/${id}`),

  create: (data: any) =>
    apiCall<any>('/tasks', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  update: (id: string, data: any) =>
    apiCall<any>(`/tasks/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  bulkUpdate: (tasks: any[]) =>
    apiCall<any[]>('/tasks/bulk-update', {
      method: 'PATCH',
      body: JSON.stringify({ tasks }),
    }),

  delete: (id: string) =>
    apiCall<any>(`/tasks/${id}`, {
      method: 'DELETE',
    }),
};

// Comment API
export const commentAPI = {
  getAll: (taskId?: string, projectId?: string) => {
    const params = new URLSearchParams();
    if (taskId) params.append('taskId', taskId);
    if (projectId) params.append('projectId', projectId);
    return apiCall<any[]>(`/comments?${params.toString()}`);
  },

  create: (data: any) =>
    apiCall<any>('/comments', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  update: (id: string, content: string) =>
    apiCall<any>(`/comments/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ content }),
    }),

  delete: (id: string) =>
    apiCall<any>(`/comments/${id}`, {
      method: 'DELETE',
    }),
};

// Activity API
export const activityAPI = {
  getAll: (projectId?: string, taskId?: string, userId?: string, limit?: number) => {
    const params = new URLSearchParams();
    if (projectId) params.append('projectId', projectId);
    if (taskId) params.append('taskId', taskId);
    if (userId) params.append('userId', userId);
    if (limit) params.append('limit', limit.toString());
    return apiCall<any[]>(`/activities?${params.toString()}`);
  },

  getStats: (projectId?: string, userId?: string, startDate?: string, endDate?: string) => {
    const params = new URLSearchParams();
    if (projectId) params.append('projectId', projectId);
    if (userId) params.append('userId', userId);
    if (startDate) params.append('startDate', startDate);
    if (endDate) params.append('endDate', endDate);
    return apiCall<any[]>(`/activities/stats?${params.toString()}`);
  },
};

// Health check
export const healthCheck = () => apiCall<any>('/health');
