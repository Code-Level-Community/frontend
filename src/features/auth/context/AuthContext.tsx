import {createContext, useContext, useEffect, useState} from 'react';
import type { ReactNode } from 'react';
import { useCurrentUser, useLogin, useSignup, useLogout } from '../hooks/useAuth';
import {getUserRoles} from "@/shared/lib/jwt.ts";

interface AuthContextType {
    user: { id?: string; username: string; email?: string; roles: string[] } | null;
    isLoading: boolean;
    isAuthenticated: boolean;
    roles: string[];
    hasRole: (role: string) => boolean;
    hasAnyRole: (roles: string[]) => boolean;
    login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
    signup: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const { data: user, isLoading, isError } = useCurrentUser();
    const [roles, setRoles] = useState<string[]>([]);
    const loginMutation = useLogin();
    const signupMutation = useSignup();
    const logoutMutation = useLogout();

    useEffect(() => {
        const handleAuthLogout = () => {
            logoutMutation.mutate();
        };

        window.addEventListener('auth:logout', handleAuthLogout);
        return () => window.removeEventListener('auth:logout', handleAuthLogout);
    }, [logoutMutation]);

    useEffect(() => {
        // ✅ Se não há usuário, limpa roles
        if (!user) {
            setRoles([]);
            return;
        }

        // ✅ Se user foi carregado, usa essas roles
        if (user?.roles) {
            const userRoles = Array.isArray(user.roles) ? user.roles : String(user.roles).split(',');
            setRoles(userRoles);
        } else {
            // Fallback: tenta pegar roles do JWT
            const jwtRoles = getUserRoles();
            setRoles(jwtRoles);
        }
    }, [user, isLoading, isError]);

    const login = async (username: string, password: string) => {
        try {
            const result = await loginMutation.mutateAsync({ username, password });
            return { success: true };
        } catch (error: any) {
            const errorMessage = error?.response?.data?.error || error?.message || 'Erro ao fazer login';
            return { success: false, error: errorMessage };
        }
    };

    const signup = async (name: string, email: string, password: string) => {
        try {
            const result = await signupMutation.mutateAsync({ name, email, password });
            return { success: true };
        } catch (error: any) {
            const errorMessage = error?.response?.data?.error || error?.message || 'Erro ao criar conta';
            return { success: false, error: errorMessage };
        }
    };

    const logout = async () => {
        await logoutMutation.mutateAsync();
        setRoles([]);
    };

    const hasRole = (role: string) => roles.includes(role);
    const hasAnyRole = (checkRoles: string[]) =>
        checkRoles.some(role => roles.includes(role));

    const contextValue = {
        user: user ?? null,
        isLoading,
        isAuthenticated: !!user && !isError,
        roles,
        hasRole,
        hasAnyRole,
        login,
        signup,
        logout,
    };

    return (
        <AuthContext.Provider value={contextValue}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};