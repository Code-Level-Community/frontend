export type InstructorApplication = {
    id: number;
    name: string;
    email: string;
    linkedIn?: string;
    expertise: string;
    yearsOfExperience: number;
    motivation: string;
    suggestedCourse: string;
    status: 'pending' | 'approved' | 'rejected';
    appliedAt: string;
    reviewedAt?: string;
    reviewedBy?: string;
}

export const mockInstructorApplications: InstructorApplication[] = [
    {
        id: 1,
        name: "Carlos Mendes",
        email: "carlos.mendes@email.com",
        linkedIn: "https://linkedin.com/in/carlosmendes",
        expertise: "Frontend",
        yearsOfExperience: 5,
        motivation: "Tenho paixão por ensinar e acredito que posso contribuir significativamente para a comunidade compartilhando meu conhecimento em React e TypeScript. Já ministrei workshops internos na empresa onde trabalho e recebi feedbacks muito positivos.",
        suggestedCourse: "React Hooks Avançado",
        status: "pending",
        appliedAt: "2024-01-20",
    },
    {
        id: 2,
        name: "Fernanda Costa",
        email: "fernanda.costa@email.com",
        expertise: "Backend",
        yearsOfExperience: 8,
        motivation: "Trabalho com Node.js há 8 anos e gostaria de ajudar iniciantes a entender os fundamentos de APIs RESTful. Acredito que falta conteúdo de qualidade em português sobre arquitetura de microsserviços.",
        suggestedCourse: "Microsserviços com Node.js",
        status: "pending",
        appliedAt: "2024-01-19",
    },
    {
        id: 3,
        name: "Ricardo Almeida",
        email: "ricardo.almeida@email.com",
        linkedIn: "https://linkedin.com/in/ricardoalmeida",
        expertise: "DevOps",
        yearsOfExperience: 6,
        motivation: "DevOps é uma área que cresce muito e falta material didático acessível. Quero ensinar Docker e Kubernetes de forma prática, com projetos reais que os alunos possam usar em seus portfólios.",
        suggestedCourse: "Docker do Zero ao Kubernetes",
        status: "approved",
        appliedAt: "2024-01-15",
        reviewedAt: "2024-01-17",
        reviewedBy: "Admin User",
    },
    {
        id: 4,
        name: "Juliana Santos",
        email: "juliana.santos@email.com",
        expertise: "Mobile",
        yearsOfExperience: 4,
        motivation: "Desenvolvo aplicativos mobile há 4 anos e quero compartilhar minha experiência com React Native. Muitos desenvolvedores web querem migrar para mobile e posso ajudá-los nessa transição.",
        suggestedCourse: "React Native para Desenvolvedores Web",
        status: "rejected",
        appliedAt: "2024-01-10",
        reviewedAt: "2024-01-12",
        reviewedBy: "Admin User",
    },
];
