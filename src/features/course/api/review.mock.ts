import type { CourseReviewResponse, LessonFeedbackResponse, CourseReviewCreateRequest, LessonFeedbackCreateRequest } from './review.service';

// ── Mock data ─────────────────────────────────────────────────────────────────

let MOCK_REVIEWS: CourseReviewResponse[] = [
    {
        id: 1,
        userId: '00000000-0000-0000-0000-000000000002',
        courseId: 1,
        rating: 5,
        isPositive: true,
        comment: 'Excelente curso! Didática muito boa e projetos práticos relevantes.',
        createdAt: '2024-01-25T00:00:00',
        updatedAt: '2024-01-25T00:00:00',
    },
    {
        id: 2,
        userId: '00000000-0000-0000-0000-000000000002',
        courseId: 1,
        rating: 4,
        isPositive: true,
        comment: 'Ótimo conteúdo, mas poderia ter mais exercícios práticos.',
        createdAt: '2024-01-26T00:00:00',
        updatedAt: '2024-01-26T00:00:00',
    },
];

let MOCK_FEEDBACKS: LessonFeedbackResponse[] = [
    {
        id: 1,
        userId: '00000000-0000-0000-0000-000000000002',
        lessonId: 1,
        isHelpful: true,
        comment: 'Aula muito clara e bem explicada!',
        createdAt: '2024-01-16T00:00:00',
    },
    {
        id: 2,
        userId: '00000000-0000-0000-0000-000000000002',
        lessonId: 2,
        isHelpful: false,
        comment: 'Poderia ser mais detalhado nos exemplos práticos.',
        createdAt: '2024-01-17T00:00:00',
    },
    {
        id: 3,
        userId: '00000000-0000-0000-0000-000000000002',
        lessonId: 3,
        isHelpful: true,
        comment: 'Perfeito! Entendi tudo muito bem.',
        createdAt: '2024-01-18T00:00:00',
    },
];

// ── Mock service ─────────────────────────────────────────────────────────────

export const mockReviewService = {
    async getReviewsByCourse(courseId: number): Promise<CourseReviewResponse[]> {
        return Promise.resolve(MOCK_REVIEWS.filter(r => r.courseId === courseId));
    },

    async getMyReviews(): Promise<CourseReviewResponse[]> {
        return Promise.resolve([...MOCK_REVIEWS]);
    },

    async createReview(data: CourseReviewCreateRequest): Promise<CourseReviewResponse> {
        const newReview: CourseReviewResponse = {
            id: Date.now(),
            userId: '00000000-0000-0000-0000-000000000002',
            courseId: data.courseId,
            rating: data.rating,
            isPositive: data.isPositive,
            comment: data.comment,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };
        MOCK_REVIEWS = [...MOCK_REVIEWS, newReview];
        return Promise.resolve(newReview);
    },

    async updateReview(id: number, data: Partial<CourseReviewCreateRequest>): Promise<CourseReviewResponse> {
        MOCK_REVIEWS = MOCK_REVIEWS.map(r =>
            r.id === id ? { ...r, ...data, updatedAt: new Date().toISOString() } : r
        );
        return Promise.resolve(MOCK_REVIEWS.find(r => r.id === id)!);
    },

    async deleteReview(id: number): Promise<void> {
        MOCK_REVIEWS = MOCK_REVIEWS.filter(r => r.id !== id);
    },

    async getInstructorFeedbacks(): Promise<LessonFeedbackResponse[]> {
        return Promise.resolve([...MOCK_FEEDBACKS]);
    },

    async getFeedbacksByLesson(lessonId: number): Promise<LessonFeedbackResponse[]> {
        return Promise.resolve(MOCK_FEEDBACKS.filter(f => f.lessonId === lessonId));
    },

    async createLessonFeedback(data: LessonFeedbackCreateRequest): Promise<LessonFeedbackResponse> {
        const newFeedback: LessonFeedbackResponse = {
            id: Date.now(),
            userId: '00000000-0000-0000-0000-000000000002',
            lessonId: data.lessonId,
            isHelpful: data.isHelpful,
            comment: data.comment,
            createdAt: new Date().toISOString(),
        };
        MOCK_FEEDBACKS = [...MOCK_FEEDBACKS, newFeedback];
        return Promise.resolve(newFeedback);
    },

    async deleteFeedback(id: number): Promise<void> {
        MOCK_FEEDBACKS = MOCK_FEEDBACKS.filter(f => f.id !== id);
    },
};
