import { api } from '@/shared/lib/axios';
import { env } from '@/shared/config/env';
import { mockReviewService } from './review.mock';

// ── Types ────────────────────────────────────────────────────────────────────

export type CourseReviewResponse = {
    id: number;
    userId: string;
    courseId: number;
    rating: number;
    isPositive: boolean;
    comment: string;
    createdAt: string;
    updatedAt: string;
}

export type LessonFeedbackResponse = {
    id: number;
    userId: string;
    lessonId: number;
    isHelpful: boolean;
    comment: string;
    createdAt: string;
}

export type CourseReviewCreateRequest = {
    courseId: number;
    rating: number;
    isPositive: boolean;
    comment: string;
}

export type LessonFeedbackCreateRequest = {
    lessonId: number;
    isHelpful: boolean;
    comment: string;
}

// ── Real service ─────────────────────────────────────────────────────────────

const realReviewService = {
    async getReviewsByCourse(courseId: number): Promise<CourseReviewResponse[]> {
        const res = await api.get(`/course-review/by-course/${courseId}`);
        return res.data;
    },

    async getMyReviews(): Promise<CourseReviewResponse[]> {
        const res = await api.get('/course-review/by-user');
        return res.data;
    },

    async createReview(data: CourseReviewCreateRequest): Promise<CourseReviewResponse> {
        const res = await api.post('/course-review', data);
        return res.data;
    },

    async updateReview(id: number, data: Partial<CourseReviewCreateRequest>): Promise<CourseReviewResponse> {
        const res = await api.put(`/course-review/${id}`, data);
        return res.data;
    },

    async deleteReview(id: number): Promise<void> {
        await api.delete(`/course-review/${id}`);
    },

    async getInstructorFeedbacks(): Promise<LessonFeedbackResponse[]> {
        const res = await api.get('/lesson-feedback/by-user');
        return res.data;
    },

    async getFeedbacksByLesson(lessonId: number): Promise<LessonFeedbackResponse[]> {
        const res = await api.get(`/lesson-feedback/by-lesson/${lessonId}`);
        return res.data;
    },

    async createLessonFeedback(data: LessonFeedbackCreateRequest): Promise<LessonFeedbackResponse> {
        const res = await api.post('/lesson-feedback', data);
        return res.data;
    },

    async deleteFeedback(id: number): Promise<void> {
        await api.delete(`/lesson-feedback/${id}`);
    },
};

// ── Export ───────────────────────────────────────────────────────────────────

export const reviewService = env.useMock ? mockReviewService : realReviewService;
