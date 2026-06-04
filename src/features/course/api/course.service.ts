import { api } from '@/shared/lib/axios';
import { env } from '@/shared/config/env';
import { mockCourseService } from './course.mock';

// ── Types ────────────────────────────────────────────────────────────────────

export type CourseResponse = {
    id: number;
    instructorId: string;
    title: string;
    description: string;
    thumbnailUrl: string;
    difficultyLevel: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
    status: 'DRAFT' | 'PENDING_REVIEW' | 'PUBLISHED' | 'ARCHIVED';
    totalDurationMinutes: number;
    totalLessons: number;
    totalEnrollments: number;
    averageRating: number;
    publishedAt: string | null;
    createdAt: string;
}

export type ModuleResponse = {
    id: number;
    courseId: number;
    title: string;
    description: string;
    orderPosition: number;
    createdAt: string;
}

export type LessonResponse = {
    id: number;
    moduleId: number;
    title: string;
    description: string;
    contentType: string;
    orderPosition: number;
    xpReward: number;
    hasExercises: boolean;
    createdAt: string;
}

export type CategoryResponse = {
    id: number;
    name: string;
    slug: string;
    iconUrl: string;
    createdAt: string;
}

export type TagResponse = {
    id: number;
    name: string;
    slug: string;
    createdAt: string;
}

export type CourseCreateRequest = {
    title: string;
    description: string;
    thumbnailUrl: string;
    difficultyLevel: string;
}

// ── Adapter ──────────────────────────────────────────────────────────────────

const DIFFICULTY_MAP: Record<string, string> = {
    BEGINNER: 'Iniciante',
    INTERMEDIATE: 'Intermediário',
    ADVANCED: 'Avançado',
};

export function adaptDifficulty(level: string): string {
    return DIFFICULTY_MAP[level] ?? level;
}

// ── Real service ─────────────────────────────────────────────────────────────

const realCourseService = {
    async getCourses(): Promise<CourseResponse[]> {
        const res = await api.get('/course');
        return res.data;
    },

    async getCourse(id: number): Promise<CourseResponse> {
        const res = await api.get(`/course/${id}`);
        return res.data;
    },

    async createCourse(data: CourseCreateRequest): Promise<CourseResponse> {
        const res = await api.post('/course', data);
        return res.data;
    },

    async publishCourse(id: number): Promise<CourseResponse> {
        const res = await api.post(`/course/${id}/publish`);
        return res.data;
    },

    async getModules(courseId: number): Promise<ModuleResponse[]> {
        const res = await api.get(`/course/${courseId}/module`);
        return res.data;
    },

    async getLessons(moduleId: number): Promise<LessonResponse[]> {
        const res = await api.get(`/module/${moduleId}/lesson`);
        return res.data;
    },

    async getCategories(): Promise<CategoryResponse[]> {
        const res = await api.get('/category');
        return res.data;
    },

    async getTags(): Promise<TagResponse[]> {
        const res = await api.get('/tag');
        return res.data;
    },
};

// ── Export ───────────────────────────────────────────────────────────────────

export const courseService = env.useMock ? mockCourseService : realCourseService;
