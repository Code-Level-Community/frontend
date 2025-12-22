export type CourseRequest = {
    id: number;
    title: string;
    justification: string;
    category: string;
    requestedBy: {
        id: string;
        name: string;
        email: string;
    };
    votes: number;
    votedBy: string[];
    status: 'pending' | 'in-progress' | 'completed' | 'rejected';
    approvedAt?: string;
    assignedInstructor?: {
        id: string;
        name: string;
    };
    createdAt: string;
}

export const mockCourseRequests: CourseRequest[] = [
    {
        id: 1,
        title: "Docker e Kubernetes",
        justification: "Gostaria muito de aprender sobre Docker e Kubernetes pois são ferramentas essenciais para DevOps e estão cada vez mais requisitadas no mercado de trabalho.",
        category: "DevOps",
        requestedBy: {
            id: "user-1",
            name: "Pedro Oliveira",
            email: "pedro@email.com"
        },
        votes: 45,
        votedBy: ["user-2", "user-3", "user-4"],
        status: "pending",
        createdAt: "2024-01-20"
    },
    {
        id: 2,
        title: "Next.js 14 com App Router",
        justification: "SSR e App Router são muito requisitados no mercado. Seria ótimo ter um curso completo sobre Next.js 14 com as novas funcionalidades.",
        category: "Frontend",
        requestedBy: {
            id: "user-2",
            name: "Carla Souza",
            email: "carla@email.com"
        },
        votes: 38,
        votedBy: ["user-1", "user-3"],
        status: "in-progress",
        approvedAt: "2024-01-22",
        createdAt: "2024-01-19"
    },
    {
        id: 3,
        title: "GraphQL com Apollo",
        justification: "GraphQL está crescendo muito e seria ótimo aprender a usar com Apollo Client e Server.",
        category: "Backend",
        requestedBy: {
            id: "user-3",
            name: "João Santos",
            email: "joao@email.com"
        },
        votes: 22,
        votedBy: ["user-1"],
        status: "completed",
        approvedAt: "2024-01-15",
        assignedInstructor: {
            id: "instructor-1",
            name: "Maria Silva"
        },
        createdAt: "2024-01-10"
    },
    {
        id: 4,
        title: "Testes com Jest e Testing Library",
        justification: "Testes automatizados são fundamentais para qualquer desenvolvedor profissional.",
        category: "Testing",
        requestedBy: {
            id: "user-4",
            name: "Ana Costa",
            email: "ana@email.com"
        },
        votes: 15,
        votedBy: [],
        status: "rejected",
        createdAt: "2024-01-18"
    }
];
