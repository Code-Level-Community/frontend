import { api } from '@/shared/lib/axios';

export type User = {
    id: string;
    name: string;
    email: string;
    roles: string[];
    avatar?: string;
    createdAt: string;
}

export type AuthResponse = {
    success: boolean;
    user?: User;
    token?: string;
    error?: string;
}

export type AuthMeResponse = {
    success: boolean;
    user?: { id: string; username: string; email: string; roles: string[] };
}

export type LoginCredentials = {
    username: string;
    password: string;
}

export type SignupCredentials = {
    name: string;
    email: string;
    password: string;
}

export const authApi = {
    async login(credentials: LoginCredentials): Promise<AuthResponse> {
        try {
            const response = await api.post('/auth/login', credentials);
            const { accessToken, refreshToken, user } = response.data;
            // AccessToken: 15 minutos (localStorage)
            localStorage.setItem('accessToken', accessToken);

            // RefreshToken: 7 dias (localStorage - ou cookie se preferir híbrido)
            localStorage.setItem('refreshToken', refreshToken);
            return response.data;
        } catch (error: any) {
            // Lança o erro para ser tratado pelo React Query
            throw error;
        }
    },

    async refreshAccessToken(): Promise<string> {
        const refreshToken = localStorage.getItem('refreshToken');
        if (!refreshToken) throw new Error('No refresh token');

        const response = await api.post('/auth/refresh', { refreshToken });
        const { accessToken } = response.data;

        localStorage.setItem('accessToken', accessToken);
        return accessToken;
    },

    async signup(credentials: SignupCredentials): Promise<AuthResponse> {
        try {
            const response = await api.post('/auth/signup', credentials);
            return response.data;
        } catch (error: any) {
            // Lança o erro para ser tratado pelo React Query
            throw error;
        }
    },

    async validateToken(): Promise<AuthMeResponse> {
        try {
            const response = await api.get('/auth/me', );
            return response.data;
        } catch (error: any) {
            // Lança o erro para ser tratado pelo React Query
            throw error;
        }
    },

    async logout(): Promise<void> {
        try {
            await api.post('/auth/logout');
        } catch (error: any) {
            // Mesmo que falhe no backend, remove o token localmente
            console.debug('Logout request failed:', error);
        } finally {
            localStorage.clear();
            sessionStorage.clear();
        }
    },
};