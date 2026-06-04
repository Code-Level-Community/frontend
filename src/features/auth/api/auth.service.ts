import { env } from '@/shared/config/env';
import { api } from '@/shared/lib/axios';
import { mockAuthApi } from './auth.mock';

// ── Types matching backend DTOs ──────────────────────────────────────────────

export type LoginResponse = {
    accessToken: string;
    refreshToken: string;
    expiresIn: number;
}

export type SignupResponse = {
    id: string;
    username: string;
    email: string;
    fullName: string;
}

export type User = {
    id: string;
    username: string;
    fullName: string;
    email: string;
    roles: string[];
}

export type AuthMeResponse = {
    success: boolean;
    user?: User;
}

export type LoginCredentials = {
    username: string;
    password: string;
}

export type SignupCredentials = {
    fullName: string;
    email: string;
    password: string;
}

// ── Real API implementation ──────────────────────────────────────────────────

const realAuthApi = {
    async login(credentials: LoginCredentials): Promise<LoginResponse> {
        const response = await api.post('/auth/login', credentials);
        const { accessToken, refreshToken } = response.data as LoginResponse;
        localStorage.setItem('accessToken', accessToken);
        localStorage.setItem('refreshToken', refreshToken);
        return response.data;
    },

    async refreshAccessToken(): Promise<string> {
        const refreshToken = localStorage.getItem('refreshToken');
        if (!refreshToken) throw new Error('No refresh token');
        const response = await api.post('/auth/refresh', { refreshToken });
        const { accessToken } = response.data as LoginResponse;
        localStorage.setItem('accessToken', accessToken);
        return accessToken;
    },

    async signup(credentials: SignupCredentials): Promise<SignupResponse> {
        const response = await api.post('/auth/signup', credentials);
        return response.data;
    },

    async validateToken(): Promise<AuthMeResponse> {
        const response = await api.get('/auth/me');
        return response.data;
    },

    async logout(): Promise<void> {
        try {
            await api.post('/auth/logout');
        } catch (error: any) {
            console.debug('Logout request failed:', error);
        } finally {
            localStorage.clear();
            sessionStorage.clear();
        }
    },
};

// ── Export: real or mock depending on VITE_USE_MOCK ─────────────────────────

export const authApi = env.useMock ? mockAuthApi : realAuthApi;
