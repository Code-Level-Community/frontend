import { CourseCard } from "@/shared/components/CourseCard";
import { Plus, Lightbulb } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/components/ui/tabs";
import { Progress } from "@/shared/components/ui/progress";
import { Link } from "react-router-dom";
import {Button} from "@/shared/components/ui/button.tsx";
import {useState} from "react";
import {CourseRequestCard} from "@/features/dashboard/components/CourseRequestCard.tsx";
import {CourseRequestModal} from "@/features/dashboard/components/CourseRequestModal.tsx";
import type {CourseRequest} from "@/features/dashboard/types/courseRequest.ts";

export default function DashboardUser({ myCourses, allCourses }) {
    const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
    const [courseRequests, setCourseRequests] = useState<any[]>([]);
    const [votedRequests, setVotedRequests] = useState<number[]>([]);

    const currentUserId = "current-user";

    const handleNewRequest = (newRequest: { title: string; justification: string; category: string }) => {
        const request: CourseRequest = {
            id: courseRequests.length + 1,
            title: newRequest.title,
            justification: newRequest.justification,
            category: newRequest.category,
            requestedBy: {
                id: currentUserId,
                name: "Você",
                email: "user@email.com"
            },
            votes: 0,
            votedBy: [],
            status: "pending",
            createdAt: new Date().toISOString().split('T')[0]
        };
        setCourseRequests([request, ...courseRequests]);
    };

    const handleVote = (id: number) => {
        if (votedRequests.includes(id)) return;

        setCourseRequests(courseRequests.map(req =>
            req.id === id ? { ...req, votes: req.votes + 1 } : req
        ));
        setVotedRequests([...votedRequests, id]);
    };

    return (
        <div className="pt-20 pb-12">
            <div className="container mx-auto px-4">
                {/* Stats */}
                <div className="mb-12">
                    <h1 className="text-4xl font-bold mb-2">Meu Aprendizado</h1>
                    <p className="text-muted-foreground mb-6">Continue de onde parou</p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-card p-6 rounded-lg border border-border">
                            <div className="text-3xl font-bold text-primary mb-1">2</div>
                            <div className="text-sm text-muted-foreground">Cursos em andamento</div>
                        </div>
                        <div className="bg-card p-6 rounded-lg border border-border">
                            <div className="text-3xl font-bold text-secondary mb-1">48</div>
                            <div className="text-sm text-muted-foreground">Aulas concluídas</div>
                        </div>
                        <div className="bg-card p-6 rounded-lg border border-border">
                            <div className="text-3xl font-bold text-accent mb-1">12h</div>
                            <div className="text-sm text-muted-foreground">Tempo de estudo</div>
                        </div>
                    </div>
                </div>

                {/* Courses */}
                <Tabs defaultValue="my-courses" className="w-full">
                    <TabsList>
                        <TabsTrigger value="my-courses">Meus Cursos</TabsTrigger>
                        <TabsTrigger value="all-courses">Todos os Cursos</TabsTrigger>
                        <TabsTrigger value="paths">Trilhas</TabsTrigger>
                        <TabsTrigger value="requests" className="flex items-center gap-1">
                            <Lightbulb className="h-4 w-4" />
                            Solicitar Curso
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="my-courses" className="mt-6">
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {myCourses?.map((course) => (
                                <CourseCard key={course.id} {...course} />
                            ))}
                        </div>
                    </TabsContent>

                    <TabsContent value="all-courses" className="mt-6">
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {allCourses?.map((course) => (
                                <CourseCard key={course.id} {...course} />
                            ))}
                        </div>
                    </TabsContent>

                    <TabsContent value="paths" className="mt-6">
                        <div className="space-y-6">
                            <Link to="/path/fullstack" className="block transition-all hover:scale-[1.02]">
                                <div className="bg-gradient-card border border-border rounded-lg p-6 hover:shadow-card">
                                    <h3 className="text-xl font-semibold mb-2">Trilha: Desenvolvedor Full Stack</h3>
                                    <p className="text-muted-foreground mb-4">Do zero ao profissional: aprenda frontend e backend</p>

                                    <div className="mb-2">
                                        <div className="flex justify-between text-sm mb-1">
                                            <span className="text-muted-foreground">Progresso geral</span>
                                            <span className="font-medium">30%</span>
                                        </div>
                                        <Progress value={30} className="h-2" />
                                    </div>

                                    <div className="text-sm text-muted-foreground mt-4">3 de 10 cursos concluídos</div>
                                </div>
                            </Link>

                            <Link to="/path/frontend" className="block transition-all hover:scale-[1.02]">
                                <div className="bg-gradient-card border border-border rounded-lg p-6 hover:shadow-card">
                                    <h3 className="text-xl font-semibold mb-2">Trilha: Frontend Moderno</h3>
                                    <p className="text-muted-foreground mb-4">Domine React, TypeScript e as melhores ferramentas</p>

                                    <div className="mb-2">
                                        <div className="flex justify-between text-sm mb-1">
                                            <span className="text-muted-foreground">Progresso geral</span>
                                            <span className="font-medium">10%</span>
                                        </div>
                                        <Progress value={10} className="h-2" />
                                    </div>

                                    <div className="text-sm text-muted-foreground mt-4">1 de 8 cursos concluídos</div>
                                </div>
                            </Link>
                        </div>
                    </TabsContent>

                    <TabsContent value="requests" className="mt-6">
                        <div className="space-y-6">
                            {/* Header */}
                            <div className="flex items-center justify-between">
                                <div>
                                    <h2 className="text-2xl font-bold flex items-center gap-2">
                                        <Lightbulb className="h-6 w-6 text-primary" />
                                        Solicitar Novo Curso
                                    </h2>
                                    <p className="text-muted-foreground">
                                        Sugira cursos que você gostaria de ver na plataforma
                                    </p>
                                </div>
                                <Button onClick={() => setIsRequestModalOpen(true)}>
                                    <Plus className="h-4 w-4 mr-2" />
                                    Nova Solicitação
                                </Button>
                            </div>

                            {/* Requests List */}
                            <div className="grid md:grid-cols-2 gap-4">
                                {courseRequests
                                    .filter(r => r.status !== 'rejected')
                                    .sort((a, b) => b.votes - a.votes)
                                    .map((request) => (
                                        <CourseRequestCard
                                            key={request.id}
                                            request={request}
                                            onVote={handleVote}
                                            hasVoted={votedRequests.includes(request.id)}
                                            currentUserId={currentUserId}
                                        />
                                    ))}
                            </div>

                            {courseRequests.filter(r => r.status !== 'rejected').length === 0 && (
                                <div className="text-center py-12 text-muted-foreground">
                                    <Lightbulb className="h-12 w-12 mx-auto mb-4 opacity-50" />
                                    <p>Nenhuma solicitação ainda. Seja o primeiro a sugerir um curso!</p>
                                </div>
                            )}
                        </div>
                    </TabsContent>
                </Tabs>
            </div>

            <CourseRequestModal
                isOpen={isRequestModalOpen}
                onClose={() => setIsRequestModalOpen(false)}
                onSubmit={handleNewRequest}
            />
        </div>
    );
}
