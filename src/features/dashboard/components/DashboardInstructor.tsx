import { useState } from "react";
import { NavbarLoged } from "@/shared/components/NavbarLoged";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/components/ui/tabs";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/shared/components/ui/avatar";
import { Progress } from "@/shared/components/ui/progress";
import { CreateCourseModal, type NewCourse } from "@/features/course/components/CreateCourseModal";
import {
    Users,
    BookOpen,
    MessageSquare,
    Bell,
    TrendingUp,
    Clock,
    CheckCircle2,
    AlertCircle,
    MoreHorizontal,
    ThumbsUp,
    Reply,
    Eye,
    Plus,
    Briefcase
} from "lucide-react";
import {type CourseRequest, mockCourseRequests} from "@/features/dashboard/types/courseRequest.ts";
import {useToast} from "@/shared/hooks/use-toast.ts";
import {InstructorVacancyCard} from "@/features/dashboard/components/InstructorVacancyCard.tsx";

// Mock data for instructor courses
const publishedCourses = [
    {
        id: 1,
        title: "React do Zero ao Avançado",
        students: 1247,
        rating: 4.8,
        revenue: 12470,
        thumbnail: "/placeholder.svg",
        trend: "+12%"
    },
    {
        id: 2,
        title: "Node.js e APIs RESTful",
        students: 892,
        rating: 4.7,
        revenue: 8920,
        thumbnail: "/placeholder.svg",
        trend: "+8%"
    },
    {
        id: 3,
        title: "TypeScript na Prática",
        students: 634,
        rating: 4.9,
        revenue: 6340,
        thumbnail: "/placeholder.svg",
        trend: "+15%"
    }
];

const draftCourses = [
    {
        id: 4,
        title: "Next.js 14 - SSR e App Router",
        progress: 75,
        modules: { completed: 6, total: 8 },
        lastEdited: "2 horas atrás"
    },
    {
        id: 5,
        title: "Testes Automatizados com Jest",
        progress: 30,
        modules: { completed: 2, total: 7 },
        lastEdited: "1 dia atrás"
    },
    {
        id: 6,
        title: "Docker para Desenvolvedores",
        progress: 10,
        modules: { completed: 1, total: 10 },
        lastEdited: "3 dias atrás"
    }
];

const forumQuestions = [
    {
        id: 1,
        course: "React do Zero ao Avançado",
        student: { name: "Carlos Silva", avatar: "" },
        question: "Como posso otimizar a performance do useEffect quando tenho múltiplas dependências?",
        time: "15 min atrás",
        replies: 0,
        isUrgent: true
    },
    {
        id: 2,
        course: "Node.js e APIs RESTful",
        student: { name: "Ana Souza", avatar: "" },
        question: "Qual a melhor forma de implementar autenticação JWT com refresh token?",
        time: "1 hora atrás",
        replies: 2,
        isUrgent: false
    },
    {
        id: 3,
        course: "React do Zero ao Avançado",
        student: { name: "Pedro Lima", avatar: "" },
        question: "Diferença entre useMemo e useCallback na prática?",
        time: "3 horas atrás",
        replies: 5,
        isUrgent: false
    },
    {
        id: 4,
        course: "TypeScript na Prática",
        student: { name: "Julia Santos", avatar: "" },
        question: "Como tipar corretamente uma função genérica com múltiplos parâmetros?",
        time: "5 horas atrás",
        replies: 1,
        isUrgent: true
    }
];

const notifications = [
    {
        id: 1,
        type: "enrollment",
        message: "15 novos alunos se inscreveram em React do Zero ao Avançado",
        time: "30 min atrás",
        read: false
    },
    {
        id: 2,
        type: "review",
        message: "Nova avaliação 5 estrelas no curso Node.js e APIs RESTful",
        time: "2 horas atrás",
        read: false
    },
    {
        id: 3,
        type: "question",
        message: "3 novas perguntas aguardando resposta no fórum",
        time: "4 horas atrás",
        read: true
    },
    {
        id: 4,
        type: "payout",
        message: "Pagamento de R$ 2.450,00 processado com sucesso",
        time: "1 dia atrás",
        read: true
    },
    {
        id: 5,
        type: "milestone",
        message: "Parabéns! Seu curso React atingiu 1.000 alunos!",
        time: "2 dias atrás",
        read: true
    }
];

