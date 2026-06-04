import { api } from '@/shared/lib/axios';
import { env } from '@/shared/config/env';
import { mockCourseRequestService } from './courseRequest.mock';

// ── Types ────────────────────────────────────────────────────────────────────

export type CourseRequestResponse = {
    id: number;
    requesterId: string;
    title: string;
    description: string;
    categoryId: number;
    status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'REJECTED';
    upvotes: number;
    downvotes: number;
    approvalPercentage: number;
    assignedInstructorId: string | null;
    createdCourseId: number | null;
    createdAt: string;
    approvedAt: string | null;
    completedAt: string | null;
}

export type CourseRequestCreateRequest = {
    title: string;
    description: string;
    categoryId: number;
}

export type VoteType = 'UPVOTE' | 'DOWNVOTE';

// ── Real service ─────────────────────────────────────────────────────────────

const realCourseRequestService = {
    async getCourseRequests(status?: string): Promise<CourseRequestResponse[]> {
        const res = await api.get('/course-request', { params: status ? { status } : undefined });
        return res.data;
    },

    async getCourseRequest(id: number): Promise<CourseRequestResponse> {
        const res = await api.get(`/course-request/${id}`);
        return res.data;
    },

    async createCourseRequest(data: CourseRequestCreateRequest): Promise<CourseRequestResponse> {
        const res = await api.post('/course-request', data);
        return res.data;
    },

    async vote(id: number, voteType: VoteType): Promise<CourseRequestResponse> {
        const res = await api.post(`/course-request/${id}/vote`, { voteType });
        return res.data;
    },

    async approve(id: number): Promise<CourseRequestResponse> {
        const res = await api.post(`/course-request/${id}/accept`);
        return res.data;
    },

    async reject(id: number): Promise<CourseRequestResponse> {
        const res = await api.post(`/course-request/${id}/reject`);
        return res.data;
    },

    async complete(id: number, createdCourseId: number): Promise<CourseRequestResponse> {
        const res = await api.post(`/course-request/${id}/complete`, { createdCourseId });
        return res.data;
    },

    async giveUp(id: number): Promise<CourseRequestResponse> {
        const res = await api.post(`/course-request/${id}/give-up`);
        return res.data;
    },
};

// ── Export ───────────────────────────────────────────────────────────────────

export const courseRequestService = env.useMock ? mockCourseRequestService : realCourseRequestService;
