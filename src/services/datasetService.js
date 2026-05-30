import api from './api';

const datasetService = {
  // Get user's datasets
  getMyDatasets: async (params = {}) => {
    const response = await api.get('/datasets', { params });
    return response.data;
  },

  // Get public datasets (no auth required)
  getPublicDatasets: async (params = {}) => {
    const response = await api.get('/datasets/public', { params });
    return response.data;
  },

  // Get external datasets from Kaggle and UCI (no auth required)
  getExternalDatasets: async (params = {}) => {
    const response = await api.get('/datasets/external', { params });
    return response.data;
  },

  // Get single dataset
  getDataset: async (id) => {
    const response = await api.get(`/datasets/${id}`);
    return response.data;
  },

  // Upload dataset (ZIP file with metadata)
  uploadDataset: async (formData) => {
    const response = await api.post('/datasets', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Update dataset metadata
  updateDataset: async (id, data) => {
    const response = await api.put(`/datasets/${id}`, data);
    return response.data;
  },

  // Delete dataset
  deleteDataset: async (id) => {
    const response = await api.delete(`/datasets/${id}`);
    return response.data;
  },

  // Download dataset
  downloadDataset: async (id) => {
    const response = await api.get(`/datasets/${id}/download`, {
      responseType: 'blob',
    });
    return response.data;
  },
};

export default datasetService;
