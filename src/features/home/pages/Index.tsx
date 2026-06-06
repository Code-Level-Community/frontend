import courseNodejs from "@/assets/course-nodejs.png";
import courseReact from "@/assets/course-react.png";
import courseWebBasics from "@/assets/course-web-basics.png";
import heroBg from "@/assets/hero-bg.png";
import { useAuth } from "@/features/auth/context/AuthContext.tsx";
import { InstructorApplicationModal } from "@/features/home/components/InstructorApplicationModal.tsx";
import { Navbar } from "@/features/home/components/NavBar";
import { CourseCard } from "@/shared/components/CourseCard";
import { Button } from "@/shared/components/ui/button";
import { ArrowRight, Code2, Github, GraduationCap, Heart, Target, Users, Zap } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const Index = () => {
    const {isAuthenticated} = useAuth();
    const [isApplicationModalOpen, setIsApplicationModalOpen] = useState(false);
    const handleApplicationSubmit = (application: {
        name: string;
        email: string;
        linkedIn?: string;
        expertise: string;
        yearsOfExperience: number;
        motivation: string;
        suggestedCourse: string;
    }) => {
        console.log("Nova candidatura de instrutor:", application);
        // In a real app, this would send to the backend
    };

    const featuredCourses = [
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
            <Navbar />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 overflow-hidden">
                <div
                    className="absolute inset-0 z-0 opacity-20"
                    style={{
                        backgroundImage: `url(${heroBg})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                    }}
                />
                <div className="absolute inset-0 z-0 bg-gradient-to-b from-background/50 to-background" />

                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                            <Zap className="w-4 h-4" />
                            <span className="text-sm font-medium">Aprenda programação na prática</span>
                        </div>

                        <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-in fade-in slide-in-from-bottom-5 duration-700">
                            Eleve seu nível em{" "}
                            <span className="bg-gradient-hero bg-clip-text text-transparent">
                Desenvolvimento Web
              </span>
                        </h1>

                        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-6 duration-1000">
                            Cursos práticos e gratuitos com vídeos, desafios e projetos reais.
                            Aprenda do básico ao avançado no seu próprio ritmo.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in slide-in-from-bottom-7 duration-1200">
                            <Link to={
                                isAuthenticated ? `/dashboard` : `/auth`
                            }>
                                <Button variant="hero" size="lg" className="gap-2">
                                    Começar agora
                                    <ArrowRight className="w-5 h-5" />
                                </Button>
                            </Link>
                            {
                                !isAuthenticated && (
                                    <Link to="/auth#signup">
                                        <Button variant="outline" size="lg">
                                            Criar conta grátis
                                        </Button>
                                    </Link>
                                )
                            }

                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 bg-muted/30">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="text-center p-6">
                            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                                <Code2 className="w-6 h-6 text-primary" />
                            </div>
                            <h3 className="text-xl font-semibold mb-2">100% Prático</h3>
                            <p className="text-muted-foreground">
                                Aprenda construindo projetos reais e resolvendo desafios práticos
                            </p>
                        </div>

                        <div className="text-center p-6">
                            <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                                <Target className="w-6 h-6 text-secondary" />
                            </div>
                            <h3 className="text-xl font-semibold mb-2">Trilhas Guiadas</h3>
                            <p className="text-muted-foreground">
                                Siga trilhas de aprendizado estruturadas do iniciante ao avançado
                            </p>
                        </div>

                        <div className="text-center p-6">
                            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                                <Zap className="w-6 h-6 text-accent" />
                            </div>
                            <h3 className="text-xl font-semibold mb-2">Totalmente Gratuito</h3>
                            <p className="text-muted-foreground">
                                Todo o conteúdo é gratuito e sempre será. Invista no seu futuro
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Courses */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            Cursos em Destaque
                        </h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Comece sua jornada com nossos cursos mais populares
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {featuredCourses.map((course) => (
                            <CourseCard key={course.id} {...course} />
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <Link to="/dashboard">
                            <Button size="lg">Ver todos os cursos</Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Work With Us Section */}
            <section className="py-20 bg-muted/30">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full mb-4">
                            <Heart className="w-4 h-4" />
                            <span className="text-sm font-medium">Open Source</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            Trabalhe Conosco
                        </h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Contribua com a comunidade de desenvolvimento. Seja através de código ou compartilhando seu conhecimento.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        {/* Contribute with Code */}
                        <div className="group relative bg-card border border-border rounded-2xl p-8 hover:border-primary/50 hover:shadow-lg transition-all duration-300">
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                            <div className="relative">
                                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                    <Code2 className="w-7 h-7 text-primary" />
                                </div>
                                <h3 className="text-xl font-bold mb-3">Contribuir com Código</h3>
                                <p className="text-muted-foreground mb-6">
                                    Ajude a melhorar a plataforma contribuindo com o código open source. Correção de bugs, novas features e documentação são sempre bem-vindos.
                                </p>
                                <ul className="space-y-2 mb-6 text-sm text-muted-foreground">
                                    <li className="flex items-center gap-2">
                                        <Github className="w-4 h-4 text-primary" />
                                        Correção de bugs
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <Github className="w-4 h-4 text-primary" />
                                        Desenvolvimento de novas features
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <Github className="w-4 h-4 text-primary" />
                                        Melhoria da documentação
                                    </li>
                                </ul>
                                <a
                                    href="https://github.com/Code-level-community"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <Button variant="outline" className="gap-2 w-full">
                                        <Github className="w-4 h-4" />
                                        Ver no GitHub
                                        <ArrowRight className="w-4 h-4" />
                                    </Button>
                                </a>
                            </div>
                        </div>

                        {/* Contribute as Instructor */}
                        <div className="group relative bg-card border border-border rounded-2xl p-8 hover:border-accent/50 hover:shadow-lg transition-all duration-300">
                            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                            <div className="relative">
                                <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                    <GraduationCap className="w-7 h-7 text-accent" />
                                </div>
                                <h3 className="text-xl font-bold mb-3">Contribuir Lecionando</h3>
                                <p className="text-muted-foreground mb-6">
                                    Compartilhe seu conhecimento lecionando cursos para a comunidade. Ajude milhares de desenvolvedores a evoluir na carreira.
                                </p>
                                <ul className="space-y-2 mb-6 text-sm text-muted-foreground">
                                    <li className="flex items-center gap-2">
                                        <Users className="w-4 h-4 text-accent" />
                                        Crie cursos completos
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <Users className="w-4 h-4 text-accent" />
                                        Ensine sua especialidade
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <Users className="w-4 h-4 text-accent" />
                                        Impacte milhares de alunos
                                    </li>
                                </ul>
                                <Button
                                    className="gap-2 w-full"
                                    onClick={() => setIsApplicationModalOpen(true)}
                                >
                                    <GraduationCap className="w-4 h-4" />
                                    Quero ser Instrutor
                                    <ArrowRight className="w-4 h-4" />
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Community Section */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mx-auto text-center">
                        <div className="inline-flex items-center gap-2 bg-[#5865F2]/10 text-[#5865F2] px-4 py-2 rounded-full mb-6">
                            <Users className="w-4 h-4" />
                            <span className="text-sm font-medium">Comunidade</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            Junte-se à nossa comunidade
                        </h2>
                        <p className="text-muted-foreground max-w-xl mx-auto mb-10">
                            Tire dúvidas, troque experiências e evolua junto com outros desenvolvedores no nosso servidor do Discord.
                        </p>

                        <a
                            href="https://discord.gg/QfTphGwsp"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-4 bg-[#5865F2] hover:bg-[#4752C4] text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-[#5865F2]/40 hover:shadow-xl hover:-translate-y-0.5"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                className="w-6 h-6"
                            >
                                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                            </svg>
                            Entrar no Discord
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </a>
                    </div>
                </div>
            </section>

            <InstructorApplicationModal
                isOpen={isApplicationModalOpen}
                onClose={() => setIsApplicationModalOpen(false)}
                onSubmit={handleApplicationSubmit}
            />
        </div>
    );
};

export default Index;
