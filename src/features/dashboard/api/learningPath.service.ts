import { api } from '@/shared/lib/axios';
import { env } from '@/shared/config/env';
import { mockLearningPathService } from './learningPath.mock';

// ── Types ────────────────────────────────────────────────────────────────────

export type LearningPathResponse = {
    id: number;
    creatorId: string;
    title: string;
    description: string;
    thumbnailUrl: string;
    difficultyLevel: string;
    prerequisite: string;
    coursesCount: number;
    totalDurationHours: number;
    published: boolean;
    createdAt: string;
    updatedAt: string;
}

export type LearningPathCreateRequest = {
    title: string;
    description: string;
    thumbnailUrl: string;
    difficultyLevel: string;
    prerequisite: string;
}

// ── Real service ─────────────────────────────────────────────────────────────

const realLearningPathService = {
    async getLearningPaths(): Promise<LearningPathResponse[]> {
        const res = await api.get('/learning-paths');
        return res.data;
    },

    async getLearningPath(id: number): Promise<LearningPathResponse> {
        const res = await api.get(`/learning-paths/${id}`);
        return res.data;
    },

    async createLearningPath(data: LearningPathCreateRequest): Promise<LearningPathResponse> {
        const res = await api.post('/learning-paths', data);
        return res.data;
    },

    async publishLearningPath(id: number): Promise<LearningPathResponse> {
        const res = await api.post(`/learning-paths/${id}/publish`);
        return res.data;
    },
};

// ── Export ───────────────────────────────────────────────────────────────────

export const learningPathService = env.useMock ? mockLearningPathService : realLearningPathService;
