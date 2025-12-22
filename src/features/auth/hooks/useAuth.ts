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
            } catch (error) {
                // Se validação falhar, remove token e retorna null
                localStorage.removeItem('accessToken');
                return null;
            }
        },
        retry: false, // Não tenta novamente se falhar
        staleTime: 5 * 60 * 1000, // 5 minutos
    });
};

export const useLogin = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (credentials: LoginCredentials) => {
            const response = await authApi.login(credentials);
            if (response.token) {
                localStorage.setItem('accessToken', response.token);
            }
            return response;
        },
        // onSuccess: (data) => {
        //     // ✅ Atualiza o cache com os dados do usuário
        //     queryClient.setQueryData(['currentUser'], data.user);
        // },
        // onError: (error) => {
        //     // ✅ Remove token e limpa cache em caso de erro
        //     localStorage.removeItem('accessToken');
        //     localStorage.removeItem('refreshToken');
        //     queryClient.setQueryData(['currentUser'], null);
        //     console.error('Login error:', error);
        // }
        onSuccess: (data) => {
            // ✅ Agora data tem { accessToken, refreshToken, user }
            if (data.user) {
                const decoded = decodeToken(data.token);
                queryClient.setQueryData(['currentUser'], {
                    ...data.user,
                    roles: decoded?.groups || []
                });
            } else {
                // Se não veio user, força revalidação
                queryClient.invalidateQueries({ queryKey: ['currentUser'] });
            }
        },
        onError: (error) => {
            localStorage.removeItem('accessToken');
            localStorage.removeItem('refreshToken');
            queryClient.setQueryData(['currentUser'], null);
            console.error('Login error:', error);
        }
    });
};

export const useSignup = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (credentials: SignupCredentials) => {
            const response = await authApi.signup(credentials);
            if (response.token) {
                localStorage.setItem('accessToken', response.token);
            }
            return response;
        },
        onSuccess: (data) => {
            // ✅ Atualiza o cache com os dados do usuário
            queryClient.setQueryData(['currentUser'], data.user);
        },
        onError: (error) => {
            // ✅ Remove token e limpa cache em caso de erro
            localStorage.removeItem('accessToken');
            localStorage.removeItem('refreshToken');
            queryClient.setQueryData(['currentUser'], null);
            console.error('Signup error:', error);
        }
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
            queryClient.clear(); // Limpa todo o cache
        },
    });
};