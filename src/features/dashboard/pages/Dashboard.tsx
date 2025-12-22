import { NavbarLoged } from "@/shared/components/NavbarLoged.tsx";
import courseWebBasics from "@/assets/course-web-basics.png";
import courseReact from "@/assets/course-react.png";
import courseNodejs from "@/assets/course-nodejs.png";
import {useAuth} from "@/features/auth/context/AuthContext.tsx";
import DashboardUser from "@/features/dashboard/components/DashboardUser.tsx";
import DashboardAdmin from "@/features/dashboard/components/DashboardAdmin.tsx";
import DashboardInstructor from "@/features/dashboard/components/DashboardInstructor.tsx";

const Dashboard = () => {
    const { hasRole } = useAuth();
    const isAdmin = hasRole("ROLE_ADMIN");
    const isInstructor = hasRole("ROLE_INSTRUCTOR");
    const myCourses = [
        {
            id: "web-basics",
            title: "Fundamentos do Desenvolvimento Web",
            description: "Aprenda HTML, CSS e JavaScript do zero com projetos práticos e desafios reais.",
            image: courseWebBasics,
            duration: "12 horas",
            lessons: 45,
            level: "Iniciante" as const,
            progress: 65,
        },
        {
            id: "react-fundamentals",
            title: "React do Zero ao Avançado",
            description: "Domine React com hooks, context API e as melhores práticas do mercado.",
            image: courseReact,
            duration: "20 horas",
            lessons: 68,
            level: "Intermediário" as const,
            progress: 23,
        },
    ];
    const allCourses = [
        {
            id: "web-basics",
            title: "Fundamentos do Desenvolvimento Web",
            description: "Aprenda HTML, CSS e JavaScript do zero com projetos práticos e desafios reais.",
            image: courseWebBasics,
            duration: "12 horas",
            lessons: 45,
            level: "Iniciante" as const,
        },
        {
            id: "react-fundamentals",
            title: "React do Zero ao Avançado",
            description: "Domine React com hooks, context API e as melhores práticas do mercado.",
            image: courseReact,
            duration: "20 horas",
            lessons: 68,
            level: "Intermediário" as const,
        },
        {
            id: "nodejs-backend",
            title: "Backend com Node.js e APIs",
            description: "Construa APIs RESTful escaláveis com Node.js, Express e bancos de dados.",
            image: courseNodejs,
            duration: "16 horas",
            lessons: 52,
            level: "Intermediário" as const,
        },
    ];

    return (
        <div className="min-h-screen bg-background">
            <NavbarLoged />

            {isAdmin && (
                <DashboardAdmin />
            )}

            {isInstructor && (
                <DashboardInstructor />
            )}

            {!isAdmin && !isInstructor && (
                <DashboardUser
                    allCourses={allCourses}
                    myCourses={myCourses}
                />
            )}


        </div>
    );
};

export default Dashboard;
