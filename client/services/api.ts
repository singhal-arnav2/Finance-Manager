import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  timeout: 15000,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  register: async (name: string, email: string, password: string) => {
    const response = await api.post('/users/register', { name, email, password });
    return response.data;
  },
  login: async (email: string, password: string) => {
    const response = await api.post('/users/login', { email, password });
    return response.data;
  },
};

// export helpers to set/clear token from Auth flow
export function setToken(token: string) {
  if (token) {
    localStorage.setItem('token', token);
    api.defaults.headers.Authorization = `Bearer ${token}`;
  }
}
export function clearToken() {
  localStorage.removeItem('token');
  delete api.defaults.headers.Authorization;
}

// Profile API
export const profileAPI = {
  getAll: async () => {
    const response = await api.get('/profiles');
    return response.data;
  },
  create: async (profile_name: string, profile_type: 'personal' | 'business') => {
    const response = await api.post('/profiles', { profile_name, profile_type });
    return response.data;
  },
};

// Account API
export const accountAPI = {
  getByProfile: async (profileId: string) => {
    const response = await api.get(`/accounts/profile/${profileId}`);
    return response.data;
  },
  create: async (profile_id: string, name: string, balance: number) => {
    const response = await api.post('/accounts', { profile_id, name, balance });
    return response.data;
  },
  update: async (id: string, name: string, balance: number) => {
    const response = await api.put(`/accounts/${id}`, { name, balance });
    return response.data;
  },
  delete: async (id: string) => {
    const response = await api.delete(`/accounts/${id}`);
    return response.data;
  },
};

// Category API
export const categoryAPI = {
  getByProfile: async (profileId: string) => {
    const response = await api.get(`/categories/profile/${profileId}`);
    return response.data;
  },
  create: async (profile_id: string, name: string, parent_category_id?: string) => {
    const response = await api.post('/categories', { profile_id, name, parent_category_id });
    return response.data;
  },
  update: async (id: string, name: string) => {
    const response = await api.put(`/categories/${id}`, { name });
    return response.data;
  },
  delete: async (id: string) => {
    const response = await api.delete(`/categories/${id}`);
    return response.data;
  },
};

// Payment Method API
export const paymentMethodAPI = {
  getAll: async () => {
    const response = await api.get('/payment-methods');
    return response.data;
  },
  create: async (name: string, type: string, details?: string) => {
    const response = await api.post('/payment-methods', { type: name, details });
    return response.data;
  },
  update: async (id: string, name: string, type: string, details?: string) => {
    const response = await api.put(`/payment-methods/${id}`, { type: name, details });
    return response.data;
  },
  delete: async (id: string) => {
    const response = await api.delete(`/payment-methods/${id}`);
    return response.data;
  },
};

// Transaction API
export const transactionAPI = {
  getByAccount: async (accountId: string) => {
    const response = await api.get(`/transactions/account/${accountId}`);
    return response.data;
  },
  create: async (transaction: {
    account_id: string;
    category_id: string;
    payment_method_id: string;
    type: 'income' | 'expense';
    amount: number;
    description: string;
  }) => {
    const response = await api.post('/transactions', transaction);
    return response.data;
  },
  delete: async (id: string) => {
    const response = await api.delete(`/transactions/${id}`);
    return response.data;
  },
};

// Budget API
export const budgetAPI = {
  getByProfileAndMonth: async (profileId: string, year: number, month: number) => {
    const response = await api.get(`/budgets/profile/${profileId}/${year}/${month}`);
    return response.data;
  },
  create: async (profile_id: string, category_id: string, budget: number, month: number, year: number) => {
    const response = await api.post('/budgets', { profile_id, category_id, budget, month, year });
    return response.data;
  },
  update: async (id: string, budget: number) => {
    const response = await api.put(`/budgets/${id}`, { budget });
    return response.data;
  },
  delete: async (id: string) => {
    const response = await api.delete(`/budgets/${id}`);
    return response.data;
  },
};

