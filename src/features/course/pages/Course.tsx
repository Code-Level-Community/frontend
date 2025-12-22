import { useState, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { NavbarLoged } from "@/shared/components/NavbarLoged";
import { Button } from "@/shared/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/components/ui/tabs";
import { Card, CardContent } from "@/shared/components/ui/card";
import { Textarea } from "@/shared/components/ui/textarea";
import { Progress } from "@/shared/components/ui/progress";
import {
    ChevronLeft,
    ChevronRight,
    CheckCircle2,
    Circle,
    FileCode,
    BookOpen,
    StickyNote,
    MessageCircle,
    ThumbsUp,
    Send,
    User,
    PlayCircle,
    Users,
    Search,
    Clock,
    Heart,
    HelpCircle,
    Award,
    TrendingUp,
    Tag
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/shared/components/ui/avatar";
import { Input } from "@/shared/components/ui/input";

const Course = () => {
    const { id } = useParams();
    const [notes, setNotes] = useState("");
    const [selectedLesson, setSelectedLesson] = useState(0);
    const [replyingTo, setReplyingTo] = useState<number | null>(null);
    const [replyText, setReplyText] = useState("");
    const [newQuestion, setNewQuestion] = useState("");
    const [mainView, setMainView] = useState<"lessons" | "forum">("lessons");
    const [searchQuery, setSearchQuery] = useState("");
    const [forumFilter, setForumFilter] = useState<"recent" | "popular" | "unanswered">("recent");

    const forumPosts = [
        {
            id: 1,
            author: "Maria Silva",
            avatar: "",
            question: "Qual a diferença entre display: flex e display: grid? Quando devo usar cada um?",
            timestamp: "2 horas atrás",
            likes: 12,
            answers: [
                {
                    id: 1,
                    author: "João Pedro",
                    avatar: "",
                    content: "Flexbox é ideal para layouts unidimensionais (linha OU coluna), enquanto Grid é melhor para layouts bidimensionais (linhas E colunas). Use flex para componentes simples como barras de navegação, e grid para layouts de página completos!",
                    timestamp: "1 hora atrás",
                    likes: 8,
                    isInstructor: false,
                },
                {
                    id: 2,
                    author: "Prof. Carlos",
                    avatar: "",
                    content: "Excelente pergunta! Complementando: Flexbox distribui espaço entre itens em um eixo, Grid permite controle preciso de linhas e colunas. Na prática, você pode combinar os dois!",
                    timestamp: "45 min atrás",
                    likes: 15,
                    isInstructor: true,
                },
            ],
        },
        {
            id: 2,
            author: "Lucas Oliveira",
            avatar: "",
            question: "Estou com dificuldade em centralizar elementos verticalmente. Alguém pode ajudar?",
            timestamp: "5 horas atrás",
            likes: 8,
            answers: [
                {
                    id: 3,
                    author: "Ana Costa",
                    avatar: "",
                    content: "Usa display: flex no container pai, depois justify-content: center e align-items: center. Funciona perfeitamente!",
                    timestamp: "4 horas atrás",
                    likes: 6,
                    isInstructor: false,
                },
            ],
        },
        {
            id: 3,
            author: "Fernanda Lima",
            avatar: "",
            question: "O que significa 'box-sizing: border-box'? Vi que é muito usado mas não entendi bem.",
            timestamp: "1 dia atrás",
            likes: 20,
            answers: [],
        },
    ];

    const communityStats = {
        activeMembers: 234,
        answeredQuestions: 89,
        responseRate: 94,
    };

    const topContributors = [
        { name: "Prof. Carlos", answers: 45, isInstructor: true },
        { name: "João Pedro", answers: 23, isInstructor: false },
        { name: "Ana Costa", answers: 18, isInstructor: false },
    ];

    const popularTags = ["CSS", "HTML", "Flexbox", "Grid", "Responsivo", "JavaScript"];

    const filteredPosts = useMemo(() => {
        let posts = [...forumPosts];

        // Search filter
        if (searchQuery.trim()) {
            const query = searchQuery.toLowerCase();
            posts = posts.filter(
                (post) =>
                    post.question.toLowerCase().includes(query) ||
                    post.author.toLowerCase().includes(query)
            );
        }

        // Sort filter
        switch (forumFilter) {
            case "popular":
                posts.sort((a, b) => b.likes - a.likes);
                break;
            case "unanswered":
                posts = posts.filter((post) => post.answers.length === 0);
                break;
            case "recent":
            default:
                // Already in recent order
                break;
        }

        return posts;
    }, [forumPosts, searchQuery, forumFilter]);

    const unansweredCount = forumPosts.filter((p) => p.answers.length === 0).length;

    const handleReply = (postId: number) => {
        if (replyText.trim()) {
            console.log("Resposta enviada:", { postId, text: replyText });
            setReplyText("");
            setReplyingTo(null);
        }
    };

    const handleNewQuestion = () => {
        if (newQuestion.trim()) {
            console.log("Nova pergunta:", newQuestion);
            setNewQuestion("");
        }
    };

    const course = {
        title: "Fundamentos do Desenvolvimento Web",
        progress: 65,
        lessons: [
            { id: 1, title: "Introdução ao HTML", duration: "15 min", completed: true },
            { id: 2, title: "Estrutura básica de uma página", duration: "20 min", completed: true },
            { id: 3, title: "Tags e elementos HTML", duration: "25 min", completed: true },
            { id: 4, title: "CSS: Estilizando sua página", duration: "30 min", completed: false },
            { id: 5, title: "Layouts com Flexbox", duration: "35 min", completed: false },
        ],
        currentLesson: {
            title: "CSS: Estilizando sua página",
            videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
            description: "Aprenda a estilizar suas páginas web com CSS, desde cores e fontes até layouts modernos.",
        },
        challenges: [
            {
                id: 1,
                title: "Desafio 1: Criar um card de perfil",
                description: "Crie um card de perfil com foto, nome e descrição usando HTML e CSS.",
                difficulty: "Fácil",
            },
            {
                id: 2,
                title: "Desafio 2: Menu de navegação",
                description: "Desenvolva um menu de navegação responsivo com hover effects.",
                difficulty: "Médio",
            },
        ],
    };

    return (
        <div className="min-h-screen bg-background">
            <NavbarLoged />

            <div className="pt-20">
                <div className="container mx-auto px-4 py-6">
                    {/* Breadcrumb */}
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                        <Link to="/dashboard" className="hover:text-foreground">Dashboard</Link>
                        <ChevronRight className="w-4 h-4" />
                        <span className="text-foreground">{course.title}</span>
                    </div>

                    {/* Main Navigation - Aulas vs Fórum */}
                    <div className="flex items-center gap-2 mb-6">
                        <Button
                            variant={mainView === "lessons" ? "default" : "outline"}
                            onClick={() => setMainView("lessons")}
                            className="gap-2"
                        >
                            <PlayCircle className="w-4 h-4" />
                            Aulas
                        </Button>
                        <Button
                            variant={mainView === "forum" ? "default" : "outline"}
                            onClick={() => setMainView("forum")}
                            className="gap-2"
                        >
                            <Users className="w-4 h-4" />
                            Comunidade do Curso
                            <span className="ml-1 bg-primary-foreground/20 text-xs px-1.5 py-0.5 rounded-full">
                {forumPosts.length}
              </span>
                        </Button>
                    </div>

                    {mainView === "lessons" ? (
                        <div className="grid lg:grid-cols-3 gap-6">
                            {/* Main Content */}
                            <div className="lg:col-span-2 space-y-6">
                                {/* Video Player */}
                                <Card>
                                    <CardContent className="p-0">
                                        <div className="aspect-video bg-muted relative">
                                            <iframe
                                                className="w-full h-full"
                                                src={course.currentLesson.videoUrl}
                                                title={course.currentLesson.title}
                                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                                allowFullScreen
                                            />
                                        </div>
                                        <div className="p-6">
                                            <h1 className="text-2xl font-bold mb-2">{course.currentLesson.title}</h1>
                                            <p className="text-muted-foreground">{course.currentLesson.description}</p>

                                            <div className="flex items-center gap-4 mt-6">
                                                <Button variant="outline" className="gap-2">
                                                    <ChevronLeft className="w-4 h-4" />
                                                    Aula anterior
                                                </Button>
                                                <Button className="gap-2">
                                                    Próxima aula
                                                    <ChevronRight className="w-4 h-4" />
                                                </Button>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>

                                {/* Tabs: Desafios e Anotações */}
                                <Card>
                                    <CardContent className="p-0">
                                        <Tabs defaultValue="challenges" className="w-full">
                                            <TabsList className="w-full justify-start rounded-none border-b px-6">
                                                <TabsTrigger value="challenges" className="gap-2">
                                                    <FileCode className="w-4 h-4" />
                                                    Desafios
                                                </TabsTrigger>
                                                <TabsTrigger value="notes" className="gap-2">
                                                    <StickyNote className="w-4 h-4" />
                                                    Minhas Anotações
                                                </TabsTrigger>
                                                <TabsTrigger value="description" className="gap-2">
                                                    <BookOpen className="w-4 h-4" />
                                                    Sobre a aula
                                                </TabsTrigger>
                                            </TabsList>

                                            <div className="p-6">
                                                <TabsContent value="challenges" className="mt-0 space-y-4">
                                                    {course.challenges.map((challenge) => (
                                                        <Card key={challenge.id} className="border-l-4 border-l-primary">
                                                            <CardContent className="p-4">
                                                                <div className="flex items-start justify-between mb-2">
                                                                    <h3 className="font-semibold">{challenge.title}</h3>
                                                                    <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                                  {challenge.difficulty}
                                </span>
                                                                </div>
                                                                <p className="text-sm text-muted-foreground mb-3">
                                                                    {challenge.description}
                                                                </p>
                                                                <Button size="sm">Iniciar desafio</Button>
                                                            </CardContent>
                                                        </Card>
                                                    ))}
                                                </TabsContent>

                                                <TabsContent value="notes" className="mt-0">
                                                    <div className="space-y-4">
                                                        <div>
                                                            <p className="text-sm text-muted-foreground mb-2">
                                                                Faça suas anotações sobre esta aula
                                                            </p>
                                                            <Textarea
                                                                placeholder="Digite suas anotações aqui..."
                                                                value={notes}
                                                                onChange={(e) => setNotes(e.target.value)}
                                                                rows={8}
                                                            />
                                                        </div>
                                                        <Button>Salvar anotações</Button>
                                                    </div>
                                                </TabsContent>

                                                <TabsContent value="description" className="mt-0">
                                                    <div className="prose prose-sm max-w-none">
                                                        <p className="text-muted-foreground">
                                                            {course.currentLesson.description}
                                                        </p>
                                                        <h3 className="text-lg font-semibold mt-4 mb-2">O que você vai aprender</h3>
                                                        <ul className="space-y-2">
                                                            <li>Sintaxe básica de CSS</li>
                                                            <li>Seletores e propriedades</li>
                                                            <li>Box model e posicionamento</li>
                                                            <li>Cores, fontes e espaçamentos</li>
                                                        </ul>
                                                    </div>
                                                </TabsContent>
                                            </div>
                                        </Tabs>
                                    </CardContent>
                                </Card>
                            </div>

                            {/* Sidebar - Lista de Aulas */}
                            <div className="lg:col-span-1">
                                <Card className="sticky top-24">
                                    <CardContent className="p-6">
                                        <div className="mb-4">
                                            <h3 className="font-semibold mb-2">Progresso do Curso</h3>
                                            <Progress value={course.progress} className="h-2 mb-1" />
                                            <p className="text-sm text-muted-foreground">{course.progress}% concluído</p>
                                        </div>

                                        <div className="space-y-2">
                                            <h3 className="font-semibold mb-3">Aulas ({course.lessons.length})</h3>
                                            {course.lessons.map((lesson, index) => (
                                                <button
                                                    key={lesson.id}
                                                    onClick={() => setSelectedLesson(index)}
                                                    className={`w-full text-left p-3 rounded-lg border transition-colors ${
                                                        selectedLesson === index
                                                            ? "bg-primary/10 border-primary"
                                                            : "bg-background hover:bg-muted border-border"
                                                    }`}
                                                >
                                                    <div className="flex items-start gap-3">
                                                        {lesson.completed ? (
                                                            <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                                                        ) : (
                                                            <Circle className="w-5 h-5 text-muted-foreground shrink-0 mt-0.5" />
                                                        )}
                                                        <div className="flex-1 min-w-0">
                                                            <p className="text-sm font-medium truncate">{lesson.title}</p>
                                                            <p className="text-xs text-muted-foreground">{lesson.duration}</p>
                                                        </div>
                                                    </div>
                                                </button>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                        </div>
                    ) : (
                        /* Forum View */
                        <div className="grid lg:grid-cols-3 gap-6">
                            {/* Main Content */}
                            <div className="lg:col-span-2">
                                <div className="mb-6">
                                    <h2 className="text-2xl font-bold mb-2">Comunidade do Curso</h2>
                                    <p className="text-muted-foreground">Tire dúvidas e ajude outros alunos. Juntos aprendemos mais!</p>
                                </div>

                                {/* Search and Filters */}
                                <div className="flex flex-col sm:flex-row gap-3 mb-6">
                                    <div className="relative flex-1">
                                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                        <Input
                                            placeholder="Pesquisar perguntas..."
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                            className="pl-9"
                                        />
                                    </div>
                                    <div className="flex gap-2">
                                        <Button
                                            variant={forumFilter === "recent" ? "default" : "outline"}
                                            size="sm"
                                            onClick={() => setForumFilter("recent")}
                                            className="gap-1.5"
                                        >
                                            <Clock className="w-3.5 h-3.5" />
                                            Recentes
                                        </Button>
                                        <Button
                                            variant={forumFilter === "popular" ? "default" : "outline"}
                                            size="sm"
                                            onClick={() => setForumFilter("popular")}
                                            className="gap-1.5"
                                        >
                                            <Heart className="w-3.5 h-3.5" />
                                            Curtidos
                                        </Button>
                                        <Button
                                            variant={forumFilter === "unanswered" ? "default" : "outline"}
                                            size="sm"
                                            onClick={() => setForumFilter("unanswered")}
                                            className="gap-1.5"
                                        >
                                            <HelpCircle className="w-3.5 h-3.5" />
                                            Sem resposta
                                        </Button>
                                    </div>
                                </div>

                                {/* Nova Pergunta */}
                                <Card className="mb-6">
                                    <CardContent className="p-4">
                                        <div className="flex gap-3">
                                            <Avatar className="w-10 h-10">
                                                <AvatarImage src="" />
                                                <AvatarFallback><User className="w-5 h-5" /></AvatarFallback>
                                            </Avatar>
                                            <div className="flex-1 flex gap-2">
                                                <Input
                                                    placeholder="Tem alguma dúvida? Pergunte à comunidade..."
                                                    value={newQuestion}
                                                    onChange={(e) => setNewQuestion(e.target.value)}
                                                    onKeyDown={(e) => e.key === "Enter" && handleNewQuestion()}
                                                    className="flex-1"
                                                />
                                                <Button onClick={handleNewQuestion} className="gap-2">
                                                    <Send className="w-4 h-4" />
                                                    Publicar
                                                </Button>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>

                                {/* Lista de Perguntas */}
                                <div className="space-y-4">
                                    {filteredPosts.length === 0 ? (
                                        <Card>
                                            <CardContent className="p-8 text-center">
                                                <HelpCircle className="w-12 h-12 mx-auto text-muted-foreground mb-3" />
                                                <p className="text-muted-foreground">
                                                    {searchQuery ? "Nenhuma pergunta encontrada para sua pesquisa." : "Nenhuma pergunta sem resposta no momento."}
                                                </p>
                                            </CardContent>
                                        </Card>
                                    ) : (
                                        filteredPosts.map((post) => (
                                            <Card key={post.id} className="overflow-hidden">
                                                <CardContent className="p-5">
                                                    {/* Pergunta */}
                                                    <div className="flex gap-4">
                                                        <Avatar className="w-12 h-12">
                                                            <AvatarImage src={post.avatar} />
                                                            <AvatarFallback>{post.author.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                                                        </Avatar>
                                                        <div className="flex-1">
                                                            <div className="flex items-center gap-2 mb-2">
                                                                <span className="font-semibold">{post.author}</span>
                                                                <span className="text-sm text-muted-foreground">• {post.timestamp}</span>
                                                            </div>
                                                            <p className="mb-4">{post.question}</p>
                                                            <div className="flex items-center gap-4">
                                                                <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                                                                    <ThumbsUp className="w-4 h-4" />
                                                                    {post.likes} curtidas
                                                                </button>
                                                                <button
                                                                    onClick={() => setReplyingTo(replyingTo === post.id ? null : post.id)}
                                                                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                                                                >
                                                                    <MessageCircle className="w-4 h-4" />
                                                                    {post.answers.length} respostas
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* Respostas */}
                                                    {post.answers.length > 0 && (
                                                        <div className="mt-5 ml-16 space-y-4 border-l-2 border-border pl-5">
                                                            {post.answers.map((answer) => (
                                                                <div key={answer.id} className="flex gap-3">
                                                                    <Avatar className="w-9 h-9">
                                                                        <AvatarImage src={answer.avatar} />
                                                                        <AvatarFallback className="text-xs">{answer.author.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                                                                    </Avatar>
                                                                    <div className="flex-1">
                                                                        <div className="flex items-center gap-2 mb-1">
                                                                            <span className="font-medium">{answer.author}</span>
                                                                            {answer.isInstructor && (
                                                                                <span className="text-xs bg-primary text-primary-foreground px-2 py-0.5 rounded-full">Instrutor</span>
                                                                            )}
                                                                            <span className="text-sm text-muted-foreground">• {answer.timestamp}</span>
                                                                        </div>
                                                                        <p className="text-muted-foreground mb-2">{answer.content}</p>
                                                                        <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors">
                                                                            <ThumbsUp className="w-3 h-3" />
                                                                            {answer.likes}
                                                                        </button>
                                                                    </div>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    )}

                                                    {/* Campo de Resposta */}
                                                    {replyingTo === post.id && (
                                                        <div className="mt-4 ml-16 flex gap-2">
                                                            <Input
                                                                placeholder="Escreva sua resposta..."
                                                                value={replyText}
                                                                onChange={(e) => setReplyText(e.target.value)}
                                                                onKeyDown={(e) => e.key === "Enter" && handleReply(post.id)}
                                                                autoFocus
                                                            />
                                                            <Button onClick={() => handleReply(post.id)}>
                                                                Enviar
                                                            </Button>
                                                        </div>
                                                    )}
                                                </CardContent>
                                            </Card>
                                        ))
                                    )}
                                </div>
                            </div>

                            {/* Right Sidebar */}
                            <div className="lg:col-span-1 space-y-4">
                                {/* Estatísticas */}
                                <Card>
                                    <CardContent className="p-5">
                                        <div className="flex items-center gap-2 mb-4">
                                            <TrendingUp className="w-5 h-5 text-primary" />
                                            <h3 className="font-semibold">Estatísticas</h3>
                                        </div>
                                        <div className="space-y-3">
                                            <div className="flex justify-between items-center">
                                                <span className="text-sm text-muted-foreground">Membros ativos</span>
                                                <span className="font-semibold">{communityStats.activeMembers}</span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="text-sm text-muted-foreground">Perguntas respondidas</span>
                                                <span className="font-semibold">{communityStats.answeredQuestions}%</span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="text-sm text-muted-foreground">Taxa de resposta</span>
                                                <span className="font-semibold text-secondary">{communityStats.responseRate}%</span>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>

                                {/* Top Contribuidores */}
                                <Card>
                                    <CardContent className="p-5">
                                        <div className="flex items-center gap-2 mb-4">
                                            <Award className="w-5 h-5 text-primary" />
                                            <h3 className="font-semibold">Top Contribuidores</h3>
                                        </div>
                                        <div className="space-y-3">
                                            {topContributors.map((contributor, index) => (
                                                <div key={contributor.name} className="flex items-center gap-3">
                                                    <div className="relative">
                                                        <Avatar className="w-8 h-8">
                                                            <AvatarFallback className="text-xs">{contributor.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                                                        </Avatar>
                                                        {index === 0 && (
                                                            <span className="absolute -top-1 -right-1 text-xs">🥇</span>
                                                        )}
                                                        {index === 1 && (
                                                            <span className="absolute -top-1 -right-1 text-xs">🥈</span>
                                                        )}
                                                        {index === 2 && (
                                                            <span className="absolute -top-1 -right-1 text-xs">🥉</span>
                                                        )}
                                                    </div>
                                                    <div className="flex-1">
                                                        <div className="flex items-center gap-1.5">
                                                            <span className="text-sm font-medium">{contributor.name}</span>
                                                            {contributor.isInstructor && (
                                                                <span className="text-[10px] bg-primary text-primary-foreground px-1.5 py-0.5 rounded">Instrutor</span>
                                                            )}
                                                        </div>
                                                        <span className="text-xs text-muted-foreground">{contributor.answers} respostas</span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>

                                {/* Tópicos Populares */}
                                <Card>
                                    <CardContent className="p-5">
                                        <div className="flex items-center gap-2 mb-4">
                                            <Tag className="w-5 h-5 text-primary" />
                                            <h3 className="font-semibold">Tópicos Populares</h3>
                                        </div>
                                        <div className="flex flex-wrap gap-2">
                                            {popularTags.map((tag) => (
                                                <button
                                                    key={tag}
                                                    onClick={() => setSearchQuery(tag)}
                                                    className="px-3 py-1.5 text-sm bg-muted hover:bg-muted/80 rounded-full transition-colors"
                                                >
                                                    {tag}
                                                </button>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>

                                {/* Ajude a Comunidade */}
                                {unansweredCount > 0 && (
                                    <Card className="border-primary/50 bg-primary/5">
                                        <CardContent className="p-5">
                                            <div className="flex items-center gap-2 mb-3">
                                                <HelpCircle className="w-5 h-5 text-primary" />
                                                <h3 className="font-semibold">Ajude a Comunidade</h3>
                                            </div>
                                            <p className="text-sm text-muted-foreground mb-3">
                                                Existem <span className="font-semibold text-foreground">{unansweredCount}</span> perguntas aguardando resposta. Que tal ajudar?
                                            </p>
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                className="w-full"
                                                onClick={() => setForumFilter("unanswered")}
                                            >
                                                Ver perguntas sem resposta
                                            </Button>
                                        </CardContent>
                                    </Card>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Course;
