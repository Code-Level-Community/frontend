import { jwtDecode } from 'jwt-decode';

interface JwtPayload {
    upn: string;  // username
    groups: string[];  // roles
    exp: number;
    iat: number;
}

export const decodeToken = (token: string): JwtPayload | null => {
    try {
        return jwtDecode<JwtPayload>(token);
    } catch (error) {
        console.error('Erro ao decodificar token:', error);
        return null;
    }
};

export const getUserRoles = (): string[] => {
    const token = localStorage.getItem('accessToken');
    if (!token) return [];

    const decoded = decodeToken(token);
    return decoded?.groups || [];
};

export const hasRole = (role: string): boolean => {
    return getUserRoles().includes(role);
};