// Recurring Transaction API
export const recurringTransactionAPI = {
  getByProfile: async (profileId: string) => {
    const response = await api.get(`/recurring-transactions/profile/${profileId}`);
    return response.data;
  },
  create: async (data: {
    profile_id: string;
    category_id: string;
    description: string;
    amount: number;
    frequency: string;
    end_date?: string;
  }) => {
    const response = await api.post('/recurring-transactions', data);
    return response.data;
  },
  update: async (id: string, data: any) => {
    const response = await api.put(`/recurring-transactions/${id}`, data);
    return response.data;
  },
  delete: async (id: string) => {
    const response = await api.delete(`/recurring-transactions/${id}`);
    return response.data;
  },
};

// Financial Goal API
export const goalAPI = {
  getByProfile: async (profileId: string) => {
    const response = await api.get(`/financial-goals/profile/${profileId}`);
    return response.data;
  },
  create: async (data: {
    profile_id: string;
    goal_name: string;
    target_amount: number;
    target_date?: string;
  }) => {
    const response = await api.post('/financial-goals', data);
    return response.data;
  },
  update: async (id: string, data: any) => {
    const response = await api.put(`/financial-goals/${id}`, data);
    return response.data;
  },
  delete: async (id: string) => {
    const response = await api.delete(`/financial-goals/${id}`);
    return response.data;
  },
};

// Investment API
export const investmentAPI = {
  getByProfile: async (profileId: string) => {
    const response = await api.get(`/investments/profile/${profileId}`);
    return response.data;
  },
  create: async (data: {
    profile_id: string;
    investment_name: string;
    investment_type: string;
  }) => {
    const response = await api.post('/investments', data);
    return response.data;
  },
  update: async (id: string, data: any) => {
    const response = await api.put(`/investments/${id}`, data);
    return response.data;
  },
  delete: async (id: string) => {
    const response = await api.delete(`/investments/${id}`);
    return response.data;
  },
};

// Investment Transaction API
export const investmentTransactionAPI = {
  getByInvestment: async (investmentId: string) => {
    const response = await api.get(`/investment-transactions/${investmentId}`);
    return response.data;
  },
  create: async (data: {
    investment_id: string;
    transaction_type: 'Buy' | 'Sell';
    quantity: number;
    price_per_unit: number;
    transaction_date: string;
  }) => {
    const response = await api.post('/investment-transactions', data);
    return response.data;
  },
};

// Client API
export const clientAPI = {
  getByProfile: async (profileId: string) => {
    const response = await api.get(`/clients/profile/${profileId}`);
    return response.data;
  },
  create: async (data: {
    profile_id: string;
    client_name: string;
    email?: string;
    address?: string;
    company?: string;
  }) => {
    const response = await api.post('/clients', data);
    return response.data;
  },
  update: async (id: string, data: any) => {
    const response = await api.put(`/clients/${id}`, data);
    return response.data;
  },
  delete: async (id: string) => {
    const response = await api.delete(`/clients/${id}`);
    return response.data;
  },
};

// Invoice API
export const invoiceAPI = {
  getByProfile: async (profileId: string) => {
    const response = await api.get(`/invoices/profile/${profileId}`);
    return response.data;
  },
  create: async (data: {
    client_id: string;
    profile_id: string;
    invoice_number: string;
    amount: number;
    issue_date: string;
    due_date: string;
    status: 'draft' | 'sent' | 'paid' | 'overdue' | 'void';
  }) => {
    const response = await api.post('/invoices', data);
    return response.data;
  },
  updateStatus: async (id: string, status: string) => {
    const response = await api.put(`/invoices/${id}`, { status });
    return response.data;
  },
  delete: async (id: string) => {
    const response = await api.delete(`/invoices/${id}`);
    return response.data;
  },
};

// Notification API
export const notificationAPI = {
  getAll: async () => {
    const response = await api.get('/notifications');
    return response.data;
  },
  markAsRead: async (id: string) => {
    const response = await api.put(`/notifications/${id}`);
    return response.data;
  },
  markAllAsRead: async () => {
    const response = await api.put('/notifications/mark-all-read');
    return response.data;
  },
  delete: async (id: string) => {
    const response = await api.delete(`/notifications/${id}`);
    return response.data;
  },
};

export default api;