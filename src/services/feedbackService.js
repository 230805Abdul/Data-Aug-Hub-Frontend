import api from './api';

const feedbackService = {
  // Submit feedback for augmentation
  submitFeedback: async (data) => {
    const response = await api.post('/feedback', data);
    return response.data;
  },

  // Get user's feedback
  getUserFeedback: async (params = {}) => {
    const response = await api.get('/feedback', { params });
    return response.data;
  },

  // Get feedback for specific augmentation
  getAugmentationFeedback: async (augmentationId) => {
    const response = await api.get(`/feedback/augmentation/${augmentationId}`);
    return response.data;
  },

  // Update feedback
  updateFeedback: async (id, data) => {
    const response = await api.put(`/feedback/${id}`, data);
    return response.data;
  },

  // Delete feedback
  deleteFeedback: async (id) => {
    const response = await api.delete(`/feedback/${id}`);
    return response.data;
  },
};

export default feedbackService;
