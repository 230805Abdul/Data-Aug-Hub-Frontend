import api from './api';

const augmentationService = {
  // Get available augmentation techniques (no auth required)
  getTechniques: async () => {
    const response = await api.get('/augmentations/techniques');
    return response.data;
  },

  // Get user's augmentations
  getMyAugmentations: async (params = {}) => {
    const response = await api.get('/augmentations', { params });
    return response.data;
  },

  // Get single augmentation
  getAugmentation: async (id) => {
    const response = await api.get(`/augmentations/${id}`);
    return response.data;
  },

  // Create augmentation with techniques
  // data = { name, description, datasetId, techniques: [{ techniqueId, parameters }] }
  createAugmentation: async (data) => {
    const response = await api.post('/augmentations', data);
    return response.data;
  },

  // Get augmentation progress
  getAugmentationProgress: async (id) => {
    const response = await api.get(`/augmentations/${id}/progress`);
    return response.data;
  },

  // Download augmented dataset
  downloadAugmentedDataset: async (id) => {
    const response = await api.get(`/augmentations/${id}/download`, {
      responseType: 'blob',
    });
    return response.data;
  },

  // Delete augmentation
  deleteAugmentation: async (id) => {
    const response = await api.delete(`/augmentations/${id}`);
    return response.data;
  },
};

export default augmentationService;
