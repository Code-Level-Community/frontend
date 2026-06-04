import { api } from '@/shared/lib/axios';
import { env } from '@/shared/config/env';
import { mockEnrollmentService } from './enrollment.mock';

// ── Types ────────────────────────────────────────────────────────────────────

export type EnrollmentResponse = {
    id: number;
    userId: string;
    courseId: number;
    enrolledAt: string;
    startedAt: string | null;
    completedAt: string | null;
    progressPercentage: number;
    lessonsCompleted: number;
    totalStudyTimeMinutes: number;
}

export type LessonProgressResponse = {
    id: number;
    userId: string;
    lessonId: number;
    completed: boolean;
    watchTimeSeconds: number;
    videoDurationSeconds: number;
    completionPercentage: number;
    startedAt: string | null;
    completedAt: string | null;
    lastWatchedAt: string | null;
}

export type LessonProgressRequest = {
    lessonId: number;
    watchTimeSeconds: number;
    videoDurationSeconds: number;
}

// ── Real service ─────────────────────────────────────────────────────────────

const realEnrollmentService = {
    async getMyEnrollments(): Promise<EnrollmentResponse[]> {
        const res = await api.get('/enrollments/my');
        return res.data;
    },

    async getEnrollment(id: number): Promise<EnrollmentResponse> {
        const res = await api.get(`/enrollments/${id}`);
        return res.data;
    },

    async enrollCourse(courseId: number): Promise<EnrollmentResponse> {
        const res = await api.post('/enrollments', { courseId });
        return res.data;
    },

    async getMyProgress(): Promise<LessonProgressResponse[]> {
        const res = await api.get('/lesson-progress/my');
        return res.data;
    },

    async getLessonProgress(lessonId: number): Promise<LessonProgressResponse> {
        const res = await api.get(`/lesson-progress/${lessonId}`);
        return res.data;
    },

    async trackLessonProgress(data: LessonProgressRequest): Promise<LessonProgressResponse> {
        const res = await api.post('/lesson-progress/track', data);
        return res.data;
    },

    async completeLesson(lessonId: number): Promise<LessonProgressResponse> {
        const res = await api.post(`/lesson-progress/${lessonId}/complete`);
        return res.data;
    },
};

// ── Export ───────────────────────────────────────────────────────────────────

export const enrollmentService = env.useMock ? mockEnrollmentService : realEnrollmentService;
