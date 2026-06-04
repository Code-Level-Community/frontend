import { api } from '@/shared/lib/axios';
import { env } from '@/shared/config/env';
import { mockCommunityService } from './community.mock';

// ── Types ────────────────────────────────────────────────────────────────────

export type QuestionResponse = {
    id: number;
    userId: string;
    courseId: number;
    title: string;
    content: string;
    upVotes: number;
    downVotes: number;
    answersCount: number;
    hasAcceptedAnswer: boolean;
    createdAt: string;
    updatedAt: string;
}

export type AnswerResponse = {
    id: number;
    questionId: number;
    userId: string;
    content: string;
    upVotes: number;
    downVotes: number;
    accepted: boolean;
    createdAt: string;
    updatedAt: string;
}

export type QuestionCreateRequest = {
    courseId: number;
    title: string;
    content: string;
}

export type AnswerCreateRequest = {
    questionId: number;
    content: string;
}

export type CommunityVoteType = 'UPVOTE' | 'DOWNVOTE';

// ── Real service ─────────────────────────────────────────────────────────────

const realCommunityService = {
    async getQuestions(courseId?: number): Promise<QuestionResponse[]> {
        const res = await api.get('/community/questions', { params: courseId ? { courseId } : undefined });
        return res.data;
    },

    async getQuestion(id: number): Promise<QuestionResponse> {
        const res = await api.get(`/community/questions/${id}`);
        return res.data;
    },

    async createQuestion(data: QuestionCreateRequest): Promise<QuestionResponse> {
        const res = await api.post('/community/questions', data);
        return res.data;
    },

    async voteQuestion(id: number, voteType: CommunityVoteType): Promise<QuestionResponse> {
        const res = await api.post(`/community/questions/${id}/vote`, { voteType });
        return res.data;
    },

    async deleteQuestion(id: number): Promise<void> {
        await api.delete(`/community/questions/${id}`);
    },

    async getAnswers(questionId: number): Promise<AnswerResponse[]> {
        const res = await api.get(`/community/answers/by-question/${questionId}`);
        return res.data;
    },

    async createAnswer(data: AnswerCreateRequest): Promise<AnswerResponse> {
        const res = await api.post('/community/answers', data);
        return res.data;
    },

    async voteAnswer(id: number, voteType: CommunityVoteType): Promise<AnswerResponse> {
        const res = await api.post(`/community/answers/${id}/vote`, { voteType });
        return res.data;
    },

    async acceptAnswer(id: number): Promise<AnswerResponse> {
        const res = await api.post(`/community/answers/${id}/accept`);
        return res.data;
    },

    async deleteAnswer(id: number): Promise<void> {
        await api.delete(`/community/answers/${id}`);
    },
};

// ── Export ───────────────────────────────────────────────────────────────────

export const communityService = env.useMock ? mockCommunityService : realCommunityService;
