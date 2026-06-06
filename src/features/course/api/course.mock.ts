import type { CategoryResponse, CourseCreateRequest, CourseResponse, LessonResponse, ModuleResponse, TagResponse } from './course.service';

// ── Mock data ─────────────────────────────────────────────────────────────────

export const MOCK_COURSES: CourseResponse[] = [
    {
        id: 1,
        instructorId: '00000000-0000-0000-0000-000000000003',
        title: 'Fundamentos do Desenvolvimento Web',
        description: 'Aprenda HTML, CSS e JavaScript do zero com projetos práticos e desafios reais.',
        thumbnailUrl: '/assets/course-web-basics.png',
        difficultyLevel: 'BEGINNER',
        status: 'PUBLISHED',
        totalDurationMinutes: 720,
        totalLessons: 45,
        totalEnrollments: 1280,
        averageRating: 4.8,
        publishedAt: '2024-01-10T00:00:00',
        createdAt: '2024-01-05T00:00:00',
    },
    {
        id: 2,
        instructorId: '00000000-0000-0000-0000-000000000003',
        title: 'React do Zero ao Avançado',
        description: 'Domine React com hooks, context API e as melhores práticas do mercado.',
        thumbnailUrl: '/assets/course-react.png',
        difficultyLevel: 'INTERMEDIATE',
        status: 'PUBLISHED',
        totalDurationMinutes: 1200,
        totalLessons: 68,
        totalEnrollments: 850,
        averageRating: 4.9,
        publishedAt: '2024-01-15T00:00:00',
        createdAt: '2024-01-10T00:00:00',
    },
    {
        id: 3,
        instructorId: '00000000-0000-0000-0000-000000000003',
        title: 'Backend com Node.js e APIs',
        description: 'Construa APIs RESTful escaláveis com Node.js, Express e bancos de dados.',
        thumbnailUrl: '/assets/course-nodejs.png',
        difficultyLevel: 'INTERMEDIATE',
        status: 'PUBLISHED',
        totalDurationMinutes: 960,
        totalLessons: 52,
        totalEnrollments: 620,
        averageRating: 4.7,
        publishedAt: '2024-01-20T00:00:00',
        createdAt: '2024-01-15T00:00:00',
    },
    {
        id: 4,
        instructorId: '00000000-0000-0000-0000-000000000003',
        title: 'TypeScript Avançado',
        description: 'Aprenda os recursos avançados do TypeScript para projetos robustos.',
        thumbnailUrl: '/assets/course-web-basics.png',
        difficultyLevel: 'ADVANCED',
        status: 'DRAFT',
        totalDurationMinutes: 480,
        totalLessons: 30,
        totalEnrollments: 0,
        averageRating: 0,
        publishedAt: null,
        createdAt: '2024-02-01T00:00:00',
    },
];

export const MOCK_CATEGORIES: CategoryResponse[] = [
    { id: 1, name: 'Frontend', slug: 'frontend', iconUrl: '', createdAt: '2024-01-01T00:00:00' },
    { id: 2, name: 'Backend', slug: 'backend', iconUrl: '', createdAt: '2024-01-01T00:00:00' },
    { id: 3, name: 'DevOps', slug: 'devops', iconUrl: '', createdAt: '2024-01-01T00:00:00' },
    { id: 4, name: 'Mobile', slug: 'mobile', iconUrl: '', createdAt: '2024-01-01T00:00:00' },
    { id: 5, name: 'Testing', slug: 'testing', iconUrl: '', createdAt: '2024-01-01T00:00:00' },
];

export const MOCK_TAGS: TagResponse[] = [
    { id: 1, name: 'JavaScript', slug: 'javascript', createdAt: '2024-01-01T00:00:00' },
    { id: 2, name: 'React', slug: 'react', createdAt: '2024-01-01T00:00:00' },
    { id: 3, name: 'Node.js', slug: 'nodejs', createdAt: '2024-01-01T00:00:00' },
    { id: 4, name: 'TypeScript', slug: 'typescript', createdAt: '2024-01-01T00:00:00' },
];

