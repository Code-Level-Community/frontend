import { api } from '@/shared/lib/axios';
import { env } from '@/shared/config/env';

// ── Types (reuses shape from auth) ───────────────────────────────────────────

export type UserSummary = {
    id: string;
    username: string;
    email: string;
    fullName: string;
}

// ── Mock data ─────────────────────────────────────────────────────────────────

const MOCK_USERS: UserSummary[] = [
    { id: '00000000-0000-0000-0000-000000000001', username: 'admin',      email: 'admin@codelevel.com',      fullName: 'Admin' },
    { id: '00000000-0000-0000-0000-000000000002', username: 'user',        email: 'user@codelevel.com',       fullName: 'Usuário' },
    { id: '00000000-0000-0000-0000-000000000003', username: 'instructor',  email: 'instructor@codelevel.com', fullName: 'Instrutor' },
];

// ── Real service ─────────────────────────────────────────────────────────────

const realUserService = {
    async getUsers(): Promise<UserSummary[]> {
        const res = await api.get('/user');
        return res.data;
    },

    async getUser(id: string): Promise<UserSummary> {
        const res = await api.get(`/user/${id}`);
        return res.data;
    },
};

const mockUserService = {
    async getUsers(): Promise<UserSummary[]> {
        return Promise.resolve(MOCK_USERS);
    },

    async getUser(id: string): Promise<UserSummary> {
        const found = MOCK_USERS.find(u => u.id === id);
        if (!found) throw new Error('User not found');
        return Promise.resolve(found);
    },
};

// ── Export ───────────────────────────────────────────────────────────────────

export const userService = env.useMock ? mockUserService : realUserService;
