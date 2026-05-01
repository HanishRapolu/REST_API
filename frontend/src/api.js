const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

const request = async (endpoint, options = {}) => {
  const token = localStorage.getItem('accessToken');
  
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    ...options
  };

  const response = await fetch(`${API_URL}${endpoint}`, config);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Request failed');
  }

  return data;
};

export const api = {
  auth: {
    register: (credentials) => request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(credentials)
    }),
    login: (credentials) => request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials)
    }),
    getProfile: () => request('/auth/profile')
  },
  products: {
    getAll: (params = {}) => {
      const query = new URLSearchParams(params).toString();
      return request(`/products${query ? '?' + query : ''}`);
    },
    getOne: (id) => request(`/products/${id}`),
    create: (data) => request('/products', {
      method: 'POST',
      body: JSON.stringify(data)
    }),
    update: (id, data) => request(`/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    }),
    delete: (id) => request(`/products/${id}`, {
      method: 'DELETE'
    })
  }
};
