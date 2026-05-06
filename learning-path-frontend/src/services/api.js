import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Attach JWT token to every request automatically
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('pathwise_token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Auth API
export const authAPI = {
    register: (data) => api.post('/api/auth/register', data),
    login: (data) => api.post('/api/auth/login', data),
};

// Profile API
export const profileAPI = {
    create: (data) => api.post('/api/profile', data),
    get: (id) => api.get(`/api/profile/${id}`),
    update: (id, data) => api.put(`/api/profile/${id}`, data),
};

// Curriculum API
export const curriculumAPI = {
    generate: (profileId) => api.post('/api/curriculum/generate', { profile_id: profileId }),
    get: (id) => api.get(`/api/curriculum/${id}`),
    update: (id, data) => api.put(`/api/curriculum/${id}`, data),
};

// Progress API
export const progressAPI = {
    markTopicComplete: (curriculumId, phaseNumber, topicIndex, completed) =>
        api.put(`/api/progress/topic/${curriculumId}/${phaseNumber}/${topicIndex}?completed=${completed}`),
    getStats: (curriculumId) => api.get(`/api/progress/${curriculumId}`),
};

export default api;
