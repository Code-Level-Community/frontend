import type { LearningPathResponse, LearningPathCreateRequest } from './learningPath.service';

// ── Mock data ─────────────────────────────────────────────────────────────────

let MOCK_PATHS: LearningPathResponse[] = [
    {
        id: 1,
        creatorId: '00000000-0000-0000-0000-000000000003',
        title: 'Desenvolvedor Full Stack',
        description: 'Trilha completa para se tornar um desenvolvedor full stack moderno.',
        thumbnailUrl: '',
        difficultyLevel: 'INTERMEDIATE',
        prerequisite: 'Lógica de programação básica',
        coursesCount: 4,
        totalDurationHours: 80,
        published: true,
        createdAt: '2024-01-01T00:00:00',
        updatedAt: '2024-01-01T00:00:00',
    },
    {
        id: 2,
        creatorId: '00000000-0000-0000-0000-000000000003',
        title: 'Frontend React',
        description: 'Domine o ecossistema React e construa interfaces modernas.',
        thumbnailUrl: '',
        difficultyLevel: 'BEGINNER',
        prerequisite: 'HTML e CSS básico',
        coursesCount: 3,
        totalDurationHours: 48,
        published: true,
        createdAt: '2024-01-05T00:00:00',
        updatedAt: '2024-01-05T00:00:00',
    },
    {
        id: 3,
        creatorId: '00000000-0000-0000-0000-000000000003',
        title: 'Backend Node.js',
        description: 'Construa APIs robustas e escaláveis com Node.js.',
        thumbnailUrl: '',
        difficultyLevel: 'INTERMEDIATE',
        prerequisite: 'JavaScript intermediário',
        coursesCount: 3,
        totalDurationHours: 56,
        published: true,
        createdAt: '2024-01-10T00:00:00',
        updatedAt: '2024-01-10T00:00:00',
    },
];

// ── Mock service ─────────────────────────────────────────────────────────────

export const mockLearningPathService = {
    async getLearningPaths(): Promise<LearningPathResponse[]> {
        return Promise.resolve([...MOCK_PATHS]);
    },

    async getLearningPath(id: number): Promise<LearningPathResponse> {
        const found = MOCK_PATHS.find(p => p.id === id);
        if (!found) throw new Error('Learning path not found');
        return Promise.resolve(found);
    },

    async createLearningPath(data: LearningPathCreateRequest): Promise<LearningPathResponse> {
        const newPath: LearningPathResponse = {
            id: Date.now(),
            creatorId: '00000000-0000-0000-0000-000000000003',
            title: data.title,
            description: data.description,
            thumbnailUrl: data.thumbnailUrl,
            difficultyLevel: data.difficultyLevel,
            prerequisite: data.prerequisite,
            coursesCount: 0,
            totalDurationHours: 0,
            published: false,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };
        MOCK_PATHS = [...MOCK_PATHS, newPath];
        return Promise.resolve(newPath);
    },

    async publishLearningPath(id: number): Promise<LearningPathResponse> {
        MOCK_PATHS = MOCK_PATHS.map(p => p.id === id ? { ...p, published: true } : p);
        return Promise.resolve(MOCK_PATHS.find(p => p.id === id)!);
    },
};
