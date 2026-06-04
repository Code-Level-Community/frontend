import type { XpSummaryResponse, StreakResponse, UserAchievementResponse, AchievementResponse, LevelResponse, XpTransactionResponse } from './gamification.service';

// ── Mock data ─────────────────────────────────────────────────────────────────

const MOCK_LEVELS: LevelResponse[] = [
    { id: 1,  name: 'Aprendiz',     xpRequired: 0,    badgeIconUrl: '' },
    { id: 2,  name: 'Explorador',   xpRequired: 500,  badgeIconUrl: '' },
    { id: 3,  name: 'Desenvolvedor',xpRequired: 1500, badgeIconUrl: '' },
    { id: 4,  name: 'Especialista', xpRequired: 3000, badgeIconUrl: '' },
    { id: 5,  name: 'Mestre',       xpRequired: 6000, badgeIconUrl: '' },
];

const MOCK_XP_SUMMARY: XpSummaryResponse = {
    userId: '00000000-0000-0000-0000-000000000002',
    totalXp: 2450,
    currentLevel: { id: 3, name: 'Desenvolvedor', xpRequired: 1500, badgeIconUrl: '' },
};

const MOCK_STREAK: StreakResponse = {
    userId: '00000000-0000-0000-0000-000000000002',
    currentStreakDays: 15,
    longestStreakDays: 22,
    lastActivityDate: new Date().toISOString().split('T')[0],
    activeToday: true,
    freezeActive: false,
};

const MOCK_ACHIEVEMENTS: AchievementResponse[] = [
    { id: 1, name: 'Primeira Vitória', slug: 'first-win', description: 'Complete seu primeiro curso', iconUrl: 'trophy', triggerType: 'COURSE_COMPLETED', triggerCriteria: '1', xpReward: 100, createdAt: '2024-01-01T00:00:00' },
    { id: 2, name: 'Maratonista',      slug: 'marathon',  description: 'Estude por 5 dias seguidos',  iconUrl: 'flame',  triggerType: 'STREAK_DAYS',       triggerCriteria: '5', xpReward: 50,  createdAt: '2024-01-01T00:00:00' },
    { id: 3, name: 'Dedicado',         slug: 'dedicated', description: 'Complete 10 lições',          iconUrl: 'star',   triggerType: 'LESSONS_COMPLETED', triggerCriteria: '10',xpReward: 75,  createdAt: '2024-01-01T00:00:00' },
    { id: 4, name: 'Speedster',        slug: 'speedster', description: 'Complete um curso em 7 dias', iconUrl: 'zap',    triggerType: 'COURSE_FAST',       triggerCriteria: '7', xpReward: 150, createdAt: '2024-01-01T00:00:00' },
];

const MOCK_USER_ACHIEVEMENTS: UserAchievementResponse[] = [
    { id: 1, userId: '00000000-0000-0000-0000-000000000002', achievementId: 1, unlockedAt: '2024-01-20T00:00:00', achievement: MOCK_ACHIEVEMENTS[0] },
    { id: 2, userId: '00000000-0000-0000-0000-000000000002', achievementId: 2, unlockedAt: '2024-01-22T00:00:00', achievement: MOCK_ACHIEVEMENTS[1] },
    { id: 3, userId: '00000000-0000-0000-0000-000000000002', achievementId: 3, unlockedAt: '2024-01-25T00:00:00', achievement: MOCK_ACHIEVEMENTS[2] },
];

// ── Mock service ─────────────────────────────────────────────────────────────

export const mockGamificationService = {
    async getMyXpSummary(_userId: string): Promise<XpSummaryResponse> {
        return Promise.resolve(MOCK_XP_SUMMARY);
    },

    async getMyStreak(): Promise<StreakResponse | null> {
        return Promise.resolve(MOCK_STREAK);
    },

    async getMyAchievements(_userId: string): Promise<UserAchievementResponse[]> {
        return Promise.resolve([...MOCK_USER_ACHIEVEMENTS]);
    },

    async getAllAchievements(): Promise<AchievementResponse[]> {
        return Promise.resolve([...MOCK_ACHIEVEMENTS]);
    },

    async getLevels(): Promise<LevelResponse[]> {
        return Promise.resolve([...MOCK_LEVELS]);
    },

    async recordActivity(): Promise<StreakResponse> {
        return Promise.resolve({ ...MOCK_STREAK, activeToday: true });
    },

    async getXpTransactions(_userId: string): Promise<XpTransactionResponse[]> {
        return Promise.resolve([
            { id: 1, userId: '00000000-0000-0000-0000-000000000002', xpAmount: 10, source: 'LESSON_COMPLETED', description: 'Aula concluída', createdAt: '2024-01-15T10:10:00' },
            { id: 2, userId: '00000000-0000-0000-0000-000000000002', xpAmount: 100, source: 'COURSE_COMPLETED', description: 'Curso concluído', createdAt: '2024-01-20T15:00:00' },
        ]);
    },
};