const MOCK_MODULES: Record<number, ModuleResponse[]> = {
    1: [
        { id: 1, courseId: 1, title: 'Fundamentos HTML', description: '', orderPosition: 1, createdAt: '2024-01-05T00:00:00' },
        { id: 2, courseId: 1, title: 'Estilização com CSS', description: '', orderPosition: 2, createdAt: '2024-01-05T00:00:00' },
        { id: 3, courseId: 1, title: 'JavaScript Básico', description: '', orderPosition: 3, createdAt: '2024-01-05T00:00:00' },
    ],
    2: [
        { id: 4, courseId: 2, title: 'Introdução ao React', description: '', orderPosition: 1, createdAt: '2024-01-10T00:00:00' },
        { id: 5, courseId: 2, title: 'Hooks', description: '', orderPosition: 2, createdAt: '2024-01-10T00:00:00' },
    ],
};

const MOCK_LESSONS: Record<number, LessonResponse[]> = {
    1: [
        { id: 1, moduleId: 1, title: 'Estrutura básica do HTML', description: '', contentType: 'VIDEO', orderPosition: 1, xpReward: 10, hasExercises: false, createdAt: '2024-01-05T00:00:00' },
        { id: 2, moduleId: 1, title: 'Tags semânticas', description: '', contentType: 'VIDEO', orderPosition: 2, xpReward: 10, hasExercises: true, createdAt: '2024-01-05T00:00:00' },
    ],
    4: [
        { id: 3, moduleId: 4, title: 'O que é React?', description: '', contentType: 'VIDEO', orderPosition: 1, xpReward: 15, hasExercises: false, createdAt: '2024-01-10T00:00:00' },
        { id: 4, moduleId: 4, title: 'Seu primeiro componente', description: '', contentType: 'VIDEO', orderPosition: 2, xpReward: 15, hasExercises: true, createdAt: '2024-01-10T00:00:00' },
    ],
};

// ── Mock service ─────────────────────────────────────────────────────────────

export const mockCourseService = {
    async getCourses(): Promise<CourseResponse[]> {
        return Promise.resolve(MOCK_COURSES);
    },

    async getCourse(id: number): Promise<CourseResponse> {
        const course = MOCK_COURSES.find(c => c.id === id);
        if (!course) throw new Error('Course not found');
        return Promise.resolve(course);
    },

    async createCourse(data: CourseCreateRequest): Promise<CourseResponse> {
        const newCourse: CourseResponse = {
            id: Date.now(),
            instructorId: '00000000-0000-0000-0000-000000000003',
            title: data.title,
            description: data.description,
            thumbnailUrl: data.thumbnailUrl,
            difficultyLevel: data.difficultyLevel as CourseResponse['difficultyLevel'],
            status: 'DRAFT',
            totalDurationMinutes: 0,
            totalLessons: 0,
            totalEnrollments: 0,
            averageRating: 0,
            publishedAt: null,
            createdAt: new Date().toISOString(),
        };
        return Promise.resolve(newCourse);
    },

    async publishCourse(id: number): Promise<CourseResponse> {
        const course = MOCK_COURSES.find(c => c.id === id);
        if (!course) throw new Error('Course not found');
        return Promise.resolve({ ...course, status: 'PUBLISHED', publishedAt: new Date().toISOString() });
    },

    async getModules(courseId: number): Promise<ModuleResponse[]> {
        return Promise.resolve(MOCK_MODULES[courseId] ?? []);
    },

    async getLessons(moduleId: number): Promise<LessonResponse[]> {
        return Promise.resolve(MOCK_LESSONS[moduleId] ?? []);
    },

    async getCategories(): Promise<CategoryResponse[]> {
        return Promise.resolve(MOCK_CATEGORIES);
    },

    async getTags(): Promise<TagResponse[]> {
        return Promise.resolve(MOCK_TAGS);
    },
};
