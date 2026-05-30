import api from './api';

const userService = {
  // Get user profile
  getProfile: async () => {
    const response = await api.get('/users/profile');
    return response.data;
  },

  // Update user profile
  updateProfile: async (data) => {
    const response = await api.put('/users/profile', data);
    return response.data;
  },

  // Get user dashboard with stats and recent activity
  getDashboard: async () => {
    const response = await api.get('/users/dashboard');
    return response.data;
  },
};

export default userService;
