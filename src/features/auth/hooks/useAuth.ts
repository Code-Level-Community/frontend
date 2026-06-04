import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { authApi } from '../api/auth.service';
import type { LoginCredentials, SignupCredentials } from '../api/auth.service';
import { decodeToken } from '@/shared/lib/jwt';

export const AUTH_QUERY_KEY = ['auth', 'user', 'currentUser'];

export const useCurrentUser = () => {
    return useQuery({
        queryKey: ['currentUser'],
        queryFn: async () => {
            const token = localStorage.getItem('accessToken');
            if (!token) return null;

            const decoded = decodeToken(token);
            if (!decoded) {
                localStorage.removeItem('accessToken');
                return null;
            }

            try {
                const response = await authApi.validateToken();
                return {
                    ...response.user,
                    roles: decoded.groups,
                };
            } catch {
                localStorage.removeItem('accessToken');
                return null;
            }
        },
        retry: false,
        staleTime: 5 * 60 * 1000,
    });
};

export const useLogin = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (credentials: LoginCredentials) => authApi.login(credentials),
        onSuccess: () => {
            // authApi.login() already stored tokens; trigger /auth/me revalidation
            queryClient.invalidateQueries({ queryKey: ['currentUser'] });
        },
        onError: () => {
            localStorage.removeItem('accessToken');
            localStorage.removeItem('refreshToken');
            queryClient.setQueryData(['currentUser'], null);
        },
    });
};

export const useSignup = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (credentials: SignupCredentials) => {
            const signupData = await authApi.signup(credentials);
            // Auto-login after signup using the username the backend assigned
            await authApi.login({ username: signupData.username, password: credentials.password });
            return signupData;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['currentUser'] });
        },
        onError: () => {
            localStorage.removeItem('accessToken');
            localStorage.removeItem('refreshToken');
            queryClient.setQueryData(['currentUser'], null);
        },
    });
};

export const useLogout = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async () => {
            await authApi.logout();
            localStorage.removeItem('accessToken');
            localStorage.removeItem('refreshToken');
        },
        onSuccess: () => {
            queryClient.setQueryData(['currentUser'], null);
            queryClient.clear();
        },
    });
};
