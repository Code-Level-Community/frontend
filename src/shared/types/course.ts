export type CourseFlag =
  | "experimental"      // Curso aceito para divulgação, em processo avaliativo
  | "community-approved" // Aprovado pela comunidade (atingiu likes suficientes)
  | "expert-approved";   // Aprovado por um especialista

export interface CourseData {
  id: string;
  title: string;
  description: string;
  image: string;
  duration: string;
  lessons: number;
  level: "Iniciante" | "Intermediário" | "Avançado";
  flag?: CourseFlag;
  likes?: number;
  progress?: number;
  instructorId?: string;
}

// Prioridade das flags para ordenação (maior = mais prioridade)
export const FLAG_PRIORITY: Record<CourseFlag, number> = {
  "expert-approved": 3,
  "community-approved": 2,
  "experimental": 1,
};

// Configurações das flags
export const FLAG_CONFIG: Record<CourseFlag, {
  label: string;
  description: string;
  className: string;
}> = {
  "experimental": {
    label: "Experimental",
    description: "Curso em avaliação pela comunidade. Seu feedback é importante!",
    className: "bg-amber-500/10 text-amber-600 border-amber-500/30 dark:text-amber-400",
  },
  "community-approved": {
    label: "Aprovado pela Comunidade",
    description: "Este curso foi aprovado pelos alunos da plataforma.",
    className: "bg-blue-500/10 text-blue-600 border-blue-500/30 dark:text-blue-400",
  },
  "expert-approved": {
    label: "Aprovado por Expert",
    description: "Este curso foi validado por um especialista da área.",
    className: "bg-green-500/10 text-green-600 border-green-500/30 dark:text-green-400",
  },
};

// Likes necessários para aprovação pela comunidade
export const COMMUNITY_APPROVAL_THRESHOLD = 50;

// Função para ordenar cursos por prioridade de flag
export const sortCoursesByFlag = <T extends { flag?: CourseFlag }>(courses: T[]): T[] => {
  return [...courses].sort((a, b) => {
    const priorityA = a.flag ? FLAG_PRIORITY[a.flag] : 0;
    const priorityB = b.flag ? FLAG_PRIORITY[b.flag] : 0;
    return priorityB - priorityA;
  });
};
