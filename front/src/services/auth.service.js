import api from './api';

const login = async (email, password) => {
  // Development bypass for testing
  if (email === 'test@test.com' && password === 'Testtest123') {
    console.log('Using development credentials');
    const mockUser = { name: 'Test User', email: email, role: 'Operator' };
    const mockToken = 'mock-jwt-token-dev';
    localStorage.setItem('token', mockToken);
    localStorage.setItem('user', JSON.stringify(mockUser));
    return { token: mockToken, user: mockUser };
  }

  try {
    const response = await api.post('/auth/login', {
      email,
      password,
    });
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    return response.data;
  } catch (error) {
    if (error.response && error.response.status === 404) {
         // Mock login for demo purposes if backend not available
         console.warn('Backend not reachable, using mock login');
         const mockUser = { name: 'Test User', email: email, role: 'Operator' };
         const mockToken = 'mock-jwt-token';
         localStorage.setItem('token', mockToken);
         localStorage.setItem('user', JSON.stringify(mockUser));
         return { token: mockToken, user: mockUser };
    }
    throw error;
  }
};

const register = async (userData) => {
  return api.post('/auth/register', userData);
};

const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

const getCurrentUser = () => {
  const userStr = localStorage.getItem('user');
  if (userStr) return JSON.parse(userStr);
  return null;
};

export default {
  login,
  register,
  logout,
  getCurrentUser,
};
