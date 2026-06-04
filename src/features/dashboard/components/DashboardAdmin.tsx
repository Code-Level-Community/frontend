import { useMemo, useState } from "react";
import { NavbarLoged } from "@/shared/components/NavbarLoged.tsx";
import { useCourseRequests, useApproveCourseRequest, useRejectCourseRequest } from "@/features/dashboard/hooks/useCourseRequests";
import { useUsers } from "@/features/dashboard/hooks/useUsers";
import type { CourseRequestResponse } from "@/features/dashboard/api/courseRequest.service";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/components/ui/tabs";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import {
  Users,
  BookOpen,
  Route,
  MessageSquare,
  Bug,
  TrendingUp,
  Award,
  Clock,
  ThumbsUp,
  CheckCircle,
  XCircle,
  GraduationCap,
  Briefcase,
  BarChart3
} from "lucide-react";
import { Progress } from "@/shared/components/ui/progress";
import {type InstructorApplication, mockInstructorApplications} from "@/features/home/types/instructorApplication.ts";
import type {CourseRequest} from "@/features/dashboard/types/courseRequest.ts";
import {useToast} from "@/shared/hooks/use-toast.ts";
import {InstructorApplicationDetailsModal} from "@/features/home/components/InstructorApplicationDetailsModal.tsx";
import {CourseRequestDetailsModal} from "@/features/dashboard/components/CourseRequestDetailsModal.tsx";
import {AdminAnalytics} from "@/features/dashboard/components/admin/AdminAnalytics.tsx";
import {
  type BugReport,
  BugReportDetailsModal
} from "@/features/report-bug/components/BugReportDetailsModal.tsx";

// Mock data - Replace with real API calls
const mockStats = {
    totalUsers: 1234,
    activeUsers: 89,
    coursesInProgress: 456,
    pathsInProgress: 123,
    contentRequests: 23,
    bugReports: 12,
};

const activeUsers = [
    { id: 1, name: "Maria Silva", email: "maria@email.com", course: "React Básico", progress: 75, online: true },
    { id: 2, name: "João Santos", email: "joao@email.com", course: "Node.js Avançado", progress: 45, online: true },
    { id: 3, name: "Ana Costa", email: "ana@email.com", course: "Web Básico", progress: 90, online: false },
];

const mockContentRequests = [
    { id: 1, user: "Pedro Oliveira", topic: "Docker e Kubernetes", votes: 45, date: "2024-01-20", status: "pending" },
    { id: 2, user: "Carla Souza", topic: "Next.js 14", votes: 38, date: "2024-01-19", status: "in-progress" },
    { id: 3, user: "Lucas Lima", topic: "TypeScript Avançado", votes: 32, date: "2024-01-18", status: "pending" },
];

const mockBugReports: BugReport[] = [
  { id: 1, user: "Fernanda Rocha", title: "Vídeo não carrega", description: "O vídeo da aula 5 não está carregando. Já tentei recarregar a página várias vezes mas continua sem funcionar. Estou usando o Chrome na versão mais recente.", priority: "high", date: "2024-01-21", status: "open", page: "/course/react-basico/aula-5" },
  { id: 2, user: "Ricardo Alves", title: "Erro ao salvar progresso", description: "Progresso não salva após completar quiz. Todas as vezes que completo o quiz da aula 3, quando volto na página meu progresso some.", priority: "critical", date: "2024-01-21", status: "in-progress", page: "/course/nodejs-avancado/quiz-3" },
  { id: 3, user: "Juliana Martins", title: "Link quebrado", description: "Link para documentação está quebrado na página de recursos do curso.", priority: "low", date: "2024-01-20", status: "resolved", page: "/course/web-basico/recursos" },
];

const applicationStatusConfig = {
    pending: { label: "Pendente", variant: "warning" as const },
    approved: { label: "Aprovado", variant: "default" as const },
    rejected: { label: "Rejeitado", variant: "destructive" as const },
};

const statusConfig = {
    pending: { label: "Pendente", icon: Clock, variant: "warning" as const },
    "in-progress": { label: "Em andamento", icon: Clock, variant: "default" as const },
    completed: { label: "Concluído", icon: CheckCircle, variant: "secondary" as const },
    rejected: { label: "Rejeitado", icon: XCircle, variant: "destructive" as const },
};