const DashboardInstructor = () => {
    const [activeTab, setActiveTab] = useState("overview");
    const [vacancies, setVacancies] = useState<CourseRequest[]>(
        mockCourseRequests.filter(r => r.status === "in-progress")
    );
    const { toast } = useToast();

    const handleAcceptVacancy = (id: number) => {
        setVacancies(vacancies.filter(v => v.id !== id));
        setIsCreateCourseOpen(true);
        toast({
            title: "Vaga aceita!",
            description: "Complete o cadastro do curso.",
        });
    };

    const [isCreateCourseOpen, setIsCreateCourseOpen] = useState(false);
    const [localDraftCourses, setLocalDraftCourses] = useState(draftCourses);

    const handleCourseCreated = (newCourse: NewCourse) => {
        setLocalDraftCourses(prev => [...prev, {
            id: newCourse.id,
            title: newCourse.title,
            progress: newCourse.progress,
            modules: newCourse.modules,
            lastEdited: newCourse.lastEdited,
        }]);
    };

    const totalStudents = publishedCourses.reduce((acc, course) => acc + course.students, 0);
    const totalRevenue = publishedCourses.reduce((acc, course) => acc + course.revenue, 0);
    const pendingQuestions = forumQuestions.filter(q => q.replies === 0).length;
    const unreadNotifications = notifications.filter(n => !n.read).length;

    return (
        <div className="min-h-screen bg-background">
            <NavbarLoged />

            <main className="container mx-auto px-4 pt-20 pb-12">
                <div className="mb-8">
                    <h1 className="text-4xl font-bold mb-2 bg-gradient-hero bg-clip-text text-transparent">
                        Painel do Instrutor
                    </h1>
                    <p className="text-muted-foreground">Gerencie seus cursos e interaja com seus alunos</p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    <Card className="bg-card border-border hover:shadow-md transition-shadow">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-muted-foreground">Total de Alunos</p>
                                    <p className="text-2xl font-bold text-foreground">{totalStudents.toLocaleString()}</p>
                                    <p className="text-xs text-secondary flex items-center mt-1">
                                        <TrendingUp className="w-3 h-3 mr-1" /> +11% este mês
                                    </p>
                                </div>
                                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                                    <Users className="h-6 w-6 text-primary" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-card border-border hover:shadow-md transition-shadow">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-muted-foreground">Cursos Publicados</p>
                                    <p className="text-2xl font-bold text-foreground">{publishedCourses.length}</p>
                                    <p className="text-xs text-muted-foreground mt-1">
                                        {draftCourses.length} em desenvolvimento
                                    </p>
                                </div>
                                <div className="h-12 w-12 rounded-full bg-secondary/10 flex items-center justify-center">
                                    <BookOpen className="h-6 w-6 text-secondary" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-card border-border hover:shadow-md transition-shadow">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-muted-foreground">Perguntas Pendentes</p>
                                    <p className="text-2xl font-bold text-foreground">{pendingQuestions}</p>
                                    <p className="text-xs text-destructive flex items-center mt-1">
                                        <AlertCircle className="w-3 h-3 mr-1" /> Aguardando resposta
                                    </p>
                                </div>
                                <div className="h-12 w-12 rounded-full bg-destructive/10 flex items-center justify-center">
                                    <MessageSquare className="h-6 w-6 text-destructive" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-card border-border hover:shadow-md transition-shadow">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-muted-foreground">Notificações</p>
                                    <p className="text-2xl font-bold text-foreground">{unreadNotifications}</p>
                                    <p className="text-xs text-muted-foreground mt-1">
                                        não lidas
                                    </p>
                                </div>
                                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                                    <Bell className="h-6 w-6 text-primary" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Tabs */}
                <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
                    <TabsList className="bg-muted p-1">
                        <TabsTrigger value="overview" className="data-[state=active]:bg-background">
                            <Eye className="w-4 h-4 mr-2" />
                            Visão Geral
                        </TabsTrigger>
                        <TabsTrigger value="drafts" className="data-[state=active]:bg-background">
                            <Clock className="w-4 h-4 mr-2" />
                            Em Desenvolvimento
                        </TabsTrigger>
                        <TabsTrigger value="vacancies" className="data-[state=active]:bg-background">
                            <Briefcase className="w-4 h-4 mr-2" />
                            Vagas
                            {vacancies.length > 0 && (
                                <Badge variant="destructive" className="ml-2 h-5 w-5 p-0 flex items-center justify-center text-xs">
                                    {vacancies.length}
                                </Badge>
                            )}
                        </TabsTrigger>
                        <TabsTrigger value="forum" className="data-[state=active]:bg-background">
                            <MessageSquare className="w-4 h-4 mr-2" />
                            Fórum
                            {pendingQuestions > 0 && (
                                <Badge variant="destructive" className="ml-2 h-5 w-5 p-0 flex items-center justify-center text-xs">
                                    {pendingQuestions}
                                </Badge>
                            )}
                        </TabsTrigger>
                        <TabsTrigger value="notifications" className="data-[state=active]:bg-background">
                            <Bell className="w-4 h-4 mr-2" />
                            Notificações
                            {unreadNotifications > 0 && (
                                <Badge variant="destructive" className="ml-2 h-5 w-5 p-0 flex items-center justify-center text-xs">
                                    {unreadNotifications}
                                </Badge>
                            )}
                        </TabsTrigger>
                    </TabsList>

                    {/* Overview Tab */}
                    <TabsContent value="overview" className="space-y-6">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <Card className="bg-card border-border">
                                <CardHeader>
                                    <CardTitle className="text-foreground">Seus Cursos</CardTitle>
                                    <CardDescription>Performance dos cursos publicados</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    {publishedCourses.map((course) => (
                                        <div key={course.id} className="flex items-center gap-4 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                                            <img
                                                src={course.thumbnail}
                                                alt={course.title}
                                                className="w-16 h-12 rounded object-cover bg-muted"
                                            />
                                            <div className="flex-1 min-w-0">
                                                <h4 className="font-medium text-foreground truncate">{course.title}</h4>
                                                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center">
                            <Users className="w-3 h-3 mr-1" />
                              {course.students}
                          </span>
                                                    <span>⭐ {course.rating}</span>
                                                    <span className="text-secondary">{course.trend}</span>
                                                </div>
                                            </div>
                                            <Button variant="ghost" size="icon">
                                                <MoreHorizontal className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    ))}
                                </CardContent>
                            </Card>

                            <Card className="bg-card border-border">
                                <CardHeader>
                                    <CardTitle className="text-foreground">Atividade Recente</CardTitle>
                                    <CardDescription>Últimas interações dos alunos</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    {forumQuestions.slice(0, 3).map((question) => (
                                        <div key={question.id} className="flex gap-3 p-3 rounded-lg bg-muted/50">
                                            <Avatar className="h-8 w-8">
                                                <AvatarImage src={question.student.avatar} />
                                                <AvatarFallback className="bg-primary/10 text-primary text-xs">
                                                    {question.student.name.split(' ').map(n => n[0]).join('')}
                                                </AvatarFallback>
                                            </Avatar>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm text-foreground line-clamp-2">{question.question}</p>
                                                <div className="flex items-center gap-2 mt-1">
                                                    <span className="text-xs text-muted-foreground">{question.time}</span>
                                                    <Badge variant="outline" className="text-xs">{question.course}</Badge>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </CardContent>
                            </Card>
                        </div>
                    </TabsContent>

                    {/* Drafts Tab */}
                    <TabsContent value="drafts" className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {localDraftCourses.map((course) => (
                                <Card key={course.id} className="bg-card border-border hover:shadow-md transition-shadow">
                                    <CardHeader>
                                        <div className="flex items-start justify-between">
                                            <CardTitle className="text-lg text-foreground">{course.title}</CardTitle>
                                            <Badge variant="secondary" className="bg-muted text-muted-foreground">
                                                Rascunho
                                            </Badge>
                                        </div>
                                        <CardDescription>
                                            Última edição: {course.lastEdited}
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <div>
                                            <div className="flex justify-between text-sm mb-2">
                                                <span className="text-muted-foreground">Progresso</span>
                                                <span className="text-foreground font-medium">{course.progress}%</span>
                                            </div>
                                            <Progress value={course.progress} className="h-2" />
                                        </div>
                                        <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">
                        {course.modules.completed} de {course.modules.total} módulos
                      </span>
                                            {course.progress >= 50 ? (
                                                <CheckCircle2 className="w-4 h-4 text-secondary" />
                                            ) : (
                                                <Clock className="w-4 h-4 text-muted-foreground" />
                                            )}
                                        </div>
                                        <Button className="w-full" variant="outline">
                                            Continuar Editando
                                        </Button>
                                    </CardContent>
                                </Card>
                            ))}

                            {/* Add New Course Card */}
                            <Card
                                className="bg-card border-border border-dashed hover:border-primary/50 transition-colors cursor-pointer"
                                onClick={() => setIsCreateCourseOpen(true)}
                            >
                                <CardContent className="flex flex-col items-center justify-center h-full min-h-[280px] text-muted-foreground hover:text-primary transition-colors">
                                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                                        <Plus className="h-6 w-6" />
                                    </div>
                                    <p className="font-medium">Criar Novo Curso</p>
                                    <p className="text-sm text-center mt-1">
                                        Comece a criar seu próximo curso
                                    </p>
                                </CardContent>
                            </Card>
                        </div>

                        <CreateCourseModal
                            open={isCreateCourseOpen}
                            onOpenChange={setIsCreateCourseOpen}
                            onCourseCreated={handleCourseCreated}
                        />
                    </TabsContent>

                    {/* Vacancies Tab */}
                    <TabsContent value="vacancies" className="space-y-6">
                        <div className="mb-4">
                            <h2 className="text-2xl font-bold flex items-center gap-2">
                                <Briefcase className="h-6 w-6 text-primary" />
                                Vagas para Lecionar
                            </h2>
                            <p className="text-muted-foreground">
                                Cursos aprovados pela comunidade aguardando instrutor
                            </p>
                        </div>

                        {vacancies.length === 0 ? (
                            <Card className="p-12 text-center">
                                <Briefcase className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
                                <p className="text-muted-foreground">Nenhuma vaga disponível no momento.</p>
                            </Card>
                        ) : (
                            <div className="grid md:grid-cols-2 gap-4">
                                {vacancies.map((vacancy) => (
                                    <InstructorVacancyCard
                                        key={vacancy.id}
                                        request={vacancy}
                                        onAccept={handleAcceptVacancy}
                                    />
                                ))}
                            </div>
                        )}
                    </TabsContent>

                    {/* Forum Tab */}
                    <TabsContent value="forum" className="space-y-4">
                        <Card className="bg-card border-border">
                            <CardHeader>
                                <CardTitle className="text-foreground">Fórum de Dúvidas</CardTitle>
                                <CardDescription>
                                    Responda às perguntas dos seus alunos
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {forumQuestions.map((question) => (
                                    <div
                                        key={question.id}
                                        className={`p-4 rounded-lg border transition-colors ${
                                            question.isUrgent ? 'border-destructive/50 bg-destructive/5' : 'border-border bg-muted/30'
                                        }`}
                                    >
                                        <div className="flex items-start gap-4">
                                            <Avatar className="h-10 w-10">
                                                <AvatarImage src={question.student.avatar} />
                                                <AvatarFallback className="bg-primary/10 text-primary">
                                                    {question.student.name.split(' ').map(n => n[0]).join('')}
                                                </AvatarFallback>
                                            </Avatar>
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <span className="font-medium text-foreground">{question.student.name}</span>
                                                    <Badge variant="outline" className="text-xs">{question.course}</Badge>
                                                    {question.isUrgent && question.replies === 0 && (
                                                        <Badge variant="destructive" className="text-xs">Urgente</Badge>
                                                    )}
                                                </div>
                                                <p className="text-foreground mb-2">{question.question}</p>
                                                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                                    <span>{question.time}</span>
                                                    <span className="flex items-center">
                            <Reply className="w-3 h-3 mr-1" />
                                                        {question.replies} respostas
                          </span>
                                                </div>
                                            </div>
                                            <div className="flex gap-2">
                                                <Button variant="ghost" size="sm">
                                                    <ThumbsUp className="h-4 w-4" />
                                                </Button>
                                                <Button variant="default" size="sm">
                                                    Responder
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* Notifications Tab */}
                    <TabsContent value="notifications" className="space-y-4">
                        <Card className="bg-card border-border">
                            <CardHeader>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <CardTitle className="text-foreground">Notificações</CardTitle>
                                        <CardDescription>
                                            Acompanhe todas as atualizações
                                        </CardDescription>
                                    </div>
                                    <Button variant="outline" size="sm">
                                        Marcar todas como lidas
                                    </Button>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-2">
                                {notifications.map((notification) => (
                                    <div
                                        key={notification.id}
                                        className={`p-4 rounded-lg flex items-start gap-4 transition-colors ${
                                            notification.read ? 'bg-muted/30' : 'bg-primary/5 border-l-2 border-primary'
                                        }`}
                                    >
                                        <div className={`h-10 w-10 rounded-full flex items-center justify-center ${
                                            notification.type === 'enrollment' ? 'bg-secondary/10 text-secondary' :
                                                notification.type === 'review' ? 'bg-primary/10 text-primary' :
                                                    notification.type === 'question' ? 'bg-destructive/10 text-destructive' :
                                                        notification.type === 'payout' ? 'bg-secondary/10 text-secondary' :
                                                            'bg-primary/10 text-primary'
                                        }`}>
                                            {notification.type === 'enrollment' && <Users className="h-5 w-5" />}
                                            {notification.type === 'review' && <TrendingUp className="h-5 w-5" />}
                                            {notification.type === 'question' && <MessageSquare className="h-5 w-5" />}
                                            {notification.type === 'payout' && <CheckCircle2 className="h-5 w-5" />}
                                            {notification.type === 'milestone' && <TrendingUp className="h-5 w-5" />}
                                        </div>
                                        <div className="flex-1">
                                            <p className={`text-sm ${notification.read ? 'text-muted-foreground' : 'text-foreground font-medium'}`}>
                                                {notification.message}
                                            </p>
                                            <span className="text-xs text-muted-foreground">{notification.time}</span>
                                        </div>
                                        {!notification.read && (
                                            <div className="h-2 w-2 rounded-full bg-primary" />
                                        )}
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </main>
        </div>
    );
};

export default DashboardInstructor;
