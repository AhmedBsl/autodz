import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const vehicleAPI = {
  lookup: async (registrationNumber) => {
    const response = await api.post('/vehicle/lookup', {
      registrationNumber: registrationNumber.trim(),
    });
    return response.data;
  },

  getReport: async (reportId) => {
    const response = await api.get(`/vehicle/report/${reportId}`);
    return response.data;
  },

  downloadPDF: async (reportId) => {
    const response = await api.get(`/vehicle/report/${reportId}/pdf`, {
      responseType: 'blob',
    });
    return response.data;
  },
};
