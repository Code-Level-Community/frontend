import type { EnrollmentResponse, LessonProgressResponse, LessonProgressRequest } from './enrollment.service';

// ── Mock data ─────────────────────────────────────────────────────────────────

let MOCK_ENROLLMENTS: EnrollmentResponse[] = [
    {
        id: 1,
        userId: '00000000-0000-0000-0000-000000000002',
        courseId: 1,
        enrolledAt: '2024-01-15T00:00:00',
        startedAt: '2024-01-15T00:00:00',
        completedAt: null,
        progressPercentage: 65,
        lessonsCompleted: 29,
        totalStudyTimeMinutes: 470,
    },
    {
        id: 2,
        userId: '00000000-0000-0000-0000-000000000002',
        courseId: 2,
        enrolledAt: '2024-01-20T00:00:00',
        startedAt: '2024-01-21T00:00:00',
        completedAt: null,
        progressPercentage: 23,
        lessonsCompleted: 15,
        totalStudyTimeMinutes: 276,
    },
];

let MOCK_PROGRESS: LessonProgressResponse[] = [
    {
        id: 1,
        userId: '00000000-0000-0000-0000-000000000002',
        lessonId: 1,
        completed: true,
        watchTimeSeconds: 600,
        videoDurationSeconds: 600,
        completionPercentage: 100,
        startedAt: '2024-01-15T10:00:00',
        completedAt: '2024-01-15T10:10:00',
        lastWatchedAt: '2024-01-15T10:10:00',
    },
    {
        id: 2,
        userId: '00000000-0000-0000-0000-000000000002',
        lessonId: 2,
        completed: false,
        watchTimeSeconds: 180,
        videoDurationSeconds: 720,
        completionPercentage: 25,
        startedAt: '2024-01-16T09:00:00',
        completedAt: null,
        lastWatchedAt: '2024-01-16T09:03:00',
    },
];

// ── Mock service ─────────────────────────────────────────────────────────────

export const mockEnrollmentService = {
    async getMyEnrollments(): Promise<EnrollmentResponse[]> {
        return Promise.resolve([...MOCK_ENROLLMENTS]);
    },

    async getEnrollment(id: number): Promise<EnrollmentResponse> {
        const found = MOCK_ENROLLMENTS.find(e => e.id === id);
        if (!found) throw new Error('Enrollment not found');
        return Promise.resolve(found);
    },

    async enrollCourse(courseId: number): Promise<EnrollmentResponse> {
        const existing = MOCK_ENROLLMENTS.find(e => e.courseId === courseId);
        if (existing) return Promise.resolve(existing);
        const newEnrollment: EnrollmentResponse = {
            id: Date.now(),
            userId: '00000000-0000-0000-0000-000000000002',
            courseId,
            enrolledAt: new Date().toISOString(),
            startedAt: null,
            completedAt: null,
            progressPercentage: 0,
            lessonsCompleted: 0,
            totalStudyTimeMinutes: 0,
        };
        MOCK_ENROLLMENTS = [...MOCK_ENROLLMENTS, newEnrollment];
        return Promise.resolve(newEnrollment);
    },

    async getMyProgress(): Promise<LessonProgressResponse[]> {
        return Promise.resolve([...MOCK_PROGRESS]);
    },

    async getLessonProgress(lessonId: number): Promise<LessonProgressResponse> {
        const found = MOCK_PROGRESS.find(p => p.lessonId === lessonId);
        if (!found) throw new Error('Progress not found');
        return Promise.resolve(found);
    },

    async trackLessonProgress(data: LessonProgressRequest): Promise<LessonProgressResponse> {
        const completionPercentage = data.videoDurationSeconds > 0
            ? Math.min(100, (data.watchTimeSeconds / data.videoDurationSeconds) * 100)
            : 0;
        const existing = MOCK_PROGRESS.find(p => p.lessonId === data.lessonId);
        const updated: LessonProgressResponse = {
            id: existing?.id ?? Date.now(),
            userId: '00000000-0000-0000-0000-000000000002',
            lessonId: data.lessonId,
            completed: completionPercentage >= 90,
            watchTimeSeconds: data.watchTimeSeconds,
            videoDurationSeconds: data.videoDurationSeconds,
            completionPercentage,
            startedAt: existing?.startedAt ?? new Date().toISOString(),
            completedAt: completionPercentage >= 90 ? new Date().toISOString() : null,
            lastWatchedAt: new Date().toISOString(),
        };
        MOCK_PROGRESS = existing
            ? MOCK_PROGRESS.map(p => p.lessonId === data.lessonId ? updated : p)
            : [...MOCK_PROGRESS, updated];
        return Promise.resolve(updated);
    },

    async completeLesson(lessonId: number): Promise<LessonProgressResponse> {
        const existing = MOCK_PROGRESS.find(p => p.lessonId === lessonId);
        const completed: LessonProgressResponse = {
            ...(existing ?? {
                id: Date.now(),
                userId: '00000000-0000-0000-0000-000000000002',
                lessonId,
                watchTimeSeconds: 0,
                videoDurationSeconds: 0,
                startedAt: new Date().toISOString(),
            }),
            completed: true,
            completionPercentage: 100,
            completedAt: new Date().toISOString(),
            lastWatchedAt: new Date().toISOString(),
        } as LessonProgressResponse;
        MOCK_PROGRESS = existing
            ? MOCK_PROGRESS.map(p => p.lessonId === lessonId ? completed : p)
            : [...MOCK_PROGRESS, completed];
        return Promise.resolve(completed);
    },
};
