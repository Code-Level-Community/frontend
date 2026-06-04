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
  ChevronDown,
  CheckCircle2,
  Circle,
  FileCode,
  BookOpen,
  StickyNote,
  MessageCircle,
  ThumbsUp,
  ThumbsDown,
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
  Tag,
  FlaskConical,
  Star,
  FolderOpen, Info
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/shared/components/ui/avatar";
import { Input } from "@/shared/components/ui/input";
import { type CourseFlag, FLAG_CONFIG } from "@/shared/types/course";
import { CourseFlagBadge } from "@/shared/components/CourseFlagBadge";

const Course = () => {
  const { id } = useParams();
  const [notes, setNotes] = useState("");
  const [selectedLesson, setSelectedLesson] = useState(0);
  const [replyingTo, setReplyingTo] = useState<number | null>(null);
  const [replyText, setReplyText] = useState("");
  const [newQuestion, setNewQuestion] = useState("");
  const [mainView, setMainView] = useState<"lessons" | "forum" | "feedback">("lessons");
  const [searchQuery, setSearchQuery] = useState("");
  const [forumFilter, setForumFilter] = useState<"recent" | "popular" | "unanswered">("recent");
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
  const [lessonLikes, setLessonLikes] = useState<Record<number, "like" | "dislike" | null>>({});
  const [expandedModules, setExpandedModules] = useState<number[]>([1]); // Module 1 expanded by default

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

  // Mock: determinar flag do curso baseado no ID (em produção viria do backend)
  const getCourseFlag = (courseId: string | undefined): CourseFlag | undefined => {
    const flagMap: Record<string, CourseFlag> = {
      "nodejs-backend": "experimental",
      "react-fundamentals": "community-approved",
      "web-basics": "expert-approved",
    };
    return courseId ? flagMap[courseId] : undefined;
  };

  const courseFlag = getCourseFlag(id);
  const isExperimental = courseFlag === "experimental";

  const handleLessonFeedback = (lessonId: number, type: "like" | "dislike") => {
    setLessonLikes(prev => ({
      ...prev,
      [lessonId]: prev[lessonId] === type ? null : type
    }));
  };

  const course = {
    title: "Fundamentos do Desenvolvimento Web",
    progress: 65,
    flag: courseFlag,
    likes: 85,
    modules: [
      {
        id: 1,
        title: "Introdução ao Desenvolvimento Web",
        lessons: [
          { id: 1, title: "Bem-vindo ao curso", duration: "5 min", completed: true },
          { id: 2, title: "O que é desenvolvimento web?", duration: "10 min", completed: true },
          { id: 3, title: "Ferramentas necessárias", duration: "15 min", completed: true },
        ],
      },
      {
        id: 2,
        title: "HTML: Estruturando Páginas",
        lessons: [
          { id: 4, title: "Introdução ao HTML", duration: "15 min", completed: true },
          { id: 5, title: "Estrutura básica de uma página", duration: "20 min", completed: true },
          { id: 6, title: "Tags e elementos HTML", duration: "25 min", completed: true },
          { id: 7, title: "Formulários e inputs", duration: "20 min", completed: false },
        ],
      },
      {
        id: 3,
        title: "CSS: Estilização",
        lessons: [
          { id: 8, title: "Introdução ao CSS", duration: "15 min", completed: false },
          { id: 9, title: "Seletores e propriedades", duration: "20 min", completed: false },
          { id: 10, title: "Box Model", duration: "25 min", completed: false },
          { id: 11, title: "Layouts com Flexbox", duration: "35 min", completed: false },
          { id: 12, title: "CSS Grid", duration: "30 min", completed: false },
        ],
      },
      {
        id: 4,
        title: "Projeto Prático",
        lessons: [
          { id: 13, title: "Planejando o projeto", duration: "10 min", completed: false },
          { id: 14, title: "Desenvolvendo a estrutura", duration: "45 min", completed: false },
          { id: 15, title: "Estilizando o projeto", duration: "45 min", completed: false },
          { id: 16, title: "Finalizando e deploy", duration: "20 min", completed: false },
        ],
      },
    ],
    currentLesson: {
      title: "CSS: Estilizando sua página",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      description: "Aprenda a estilizar suas páginas web com CSS, desde cores e fontes até layouts modernos.",
    },
    challenges: [
      // {
      //   id: 1,
      //   title: "Desafio 1: Criar um card de perfil",
      //   description: "Crie um card de perfil com foto, nome e descrição usando HTML e CSS.",
      //   difficulty: "Fácil",
      // },
      // {
      //   id: 2,
      //   title: "Desafio 2: Menu de navegação",
      //   description: "Desenvolva um menu de navegação responsivo com hover effects.",
      //   difficulty: "Médio",
      // },
    ],
  };

  // Flatten lessons for feedback view and counting
  const allLessons = course.modules.flatMap(m => m.lessons);
  const totalLessons = allLessons.length;
  const completedLessons = allLessons.filter(l => l.completed).length;

  const toggleModule = (moduleId: number) => {
    setExpandedModules(prev =>
      prev.includes(moduleId)
        ? prev.filter(id => id !== moduleId)
        : [...prev, moduleId]
    );
  };

  const getModuleProgress = (lessons: typeof allLessons) => {
    const completed = lessons.filter(l => l.completed).length;
    return Math.round((completed / lessons.length) * 100);
  };

  return (
    <div className="min-h-screen bg-background">
      <NavbarLoged />

      <div className="pt-20">
        <div className="container mx-auto px-4 py-6">
          {/* Breadcrumb + Flag */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Link to="/dashboard" className="hover:text-foreground">Dashboard</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-foreground">{course.title}</span>
            </div>
            {courseFlag && <CourseFlagBadge flag={courseFlag} />}
          </div>

          {/* Experimental Course Banner */}
          {isExperimental && (
            <div className="mb-6 p-4 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-start gap-3">
              <FlaskConical className="w-5 h-5 text-amber-600 dark:text-amber-400 mt-0.5" />
              <div>
                <h3 className="font-semibold text-amber-700 dark:text-amber-300">Curso Experimental</h3>
                <p className="text-sm text-amber-600/80 dark:text-amber-400/80">
                  Este curso está em avaliação pela comunidade. O fórum está desabilitado, mas seu feedback é muito importante para o instrutor!
                </p>
              </div>
            </div>
          )}

          {/* Main Navigation - Aulas vs Fórum/Feedback */}
          <div className="flex items-center gap-2 mb-6">
            <Button
              variant={mainView === "lessons" ? "default" : "outline"}
              onClick={() => setMainView("lessons")}
              className="gap-2"
            >
              <PlayCircle className="w-4 h-4" />
              Aulas
            </Button>

            {isExperimental ? (
              <Button
                variant={mainView === "feedback" ? "default" : "outline"}
                onClick={() => setMainView("feedback")}
                className="gap-2"
              >
                <Star className="w-4 h-4" />
                Avaliar Curso
              </Button>
            ) : (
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
            )}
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
                          <div className="mb-6 p-4 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-start gap-3">
                            <Info className="w-5 h-5 text-amber-600 dark:text-amber-400 mt-0.5" />
                            <div>
                              <p className="text-sm text-amber-600/80 dark:text-amber-400/80">
                                Esta funcionalidade está sendo planejada e estará aqui em breve!
                              </p>
                            </div>
                          </div>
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

              {/* Sidebar - Lista de Módulos e Aulas */}
              <div className="lg:col-span-1">
                <Card className="sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto">
                  <CardContent className="p-6">
                    <div className="mb-4">
                      <h3 className="font-semibold mb-2">Progresso do Curso</h3>
                      <Progress value={course.progress} className="h-2 mb-1" />
                      <p className="text-sm text-muted-foreground">
                        {completedLessons} de {totalLessons} aulas concluídas ({course.progress}%)
                      </p>
                    </div>

                    <div className="space-y-3">
                      <h3 className="font-semibold">Módulos ({course.modules.length})</h3>

                      {course.modules.map((module) => {
                        const isExpanded = expandedModules.includes(module.id);
                        const moduleProgress = getModuleProgress(module.lessons);
                        const moduleCompleted = module.lessons.filter(l => l.completed).length;

                        return (
                          <div key={module.id} className="border border-border rounded-lg overflow-hidden">
                            {/* Module Header */}
                            <button
                              onClick={() => toggleModule(module.id)}
                              className="w-full flex items-center justify-between p-3 bg-muted/50 hover:bg-muted transition-colors"
                            >
                              <div className="flex items-center gap-2 flex-1 min-w-0">
                                <FolderOpen className="w-4 h-4 text-primary shrink-0" />
                                <div className="text-left flex-1 min-w-0">
                                  <p className="text-sm font-medium truncate">{module.title}</p>
                                  <p className="text-xs text-muted-foreground">
                                    {moduleCompleted}/{module.lessons.length} aulas • {moduleProgress}%
                                  </p>
                                </div>
                              </div>
                              <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                            </button>

                            {/* Module Lessons */}
                            {isExpanded && (
                              <div className="p-2 space-y-1 bg-background">
                                {module.lessons.map((lesson, lessonIndex) => {
                                  const globalIndex = course.modules
                                    .slice(0, course.modules.indexOf(module))
                                    .reduce((acc, m) => acc + m.lessons.length, 0) + lessonIndex;

                                  return (
                                    <button
                                      key={lesson.id}
                                      onClick={() => setSelectedLesson(globalIndex)}
                                      className={`w-full text-left p-2.5 rounded-md transition-colors ${
                                        selectedLesson === globalIndex
                                          ? "bg-primary/10 border border-primary"
                                          : "hover:bg-muted border border-transparent"
                                      }`}
                                    >
                                      <div className="flex items-center gap-2.5">
                                        {lesson.completed ? (
                                          <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />
                                        ) : (
                                          <Circle className="w-4 h-4 text-muted-foreground shrink-0" />
                                        )}
                                        <div className="flex-1 min-w-0">
                                          <p className="text-sm truncate">{lesson.title}</p>
                                          <p className="text-xs text-muted-foreground">{lesson.duration}</p>
                                        </div>
                                      </div>
                                    </button>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          ) : mainView === "feedback" ? (
            /* Feedback View for Experimental Courses */
            <div className="max-w-3xl mx-auto">
              <div className="mb-8 text-center">
                <FlaskConical className="w-12 h-12 text-amber-500 mx-auto mb-4" />
                <h2 className="text-2xl font-bold mb-2">Avalie Este Curso Experimental</h2>
                <p className="text-muted-foreground">
                  Seu feedback ajuda o instrutor a melhorar o conteúdo e determina se o curso será aprovado pela comunidade.
                </p>
              </div>

              {!feedbackSubmitted ? (
                <div className="space-y-6">
                  {/* Feedback por aula */}
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-semibold mb-4 flex items-center gap-2">
                        <BookOpen className="w-5 h-5" />
                        Avaliação por Aula
                      </h3>
                      <div className="space-y-3">
                        {allLessons.map((lesson) => (
                          <div
                            key={lesson.id}
                            className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                          >
                            <div className="flex items-center gap-3">
                              {lesson.completed ? (
                                <CheckCircle2 className="w-4 h-4 text-green-500" />
                              ) : (
                                <Circle className="w-4 h-4 text-muted-foreground" />
                              )}
                              <span className="text-sm">{lesson.title}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Button
                                size="sm"
                                variant={lessonLikes[lesson.id] === "like" ? "default" : "outline"}
                                className="h-8 w-8 p-0"
                                onClick={() => handleLessonFeedback(lesson.id, "like")}
                                disabled={!lesson.completed}
                              >
                                <ThumbsUp className="w-4 h-4" />
                              </Button>
                              <Button
                                size="sm"
                                variant={lessonLikes[lesson.id] === "dislike" ? "destructive" : "outline"}
                                className="h-8 w-8 p-0"
                                onClick={() => handleLessonFeedback(lesson.id, "dislike")}
                                disabled={!lesson.completed}
                              >
                                <ThumbsDown className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Feedback geral */}
                  <Card>
                    <CardContent className="p-6 space-y-4">
                      <h3 className="font-semibold flex items-center gap-2">
                        <MessageCircle className="w-5 h-5" />
                        Feedback Geral
                      </h3>

                      <div className="space-y-4">
                        <div>
                          <label className="text-sm font-medium mb-2 block">Didática do Instrutor</label>
                          <div className="flex gap-2">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Button key={star} variant="outline" size="sm" className="h-10 w-10 p-0">
                                <Star className="w-5 h-5" />
                              </Button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label className="text-sm font-medium mb-2 block">Qualidade do Conteúdo</label>
                          <div className="flex gap-2">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Button key={star} variant="outline" size="sm" className="h-10 w-10 p-0">
                                <Star className="w-5 h-5" />
                              </Button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label className="text-sm font-medium mb-2 block">Comentários e Sugestões</label>
                          <Textarea
                            placeholder="O que você achou do curso? O que poderia melhorar?"
                            rows={4}
                          />
                        </div>
                      </div>

                      <div className="flex gap-3 pt-4">
                        <Button
                          className="flex-1 gap-2"
                          onClick={() => setFeedbackSubmitted(true)}
                        >
                          <ThumbsUp className="w-4 h-4" />
                          Apoiar Aprovação
                        </Button>
                        <Button variant="outline" className="gap-2">
                          <Send className="w-4 h-4" />
                          Enviar Feedback
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ) : (
                <Card>
                  <CardContent className="p-8 text-center">
                    <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-xl font-bold mb-2">Obrigado pelo seu feedback!</h3>
                    <p className="text-muted-foreground mb-4">
                      Seu apoio ajuda a determinar se este curso será aprovado pela comunidade.
                    </p>
                    <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                      <ThumbsUp className="w-4 h-4" />
                      <span>Este curso já tem <strong>{course.likes}</strong> apoios</span>
                    </div>
                  </CardContent>
                </Card>
              )}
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
