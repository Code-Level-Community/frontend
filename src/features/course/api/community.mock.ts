import type { QuestionResponse, AnswerResponse, QuestionCreateRequest, AnswerCreateRequest, CommunityVoteType } from './community.service';

// ── Mock data ─────────────────────────────────────────────────────────────────

let MOCK_QUESTIONS: QuestionResponse[] = [
    {
        id: 1,
        userId: '00000000-0000-0000-0000-000000000002',
        courseId: 1,
        title: 'Como funciona o Box Model no CSS?',
        content: 'Estou com dificuldades de entender o Box Model. Alguém pode explicar como margin, padding e border se relacionam?',
        upVotes: 12,
        downVotes: 0,
        answersCount: 2,
        hasAcceptedAnswer: true,
        createdAt: '2024-01-20T10:00:00',
        updatedAt: '2024-01-20T10:00:00',
    },
    {
        id: 2,
        userId: '00000000-0000-0000-0000-000000000002',
        courseId: 1,
        title: 'Diferença entre display flex e grid?',
        content: 'Quando devo usar flexbox vs grid? Existem casos de uso específicos para cada um?',
        upVotes: 8,
        downVotes: 1,
        answersCount: 1,
        hasAcceptedAnswer: false,
        createdAt: '2024-01-21T14:00:00',
        updatedAt: '2024-01-21T14:00:00',
    },
];

let MOCK_ANSWERS: Record<number, AnswerResponse[]> = {
    1: [
        {
            id: 1,
            questionId: 1,
            userId: '00000000-0000-0000-0000-000000000003',
            content: 'O Box Model define como os elementos HTML ocupam espaço. Cada elemento tem: content (conteúdo), padding (espaçamento interno), border (borda) e margin (espaçamento externo).',
            upVotes: 10,
            downVotes: 0,
            accepted: true,
            createdAt: '2024-01-20T11:00:00',
            updatedAt: '2024-01-20T11:00:00',
        },
        {
            id: 2,
            questionId: 1,
            userId: '00000000-0000-0000-0000-000000000002',
            content: 'Complementando: use `box-sizing: border-box` para que o padding e border sejam incluídos no tamanho total do elemento.',
            upVotes: 5,
            downVotes: 0,
            accepted: false,
            createdAt: '2024-01-20T12:00:00',
            updatedAt: '2024-01-20T12:00:00',
        },
    ],
    2: [
        {
            id: 3,
            questionId: 2,
            userId: '00000000-0000-0000-0000-000000000003',
            content: 'Use flexbox para layouts em uma dimensão (linha ou coluna). Use grid para layouts em duas dimensões (linhas e colunas ao mesmo tempo).',
            upVotes: 7,
            downVotes: 0,
            accepted: false,
            createdAt: '2024-01-21T15:00:00',
            updatedAt: '2024-01-21T15:00:00',
        },
    ],
};

// ── Mock service ─────────────────────────────────────────────────────────────

export const mockCommunityService = {
    async getQuestions(courseId?: number): Promise<QuestionResponse[]> {
        const filtered = courseId ? MOCK_QUESTIONS.filter(q => q.courseId === courseId) : MOCK_QUESTIONS;
        return Promise.resolve([...filtered]);
    },

    async getQuestion(id: number): Promise<QuestionResponse> {
        const found = MOCK_QUESTIONS.find(q => q.id === id);
        if (!found) throw new Error('Question not found');
        return Promise.resolve(found);
    },

    async createQuestion(data: QuestionCreateRequest): Promise<QuestionResponse> {
        const newQ: QuestionResponse = {
            id: Date.now(),
            userId: '00000000-0000-0000-0000-000000000002',
            courseId: data.courseId,
            title: data.title,
            content: data.content,
            upVotes: 0,
            downVotes: 0,
            answersCount: 0,
            hasAcceptedAnswer: false,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };
        MOCK_QUESTIONS = [newQ, ...MOCK_QUESTIONS];
        return Promise.resolve(newQ);
    },

    async voteQuestion(id: number, voteType: CommunityVoteType): Promise<QuestionResponse> {
        MOCK_QUESTIONS = MOCK_QUESTIONS.map(q =>
            q.id === id
                ? { ...q, upVotes: voteType === 'UPVOTE' ? q.upVotes + 1 : q.upVotes, downVotes: voteType === 'DOWNVOTE' ? q.downVotes + 1 : q.downVotes }
                : q
        );
        return Promise.resolve(MOCK_QUESTIONS.find(q => q.id === id)!);
    },

    async deleteQuestion(id: number): Promise<void> {
        MOCK_QUESTIONS = MOCK_QUESTIONS.filter(q => q.id !== id);
    },

    async getAnswers(questionId: number): Promise<AnswerResponse[]> {
        return Promise.resolve(MOCK_ANSWERS[questionId] ?? []);
    },

    async createAnswer(data: AnswerCreateRequest): Promise<AnswerResponse> {
        const newA: AnswerResponse = {
            id: Date.now(),
            questionId: data.questionId,
            userId: '00000000-0000-0000-0000-000000000002',
            content: data.content,
            upVotes: 0,
            downVotes: 0,
            accepted: false,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };
        MOCK_ANSWERS[data.questionId] = [...(MOCK_ANSWERS[data.questionId] ?? []), newA];
        MOCK_QUESTIONS = MOCK_QUESTIONS.map(q =>
            q.id === data.questionId ? { ...q, answersCount: q.answersCount + 1 } : q
        );
        return Promise.resolve(newA);
    },

    async voteAnswer(id: number, voteType: CommunityVoteType): Promise<AnswerResponse> {
        for (const qId in MOCK_ANSWERS) {
            MOCK_ANSWERS[qId] = MOCK_ANSWERS[qId].map(a =>
                a.id === id
                    ? { ...a, upVotes: voteType === 'UPVOTE' ? a.upVotes + 1 : a.upVotes, downVotes: voteType === 'DOWNVOTE' ? a.downVotes + 1 : a.downVotes }
                    : a
            );
        }
        const found = Object.values(MOCK_ANSWERS).flat().find(a => a.id === id);
        if (!found) throw new Error('Answer not found');
        return Promise.resolve(found);
    },

    async acceptAnswer(id: number): Promise<AnswerResponse> {
        let found: AnswerResponse | undefined;
        for (const qId in MOCK_ANSWERS) {
            MOCK_ANSWERS[qId] = MOCK_ANSWERS[qId].map(a => {
                if (a.id === id) { found = { ...a, accepted: true }; return found; }
                return { ...a, accepted: false };
            });
        }
        if (!found) throw new Error('Answer not found');
        return Promise.resolve(found);
    },

    async deleteAnswer(id: number): Promise<void> {
        for (const qId in MOCK_ANSWERS) {
            MOCK_ANSWERS[qId] = MOCK_ANSWERS[qId].filter(a => a.id !== id);
        }
    },
};
