import { api } from '@/shared/lib/axios';
import { env } from '@/shared/config/env';
import { mockGamificationService } from './gamification.mock';

// ── Types ────────────────────────────────────────────────────────────────────

export type LevelResponse = {
    id: number;
    name: string;
    xpRequired: number;
    badgeIconUrl: string;
}

export type XpSummaryResponse = {
    userId: string;
    totalXp: number;
    currentLevel: LevelResponse;
}

export type StreakResponse = {
    userId: string;
    currentStreakDays: number;
    longestStreakDays: number;
    lastActivityDate: string | null;
    activeToday: boolean;
    freezeActive: boolean;
}

export type AchievementResponse = {
    id: number;
    name: string;
    slug: string;
    description: string;
    iconUrl: string;
    triggerType: string;
    triggerCriteria: string;
    xpReward: number;
    createdAt: string;
}

export type UserAchievementResponse = {
    id: number;
    userId: string;
    achievementId: number;
    unlockedAt: string;
    achievement?: AchievementResponse;
}

export type XpTransactionResponse = {
    id: number;
    userId: string;
    xpAmount: number;
    source: string;
    description: string;
    createdAt: string;
}

// ── Real service ─────────────────────────────────────────────────────────────

const realGamificationService = {
    async getMyXpSummary(userId: string): Promise<XpSummaryResponse> {
        const res = await api.get(`/gamification/xp/users/${userId}`);
        return res.data;
    },

    async getMyStreak(): Promise<StreakResponse | null> {
        const res = await api.get('/gamification/streaks/my');
        return res.status === 204 ? null : res.data;
    },

    async getMyAchievements(userId: string): Promise<UserAchievementResponse[]> {
        const res = await api.get(`/gamification/achievements/users/${userId}`);
        return res.data;
    },

    async getAllAchievements(): Promise<AchievementResponse[]> {
        const res = await api.get('/gamification/achievements');
        return res.data;
    },

    async getLevels(): Promise<LevelResponse[]> {
        const res = await api.get('/gamification/levels');
        return res.data;
    },

    async recordActivity(): Promise<StreakResponse> {
        const res = await api.post('/gamification/streaks/activity');
        return res.data;
    },

    async getXpTransactions(userId: string): Promise<XpTransactionResponse[]> {
        const res = await api.get(`/gamification/xp/users/${userId}/transactions`);
        return res.data;
    },
};

// ── Export ───────────────────────────────────────────────────────────────────

export const gamificationService = env.useMock ? mockGamificationService : realGamificationService;
