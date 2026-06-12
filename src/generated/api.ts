/**
 * Generated SDK
 * Auto-generated from backend routes
 * DO NOT EDIT - regenerate with Lynq
 */

import * as React from 'react';

const API_URL = 'http://localhost:3001';

// Type definitions

export interface User {
  id: number;
  email: string;
  password: string;
  name: string | null;
  createdAt: Date;
  updatedAt: Date;
  tasks: any;
}

export interface Task {
  id: number;
  title: string;
  description: string | null;
  status: string;
  priority: string;
  dueDate: Date | null;
  userId: number;
  user: any;
  createdAt: Date;
  updatedAt: Date;
}

// API client
class APIClient {
  private baseURL: string;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
  }

  private async request<T>(method: string, path: string, body?: unknown): Promise<T> {
    const response = await fetch(`${this.baseURL}${path}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
      },
      body: body ? JSON.stringify(body) : undefined,
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.statusText}`);
    }

    return response.json();
  }

  async getUsers(): Promise<unknown> {
    return this.request('GET', '/users');
  }

  async postUsers(data: unknown): Promise<unknown> {
    return this.request('POST', '/users', data);
  }

  async getUsers(id: string): Promise<unknown> {
    return this.request('GET', `/users/${id}`);
  }

  async putUsers(id: string, data: unknown): Promise<unknown> {
    return this.request('PUT', `/users/${id}`, data);
  }

  async deleteUsers(id: string): Promise<void> {
    return this.request('DELETE', `/users/${id}`);
  }

  async getTasks(): Promise<unknown> {
    return this.request('GET', '/tasks');
  }

  async postTasks(data: unknown): Promise<unknown> {
    return this.request('POST', '/tasks', data);
  }

  async getTasks(id: string): Promise<unknown> {
    return this.request('GET', `/tasks/${id}`);
  }

  async putTasks(id: string, data: unknown): Promise<unknown> {
    return this.request('PUT', `/tasks/${id}`, data);
  }

  async deleteTasks(id: string): Promise<void> {
    return this.request('DELETE', `/tasks/${id}`);
  }

}

export const api = new APIClient(API_URL);
export default api;

// React hooks

export function useGetUsers() {
  const [data, setData] = React.useState<unknown>(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<Error | null>(null);

  const execute = async () => {
    setLoading(true);
    try {
      const result = await api.getUsers();
      setData(result);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Unknown error'));
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, execute };
}

export function usePostUsers(data: unknown) {
  const [data, setData] = React.useState<unknown>(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<Error | null>(null);

  const execute = async () => {
    setLoading(true);
    try {
      const result = await api.postUsers(data);
      setData(result);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Unknown error'));
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, execute };
}

export function useGetUsers(id: string) {
  const [data, setData] = React.useState<unknown>(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<Error | null>(null);

  const execute = async () => {
    setLoading(true);
    try {
      const result = await api.getUsers(id);
      setData(result);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Unknown error'));
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, execute };
}

export function usePutUsers(id: string, data: unknown) {
  const [data, setData] = React.useState<unknown>(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<Error | null>(null);

  const execute = async () => {
    setLoading(true);
    try {
      const result = await api.putUsers(id, data);
      setData(result);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Unknown error'));
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, execute };
}

export function useDeleteUsers(id: string) {
  const [data, setData] = React.useState<unknown>(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<Error | null>(null);

  const execute = async () => {
    setLoading(true);
    try {
      const result = await api.deleteUsers(id);
      setData(result);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Unknown error'));
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, execute };
}

export function useGetTasks() {
  const [data, setData] = React.useState<unknown>(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<Error | null>(null);

  const execute = async () => {
    setLoading(true);
    try {
      const result = await api.getTasks();
      setData(result);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Unknown error'));
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, execute };
}

export function usePostTasks(data: unknown) {
  const [data, setData] = React.useState<unknown>(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<Error | null>(null);

  const execute = async () => {
    setLoading(true);
    try {
      const result = await api.postTasks(data);
      setData(result);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Unknown error'));
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, execute };
}

export function useGetTasks(id: string) {
  const [data, setData] = React.useState<unknown>(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<Error | null>(null);

  const execute = async () => {
    setLoading(true);
    try {
      const result = await api.getTasks(id);
      setData(result);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Unknown error'));
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, execute };
}

export function usePutTasks(id: string, data: unknown) {
  const [data, setData] = React.useState<unknown>(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<Error | null>(null);

  const execute = async () => {
    setLoading(true);
    try {
      const result = await api.putTasks(id, data);
      setData(result);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Unknown error'));
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, execute };
}

export function useDeleteTasks(id: string) {
  const [data, setData] = React.useState<unknown>(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<Error | null>(null);

  const execute = async () => {
    setLoading(true);
    try {
      const result = await api.deleteTasks(id);
      setData(result);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Unknown error'));
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, execute };
}
