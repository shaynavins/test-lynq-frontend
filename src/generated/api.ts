/**
 * Generated SDK
 * Auto-generated from backend routes
 * DO NOT EDIT - regenerate with Lynq
 */

import * as React from 'react';

const API_URL = 'http://localhost:3001';

// Type definitions

export interface Users {
  id: string;
  email: string;
  name: string | null;
}

export interface Tasks {
  id: string;
  title: string;
  description: string | null;
  priority: string;
  due_date: string | null;
  status: string;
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

  async getUserss(): Promise<unknown> {
    return this.request('GET', '/userss');
  }

  async postUserss(data: unknown): Promise<unknown> {
    return this.request('POST', '/userss', data);
  }

  async getUserss(id: string): Promise<unknown> {
    return this.request('GET', `/userss/${id}`);
  }

  async putUserss(id: string, data: unknown): Promise<unknown> {
    return this.request('PUT', `/userss/${id}`, data);
  }

  async deleteUserss(id: string): Promise<void> {
    return this.request('DELETE', `/userss/${id}`);
  }

  async getTaskss(): Promise<unknown> {
    return this.request('GET', '/taskss');
  }

  async postTaskss(data: unknown): Promise<unknown> {
    return this.request('POST', '/taskss', data);
  }

  async getTaskss(id: string): Promise<unknown> {
    return this.request('GET', `/taskss/${id}`);
  }

  async putTaskss(id: string, data: unknown): Promise<unknown> {
    return this.request('PUT', `/taskss/${id}`, data);
  }

  async deleteTaskss(id: string): Promise<void> {
    return this.request('DELETE', `/taskss/${id}`);
  }

}

export const api = new APIClient(API_URL);
export default api;

// React hooks

export function useGetUserss() {
  const [data, setData] = React.useState<unknown>(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<Error | null>(null);

  const execute = async () => {
    setLoading(true);
    try {
      const result = await api.getUserss();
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

export function usePostUserss(data: unknown) {
  const [data, setData] = React.useState<unknown>(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<Error | null>(null);

  const execute = async () => {
    setLoading(true);
    try {
      const result = await api.postUserss(data);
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

export function useGetUserss(id: string) {
  const [data, setData] = React.useState<unknown>(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<Error | null>(null);

  const execute = async () => {
    setLoading(true);
    try {
      const result = await api.getUserss(id);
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

export function usePutUserss(id: string, data: unknown) {
  const [data, setData] = React.useState<unknown>(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<Error | null>(null);

  const execute = async () => {
    setLoading(true);
    try {
      const result = await api.putUserss(id, data);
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

export function useDeleteUserss(id: string) {
  const [data, setData] = React.useState<unknown>(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<Error | null>(null);

  const execute = async () => {
    setLoading(true);
    try {
      const result = await api.deleteUserss(id);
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

export function useGetTaskss() {
  const [data, setData] = React.useState<unknown>(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<Error | null>(null);

  const execute = async () => {
    setLoading(true);
    try {
      const result = await api.getTaskss();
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

export function usePostTaskss(data: unknown) {
  const [data, setData] = React.useState<unknown>(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<Error | null>(null);

  const execute = async () => {
    setLoading(true);
    try {
      const result = await api.postTaskss(data);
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

export function useGetTaskss(id: string) {
  const [data, setData] = React.useState<unknown>(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<Error | null>(null);

  const execute = async () => {
    setLoading(true);
    try {
      const result = await api.getTaskss(id);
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

export function usePutTaskss(id: string, data: unknown) {
  const [data, setData] = React.useState<unknown>(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<Error | null>(null);

  const execute = async () => {
    setLoading(true);
    try {
      const result = await api.putTaskss(id, data);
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

export function useDeleteTaskss(id: string) {
  const [data, setData] = React.useState<unknown>(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<Error | null>(null);

  const execute = async () => {
    setLoading(true);
    try {
      const result = await api.deleteTaskss(id);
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