function adaptCourseRequest(r: CourseRequestResponse): CourseRequest {
    const statusMap: Record<string, CourseRequest['status']> = {
        PENDING: 'pending', IN_PROGRESS: 'in-progress', COMPLETED: 'completed', REJECTED: 'rejected',
    };
    return {
        id: r.id,
        title: r.title,
        justification: r.description,
        category: String(r.categoryId),
        requestedBy: { id: r.requesterId, name: 'Usuário', email: '' },
        votes: r.upvotes - r.downvotes,
        votedBy: [],
        status: statusMap[r.status] ?? 'pending',
        approvedAt: r.approvedAt ?? undefined,
        assignedInstructor: r.assignedInstructorId ? { id: r.assignedInstructorId, name: 'Instrutor' } : undefined,
        createdAt: r.createdAt.split('T')[0],
    };
}

const DashboardAdmin = () => {
    const [selectedTab, setSelectedTab] = useState("overview");
    const [selectedRequest, setSelectedRequest] = useState<CourseRequest | null>(null);
    const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);

    const { data: courseRequestsData } = useCourseRequests();
    const { data: usersData } = useUsers();
    const approveMutation = useApproveCourseRequest();
    const rejectMutation = useRejectCourseRequest();

    const courseRequests = useMemo(
        () => (courseRequestsData ?? []).map(adaptCourseRequest),
        [courseRequestsData]
    );

    const activeUsers = useMemo(() =>
        (usersData ?? []).slice(0, 5).map((u, i) => ({
            id: i + 1,
            name: u.fullName || u.username,
            email: u.email,
            course: 'N/A',
            progress: 0,
            online: false,
        })),
        [usersData]
    );
    const [statusFilter, setStatusFilter] = useState<string>("all");

    const [instructorApplications, setInstructorApplications] = useState<InstructorApplication[]>(mockInstructorApplications);
    const [selectedApplication, setSelectedApplication] = useState<InstructorApplication | null>(null);
    const [isApplicationModalOpen, setIsApplicationModalOpen] = useState(false);
    const [applicationStatusFilter, setApplicationStatusFilter] = useState<string>("all");

    const [bugReports, setBugReports] = useState<BugReport[]>(mockBugReports);
    const [selectedBug, setSelectedBug] = useState<BugReport | null>(null);
    const [isBugModalOpen, setIsBugModalOpen] = useState(false);

    const { toast } = useToast();

    const handleApprove = (id: number) => {
        approveMutation.mutate(id, {
            onSuccess: () => {
                setIsDetailsModalOpen(false);
                toast({ title: "Solicitação aprovada!", description: "A vaga foi divulgada para os instrutores." });
            },
        });
    };

    const handleReject = (id: number) => {
        rejectMutation.mutate(id, {
            onSuccess: () => {
                setIsDetailsModalOpen(false);
                toast({ title: "Solicitação rejeitada", description: "A solicitação foi marcada como rejeitada.", variant: "destructive" });
            },
        });
    };

    const openDetails = (request: CourseRequest) => {
        setSelectedRequest(request);
        setIsDetailsModalOpen(true);
    };

    const filteredRequests = statusFilter === "all"
        ? courseRequests
        : courseRequests.filter(r => r.status === statusFilter);

    // Instructor Application Handlers
    const handleApproveApplication = (id: number) => {
        setInstructorApplications(instructorApplications.map(app =>
            app.id === id
                ? { ...app, status: "approved" as const, reviewedAt: new Date().toISOString().split('T')[0], reviewedBy: "Admin User" }
                : app
        ));
        setIsApplicationModalOpen(false);
        toast({
            title: "Instrutor aprovado!",
            description: "O candidato agora pode acessar a área de instrutor.",
        });
    };

    const handleRejectApplication = (id: number) => {
        setInstructorApplications(instructorApplications.map(app =>
            app.id === id
                ? { ...app, status: "rejected" as const, reviewedAt: new Date().toISOString().split('T')[0], reviewedBy: "Admin User" }
                : app
        ));
        setIsApplicationModalOpen(false);
        toast({
            title: "Candidatura rejeitada",
            description: "A candidatura foi marcada como rejeitada.",
            variant: "destructive",
        });
    };

    const openApplicationDetails = (application: InstructorApplication) => {
        setSelectedApplication(application);
        setIsApplicationModalOpen(true);
    };

    const filteredApplications = applicationStatusFilter === "all"
        ? instructorApplications
        : instructorApplications.filter(a => a.status === applicationStatusFilter);

    const pendingApplicationsCount = instructorApplications.filter(a => a.status === "pending").length;

    const handleMarkBugResolved = (id: number) => {
      setBugReports(bugReports.map(bug =>
        bug.id === id ? { ...bug, status: "resolved" as const } : bug
      ));
      setIsBugModalOpen(false);
      toast({
        title: "Bug marcado como resolvido",
        description: "O relatório foi atualizado com sucesso.",
      });
    };

    const handleMarkBugInProgress = (id: number) => {
      setBugReports(bugReports.map(bug =>
        bug.id === id ? { ...bug, status: "in-progress" as const } : bug
      ));
      setIsBugModalOpen(false);
      toast({
        title: "Bug em andamento",
        description: "O relatório foi marcado como em andamento.",
      });
    };

    const openBugDetails = (bug: BugReport) => {
      setSelectedBug(bug);
      setIsBugModalOpen(true);
    };

    return (
        <div className="min-h-screen bg-background">
            <NavbarLoged />
            <div className="container mx-auto px-4 pt-20 pb-12">
                <div className="mb-8">
                    <h1 className="text-4xl font-bold mb-2 bg-gradient-hero bg-clip-text text-transparent">
                        Painel Administrativo
                    </h1>
                    <p className="text-muted-foreground">Gerencie e monitore sua plataforma</p>
                </div>

                <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
                  <TabsList className="flex flex-wrap h-auto gap-1 p-1 w-full md:w-auto md:inline-flex">
                    <TabsTrigger value="overview" className="text-xs sm:text-sm px-2 sm:px-3">
                      Visão Geral
                    </TabsTrigger>
                    <TabsTrigger value="analytics" className="flex items-center gap-1 text-xs sm:text-sm px-2 sm:px-3">
                      <BarChart3 className="h-3 w-3 sm:h-4 sm:w-4" />
                      <span className="hidden xs:inline">Analytics</span>
                      <span className="xs:hidden">Stats</span>
                    </TabsTrigger>
                    <TabsTrigger value="users" className="text-xs sm:text-sm px-2 sm:px-3">
                      Usuários
                    </TabsTrigger>
                    <TabsTrigger value="requests" className="text-xs sm:text-sm px-2 sm:px-3">
                      <span className="hidden sm:inline">Solicitações</span>
                      <span className="sm:hidden">Pedidos</span>
                    </TabsTrigger>
                    <TabsTrigger value="instructors" className="relative text-xs sm:text-sm px-2 sm:px-3">
                      <span className="hidden sm:inline">Instrutores</span>
                      <span className="sm:hidden">Instr.</span>
                      {pendingApplicationsCount > 0 && (
                        <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center text-[10px] sm:text-xs">
                          {pendingApplicationsCount}
                        </span>
                      )}
                    </TabsTrigger>
                    <TabsTrigger value="bugs" className="text-xs sm:text-sm px-2 sm:px-3">
                      Bugs
                    </TabsTrigger>
                  </TabsList>

                    <TabsContent value="overview" className="space-y-6">
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                            <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">Total de Usuários</CardTitle>
                                    <Users className="h-4 w-4 text-primary" />
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">{mockStats.totalUsers}</div>
                                    <p className="text-xs text-muted-foreground mt-1">
                                        <span className="text-primary">+12%</span> vs mês passado
                                    </p>
                                </CardContent>
                            </Card>

                            <Card className="border-accent/20 bg-gradient-to-br from-accent/5 to-transparent">
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">Usuários Ativos</CardTitle>
                                    <TrendingUp className="h-4 w-4 text-accent" />
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">{mockStats.activeUsers}</div>
                                    <p className="text-xs text-muted-foreground mt-1">Online agora</p>
                                </CardContent>
                            </Card>

                            <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">Cursos em Progresso</CardTitle>
                                    <BookOpen className="h-4 w-4 text-primary" />
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">{mockStats.coursesInProgress}</div>
                                    <p className="text-xs text-muted-foreground mt-1">
                                        {mockStats.pathsInProgress} trilhas ativas
                                    </p>
                                </CardContent>
                            </Card>

                            <Card className="border-accent/20 bg-gradient-to-br from-accent/5 to-transparent">
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">Pendências</CardTitle>
                                    <MessageSquare className="h-4 w-4 text-accent" />
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">
                                        {mockStats.contentRequests + mockStats.bugReports}
                                    </div>
                                    <p className="text-xs text-muted-foreground mt-1">
                                        {mockStats.contentRequests} solicitações, {mockStats.bugReports} bugs
                                    </p>
                                </CardContent>
                            </Card>
                        </div>

                        <Card>
                            <CardHeader>
                                <CardTitle>Atividade Recente</CardTitle>
                                <CardDescription>Usuários ativos e seus progressos</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {activeUsers.map((user) => (
                                        <div key={user.id} className="flex items-center gap-4">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <p className="font-medium">{user.name}</p>
                                                    {user.online && (
                                                        <Badge variant="default" className="text-xs">Online</Badge>
                                                    )}
                                                </div>
                                                <p className="text-sm text-muted-foreground">{user.course}</p>
                                                <Progress value={user.progress} className="mt-2 h-2" />
                                            </div>
                                            <div className="text-right">
                                                <p className="text-sm font-medium">{user.progress}%</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="analytics" className="space-y-6">
                      <AdminAnalytics />
                    </TabsContent>

                    <TabsContent value="users" className="space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>Usuários Ativos</CardTitle>
                                <CardDescription>Monitoramento em tempo real</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-6">
                                    {activeUsers.map((user) => (
                                        <div key={user.id} className="border-b border-border pb-4 last:border-0">
                                            <div className="flex items-start justify-between mb-3">
                                                <div>
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <h3 className="font-semibold">{user.name}</h3>
                                                        {user.online && (
                                                            <Badge variant="default">Online</Badge>
                                                        )}
                                                    </div>
                                                    <p className="text-sm text-muted-foreground">{user.email}</p>
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <div className="flex items-center justify-between text-sm">
                                                    <span className="text-muted-foreground">Curso Atual:</span>
                                                    <span className="font-medium">{user.course}</span>
                                                </div>
                                                <div className="space-y-1">
                                                    <div className="flex items-center justify-between text-sm">
                                                        <span className="text-muted-foreground">Progresso:</span>
                                                        <span className="font-medium">{user.progress}%</span>
                                                    </div>
                                                    <Progress value={user.progress} className="h-2" />
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="requests" className="space-y-6">
                        <Card>
                            <CardHeader>
                                <div className="flex items-center justify-between flex-wrap gap-4">
                                    <div>
                                        <CardTitle>Solicitações de Conteúdo</CardTitle>
                                        <CardDescription>Pedidos da comunidade para novos cursos</CardDescription>
                                    </div>
                                    <div className="flex gap-2 flex-wrap">
                                        <Button
                                            variant={statusFilter === "all" ? "default" : "outline"}
                                            size="sm"
                                            onClick={() => setStatusFilter("all")}
                                        >
                                            Todas
                                        </Button>
                                        <Button
                                            variant={statusFilter === "pending" ? "default" : "outline"}
                                            size="sm"
                                            onClick={() => setStatusFilter("pending")}
                                        >
                                            Pendentes
                                        </Button>
                                        <Button
                                            variant={statusFilter === "in-progress" ? "default" : "outline"}
                                            size="sm"
                                            onClick={() => setStatusFilter("in-progress")}
                                        >
                                            Em andamento
                                        </Button>
                                        <Button
                                            variant={statusFilter === "completed" ? "default" : "outline"}
                                            size="sm"
                                            onClick={() => setStatusFilter("completed")}
                                        >
                                            Concluídas
                                        </Button>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {filteredRequests.length === 0 ? (
                                        <p className="text-center text-muted-foreground py-8">
                                            Nenhuma solicitação encontrada com este filtro.
                                        </p>
                                    ) : (
                                        filteredRequests
                                            .sort((a, b) => b.votes - a.votes)
                                            .map((request) => {
                                                const status = statusConfig[request.status];
                                                const StatusIcon = status.icon;

                                                return (
                                                    <div key={request.id} className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors gap-4 flex-wrap">
                                                        <div className="flex-1 min-w-0">
                                                            <div className="flex items-center gap-3 flex-wrap">
                                                                <h4 className="font-medium">{request.title}</h4>
                                                                <Badge variant="outline">{request.category}</Badge>
                                                            </div>
                                                            <p className="text-sm text-muted-foreground mt-1">
                                                                Por {request.requestedBy.name} • {new Date(request.createdAt).toLocaleDateString('pt-BR')}
                                                            </p>
                                                            {request.justification && (
                                                                <p className="text-sm text-muted-foreground mt-2 line-clamp-1 italic">
                                                                    "{request.justification}"
                                                                </p>
                                                            )}
                                                        </div>
                                                        <div className="flex items-center gap-4 flex-wrap">
                                                            <div className="flex items-center gap-1 text-primary">
                                                                <ThumbsUp className="h-4 w-4" />
                                                                <span className="font-semibold">{request.votes}</span>
                                                            </div>
                                                            <Badge variant={status.variant} className="flex items-center gap-1">
                                                                <StatusIcon className="h-3 w-3" />
                                                                {status.label}
                                                            </Badge>
                                                            <Button variant="outline" size="sm" onClick={() => openDetails(request)}>
                                                                Ver detalhes
                                                            </Button>
                                                        </div>
                                                    </div>
                                                );
                                            })
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* Instructors Tab */}
                    <TabsContent value="instructors" className="space-y-6">
                        <Card>
                            <CardHeader>
                                <div className="flex items-center justify-between flex-wrap gap-4">
                                    <div>
                                        <CardTitle className="flex items-center gap-2">
                                            <GraduationCap className="h-5 w-5" />
                                            Candidaturas de Instrutor
                                        </CardTitle>
                                        <CardDescription>Gerencie as solicitações de novos instrutores</CardDescription>
                                    </div>
                                    <div className="flex gap-2 flex-wrap">
                                        <Button
                                            variant={applicationStatusFilter === "all" ? "default" : "outline"}
                                            size="sm"
                                            onClick={() => setApplicationStatusFilter("all")}
                                        >
                                            Todas ({instructorApplications.length})
                                        </Button>
                                        <Button
                                            variant={applicationStatusFilter === "pending" ? "default" : "outline"}
                                            size="sm"
                                            onClick={() => setApplicationStatusFilter("pending")}
                                        >
                                            Pendentes ({instructorApplications.filter(a => a.status === "pending").length})
                                        </Button>
                                        <Button
                                            variant={applicationStatusFilter === "approved" ? "default" : "outline"}
                                            size="sm"
                                            onClick={() => setApplicationStatusFilter("approved")}
                                        >
                                            Aprovados ({instructorApplications.filter(a => a.status === "approved").length})
                                        </Button>
                                        <Button
                                            variant={applicationStatusFilter === "rejected" ? "default" : "outline"}
                                            size="sm"
                                            onClick={() => setApplicationStatusFilter("rejected")}
                                        >
                                            Rejeitados ({instructorApplications.filter(a => a.status === "rejected").length})
                                        </Button>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {filteredApplications.length === 0 ? (
                                        <p className="text-center text-muted-foreground py-8">
                                            Nenhuma candidatura encontrada com este filtro.
                                        </p>
                                    ) : (
                                        filteredApplications.map((application) => {
                                            const status = applicationStatusConfig[application.status];

                                            return (
                                                <div key={application.id} className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors gap-4 flex-wrap">
                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex items-center gap-3 flex-wrap">
                                                            <h4 className="font-medium">{application.name}</h4>
                                                            <Badge variant="outline" className="flex items-center gap-1">
                                                                <Briefcase className="h-3 w-3" />
                                                                {application.expertise}
                                                            </Badge>
                                                            <Badge variant="secondary">
                                                                {application.yearsOfExperience} anos exp.
                                                            </Badge>
                                                        </div>
                                                        <p className="text-sm text-muted-foreground mt-1">
                                                            {application.email} • Candidatura em {new Date(application.appliedAt).toLocaleDateString('pt-BR')}
                                                        </p>
                                                        <p className="text-sm text-muted-foreground mt-2 line-clamp-1 italic">
                                                            Curso sugerido: "{application.suggestedCourse}"
                                                        </p>
                                                    </div>
                                                    <div className="flex items-center gap-3 flex-wrap">
                                                        <Badge variant={status.variant}>
                                                            {status.label}
                                                        </Badge>
                                                        <Button variant="outline" size="sm" onClick={() => openApplicationDetails(application)}>
                                                            Ver detalhes
                                                        </Button>
                                                        {application.status === "pending" && (
                                                            <>
                                                                <Button
                                                                    variant="destructive"
                                                                    size="sm"
                                                                    onClick={() => handleRejectApplication(application.id)}
                                                                >
                                                                    <XCircle className="h-4 w-4" />
                                                                </Button>
                                                                <Button
                                                                    size="sm"
                                                                    onClick={() => handleApproveApplication(application.id)}
                                                                >
                                                                    <CheckCircle className="h-4 w-4" />
                                                                </Button>
                                                            </>
                                                        )}
                                                    </div>
                                                </div>
                                            );
                                        })
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="bugs" className="space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>Relatórios de Bugs</CardTitle>
                                <CardDescription>Problemas reportados pelos usuários</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {mockBugReports.map((bug) => (
                                        <div key={bug.id} className="border border-border rounded-lg p-4 hover:border-primary/50 transition-colors">
                                            <div className="flex items-start justify-between mb-2">
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <h3 className="font-semibold">{bug.title}</h3>
                                                        <Badge
                                                            variant={
                                                                bug.priority === "critical" ? "destructive" :
                                                                    bug.priority === "high" ? "warning" : "outline"
                                                            }
                                                        >
                                                            {bug.priority === "critical" ? "Crítico" :
                                                                bug.priority === "high" ? "Alto" : "Baixo"}
                                                        </Badge>
                                                        <Badge
                                                            variant={
                                                                bug.status === "resolved" ? "secondary" :
                                                                    bug.status === "in-progress" ? "default" : "outline"
                                                            }
                                                        >
                                                            {bug.status === "resolved" ? "Resolvido" :
                                                                bug.status === "in-progress" ? "Em andamento" : "Aberto"}
                                                        </Badge>
                                                    </div>
                                                    <p className="text-sm text-muted-foreground mb-2">{bug.description}</p>
                                                    <p className="text-xs text-muted-foreground">
                                                        Reportado por {bug.user} • {bug.date}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2 mt-3">
                                                <Button size="sm" variant="outline" onClick={() => openBugDetails(bug)}>Ver detalhes</Button>
                                                {bug.status !== "resolved" && (
                                                    <Button size="sm">Marcar como resolvido</Button>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </div>

            <CourseRequestDetailsModal
                isOpen={isDetailsModalOpen}
                onClose={() => setIsDetailsModalOpen(false)}
                request={selectedRequest}
                onApprove={handleApprove}
                onReject={handleReject}
            />

            <InstructorApplicationDetailsModal
                isOpen={isApplicationModalOpen}
                onClose={() => setIsApplicationModalOpen(false)}
                application={selectedApplication}
                onApprove={handleApproveApplication}
                onReject={handleRejectApplication}
            />

            <BugReportDetailsModal
              isOpen={isBugModalOpen}
              onClose={() => setIsBugModalOpen(false)}
              bug={selectedBug}
              onMarkResolved={handleMarkBugResolved}
              onMarkInProgress={handleMarkBugInProgress}
            />
        </div>
    );
};

export default DashboardAdmin;
