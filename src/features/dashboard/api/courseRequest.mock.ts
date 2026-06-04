import type { CourseRequestResponse, CourseRequestCreateRequest, VoteType } from './courseRequest.service';

// ── Mock data (matches backend DTO shape) ─────────────────────────────────────

let MOCK_REQUESTS: CourseRequestResponse[] = [
    {
        id: 1,
        requesterId: '00000000-0000-0000-0000-000000000002',
        title: 'Docker e Kubernetes',
        description: 'Gostaria muito de aprender sobre Docker e Kubernetes pois são ferramentas essenciais para DevOps.',
        categoryId: 3,
        status: 'PENDING',
        upvotes: 45,
        downvotes: 2,
        approvalPercentage: 95.7,
        assignedInstructorId: null,
        createdCourseId: null,
        createdAt: '2024-01-20T00:00:00',
        approvedAt: null,
        completedAt: null,
    },
    {
        id: 2,
        requesterId: '00000000-0000-0000-0000-000000000002',
        title: 'Next.js 14 com App Router',
        description: 'SSR e App Router são muito requisitados no mercado.',
        categoryId: 1,
        status: 'IN_PROGRESS',
        upvotes: 38,
        downvotes: 1,
        approvalPercentage: 97.4,
        assignedInstructorId: '00000000-0000-0000-0000-000000000003',
        createdCourseId: null,
        createdAt: '2024-01-19T00:00:00',
        approvedAt: '2024-01-22T00:00:00',
        completedAt: null,
    },
    {
        id: 3,
        requesterId: '00000000-0000-0000-0000-000000000002',
        title: 'GraphQL com Apollo',
        description: 'GraphQL está crescendo muito e seria ótimo aprender a usar com Apollo.',
        categoryId: 2,
        status: 'COMPLETED',
        upvotes: 22,
        downvotes: 1,
        approvalPercentage: 95.6,
        assignedInstructorId: '00000000-0000-0000-0000-000000000003',
        createdCourseId: 3,
        createdAt: '2024-01-10T00:00:00',
        approvedAt: '2024-01-15T00:00:00',
        completedAt: '2024-02-01T00:00:00',
    },
    {
        id: 4,
        requesterId: '00000000-0000-0000-0000-000000000002',
        title: 'Testes com Jest e Testing Library',
        description: 'Testes automatizados são fundamentais para qualquer desenvolvedor profissional.',
        categoryId: 5,
        status: 'REJECTED',
        upvotes: 15,
        downvotes: 8,
        approvalPercentage: 65.2,
        assignedInstructorId: null,
        createdCourseId: null,
        createdAt: '2024-01-18T00:00:00',
        approvedAt: null,
        completedAt: null,
    },
];

// ── Mock service ─────────────────────────────────────────────────────────────

export const mockCourseRequestService = {
    async getCourseRequests(status?: string): Promise<CourseRequestResponse[]> {
        const filtered = status ? MOCK_REQUESTS.filter(r => r.status === status.toUpperCase()) : MOCK_REQUESTS;
        return Promise.resolve([...filtered]);
    },

    async getCourseRequest(id: number): Promise<CourseRequestResponse> {
        const found = MOCK_REQUESTS.find(r => r.id === id);
        if (!found) throw new Error('Course request not found');
        return Promise.resolve(found);
    },

    async createCourseRequest(data: CourseRequestCreateRequest): Promise<CourseRequestResponse> {
        const newRequest: CourseRequestResponse = {
            id: Date.now(),
            requesterId: '00000000-0000-0000-0000-000000000002',
            title: data.title,
            description: data.description,
            categoryId: data.categoryId,
            status: 'PENDING',
            upvotes: 0,
            downvotes: 0,
            approvalPercentage: 0,
            assignedInstructorId: null,
            createdCourseId: null,
            createdAt: new Date().toISOString(),
            approvedAt: null,
            completedAt: null,
        };
        MOCK_REQUESTS = [newRequest, ...MOCK_REQUESTS];
        return Promise.resolve(newRequest);
    },

    async vote(id: number, voteType: VoteType): Promise<CourseRequestResponse> {
        MOCK_REQUESTS = MOCK_REQUESTS.map(r => {
            if (r.id !== id) return r;
            return voteType === 'UPVOTE'
                ? { ...r, upvotes: r.upvotes + 1 }
                : { ...r, downvotes: r.downvotes + 1 };
        });
        return Promise.resolve(MOCK_REQUESTS.find(r => r.id === id)!);
    },

    async approve(id: number): Promise<CourseRequestResponse> {
        MOCK_REQUESTS = MOCK_REQUESTS.map(r =>
            r.id === id ? { ...r, status: 'IN_PROGRESS' as const, approvedAt: new Date().toISOString() } : r
        );
        return Promise.resolve(MOCK_REQUESTS.find(r => r.id === id)!);
    },

    async reject(id: number): Promise<CourseRequestResponse> {
        MOCK_REQUESTS = MOCK_REQUESTS.map(r =>
            r.id === id ? { ...r, status: 'REJECTED' as const } : r
        );
        return Promise.resolve(MOCK_REQUESTS.find(r => r.id === id)!);
    },

    async complete(id: number, createdCourseId: number): Promise<CourseRequestResponse> {
        MOCK_REQUESTS = MOCK_REQUESTS.map(r =>
            r.id === id ? { ...r, status: 'COMPLETED' as const, createdCourseId, completedAt: new Date().toISOString() } : r
        );
        return Promise.resolve(MOCK_REQUESTS.find(r => r.id === id)!);
    },

    async giveUp(id: number): Promise<CourseRequestResponse> {
        MOCK_REQUESTS = MOCK_REQUESTS.map(r =>
            r.id === id ? { ...r, status: 'PENDING' as const, assignedInstructorId: null, approvedAt: null } : r
        );
        return Promise.resolve(MOCK_REQUESTS.find(r => r.id === id)!);
    },
};
