import type { LoginCredentials, LoginResponse, SignupCredentials, SignupResponse, AuthMeResponse } from './auth.service';
import { isPasswordStrong } from '@/features/auth/utils/passwordStrength';

// ── Mock users (same credentials shown in the login UI) ──────────────────────

type MockUser = {
    id: string;
    username: string;
    fullName: string;
    email: string;
    roles: string[];
    password: string;
};

const MOCK_USERS: Record<string, MockUser> = {
    admin: {
        id: '00000000-0000-0000-0000-000000000001',
        username: 'admin',
        fullName: 'Admin',
        email: 'admin@codelevel.com',
        roles: ['ROLE_ADMIN'],
        password: 'admin',
    },
    user: {
        id: '00000000-0000-0000-0000-000000000002',
        username: 'user',
        fullName: 'Usuário',
        email: 'user@codelevel.com',
        roles: ['ROLE_USER'],
        password: 'user',
    },
    instructor: {
        id: '00000000-0000-0000-0000-000000000003',
        username: 'instructor',
        fullName: 'Instrutor',
        email: 'instructor@codelevel.com',
        roles: ['ROLE_INSTRUCTOR'],
        password: 'instructor',
    },
};

// ── JWT helper — produces a base64url token that jwtDecode can parse ─────────

function base64url(obj: object): string {
    return btoa(JSON.stringify(obj))
        .replace(/=/g, '')
        .replace(/\+/g, '-')
        .replace(/\//g, '_');
}

function makeMockJwt(upn: string, groups: string[]): string {
    const now = Math.floor(Date.now() / 1000);
    const header  = base64url({ alg: 'none', typ: 'JWT' });
    const payload = base64url({ upn, groups, iat: now, exp: now + 900 });
    return `${header}.${payload}.mock`;
}

// ── localStorage keys ────────────────────────────────────────────────────────

const MOCK_USER_KEY = 'mockUser';

// ── Mock service ─────────────────────────────────────────────────────────────

export const mockAuthApi = {
    async login(credentials: LoginCredentials): Promise<LoginResponse> {
        const found = MOCK_USERS[credentials.username];

        if (!found || found.password !== credentials.password) {
            const error: any = new Error('Credenciais inválidas');
            error.response = { status: 401, data: { error: 'Username ou senha incorretos' } };
            throw error;
        }

        const accessToken  = makeMockJwt(found.username, found.roles);
        const refreshToken = makeMockJwt(found.username + '_refresh', found.roles);

        localStorage.setItem('accessToken', accessToken);
        localStorage.setItem('refreshToken', refreshToken);
        localStorage.setItem(MOCK_USER_KEY, JSON.stringify(found));

        return { accessToken, refreshToken, expiresIn: 900 };
    },

    async refreshAccessToken(): Promise<string> {
        const raw = localStorage.getItem(MOCK_USER_KEY);
        if (!raw) throw new Error('No mock user');
        const user: MockUser = JSON.parse(raw);
        const accessToken = makeMockJwt(user.username, user.roles);
        localStorage.setItem('accessToken', accessToken);
        return accessToken;
    },

    async signup(credentials: SignupCredentials): Promise<SignupResponse> {
        if (!isPasswordStrong(credentials.password)) {
            const error: any = new Error('Senha fraca');
            error.response = { status: 422, data: { error: 'A senha não atende os requisitos de segurança' } };
            throw error;
        }
        const username = credentials.email.split('@')[0].replace(/[^a-z0-9]/gi, '').toLowerCase();
        const newUser: MockUser = {
            id: crypto.randomUUID(),
            username,
            fullName: credentials.fullName,
            email: credentials.email,
            roles: ['ROLE_USER'],
            password: credentials.password,
        };

        MOCK_USERS[username] = newUser;

        return {
            id: newUser.id,
            username: newUser.username,
            email: newUser.email,
            fullName: newUser.fullName,
        };
    },

    async validateToken(): Promise<AuthMeResponse> {
        const raw = localStorage.getItem(MOCK_USER_KEY);
        if (!raw) return { success: false };
        const user: MockUser = JSON.parse(raw);
        return {
            success: true,
            user: {
                id: user.id,
                username: user.username,
                fullName: user.fullName,
                email: user.email,
                roles: user.roles,
            },
        };
    },

    async logout(): Promise<void> {
        localStorage.clear();
        sessionStorage.clear();
    },
};
