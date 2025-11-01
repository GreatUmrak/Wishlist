import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001';

export const api = axios.create({
    baseURL: API_BASE_URL,
    withCredentials: true,
    timeout: 15000,
});

// Request interceptor
api.interceptors.request.use(
    (config) => {
        console.log(`🚀 ${config.method?.toUpperCase()} to ${config.url}`);

        // Добавляем токен из localStorage если есть
        const token = localStorage.getItem('accessToken');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
            console.log('🔑 Added Authorization header');
        }

        return config;
    },
    (error) => {
        console.error('❌ Request error:', error);
        return Promise.reject(error);
    }
);

// Response interceptor
api.interceptors.response.use(
    (response) => {
        console.log(`✅ ${response.status} from ${response.config.url}`);
        return response;
    },
    async (error) => {
        const originalRequest = error.config;

        console.error('💥 Response error:', {
            status: error.response?.status,
            url: originalRequest?.url,
            message: error.response?.data?.message || error.message
        });

        // Если 401 и это не запрос на обновление токена
        if (error.response?.status === 401 && !originalRequest._retry && originalRequest.url !== '/auth/refresh') {
            originalRequest._retry = true;

            try {
                console.log('🔄 Attempting token refresh...');
                await api.post('/auth/refresh');
                console.log('✅ Token refreshed, retrying original request');
                return api(originalRequest);
            } catch (refreshError) {
                console.error('❌ Token refresh failed, redirecting to login');
                localStorage.removeItem('accessToken');
                localStorage.removeItem('user');
                if (typeof window !== 'undefined') {
                    window.location.href = '/login';
                }
                return Promise.reject(refreshError);
            }
        }

        return Promise.reject(error);
    }
);