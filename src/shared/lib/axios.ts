import axios from 'axios';
import { authApi } from '@/features/auth/api/auth.service';
import { env } from "@/shared/config/env.ts";

export const api = axios.create({
    baseURL: env.apiUrl,
});

let isRefreshing = false;
let failedQueue: any[] = [];

const processQueue = (error: any, token: string | null = null) => {
    failedQueue.forEach(prom => {
        if (error) {
            prom.reject(error);
        } else {
            prom.resolve(token);
        }
    });
    failedQueue = [];
};

// Request interceptor: adiciona token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('accessToken');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Response interceptor: refresh automático
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        // ✅ CRITICAL FIX: Não tenta refresh em rotas de autenticação
        const isAuthRoute = originalRequest.url?.includes('/auth/login') ||
            originalRequest.url?.includes('/auth/signup') ||
            originalRequest.url?.includes('/auth/refresh');

        // ✅ Se for rota de auth, apenas retorna o erro sem interceptar
        if (isAuthRoute) {
            return Promise.reject(error);
        }

        // Se erro 401 e não é retry e não é rota de auth
        if (error.response?.status === 401 && !originalRequest._retry) {
            if (isRefreshing) {
                // Aguarda o refresh em andamento
                return new Promise((resolve, reject) => {
                    failedQueue.push({ resolve, reject });
                }).then(token => {
                    originalRequest.headers.Authorization = `Bearer ${token}`;
                    return api(originalRequest);
                }).catch(err => Promise.reject(err));
            }

            originalRequest._retry = true;
            isRefreshing = true;

            try {
                const newToken = await authApi.refreshAccessToken();
                processQueue(null, newToken);
                originalRequest.headers.Authorization = `Bearer ${newToken}`;
                return api(originalRequest);
            } catch (refreshError) {
                processQueue(refreshError, null);
                // ✅ Limpa storage mas NÃO faz redirect aqui
                // Deixa o AuthContext/Router lidar com isso
                localStorage.removeItem('accessToken');
                localStorage.removeItem('refreshToken');

                // ✅ Apenas dispara um evento customizado
                window.dispatchEvent(new Event('auth:logout'));

                return Promise.reject(refreshError);
            } finally {
                isRefreshing = false;
            }
        }

        return Promise.reject(error);
    }
);