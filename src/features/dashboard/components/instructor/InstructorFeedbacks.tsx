import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/shared/components/ui/avatar";
import { Textarea } from "@/shared/components/ui/textarea";
import { Progress } from "@/shared/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import {
  ThumbsUp,
  ThumbsDown,
  MessageSquare,
  Star,
  Filter,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Send,
  Beaker,
} from "lucide-react";
import { useToast } from "@/shared/hooks/use-toast";

// Mock de cursos experimentais
const experimentalCourses = [
  { id: 1, title: "GraphQL na Prática", totalFeedbacks: 24, avgRating: 4.2 },
  { id: 2, title: "Rust para Devs JavaScript", totalFeedbacks: 18, avgRating: 3.8 },
  { id: 3, title: "Microfrontends com Module Federation", totalFeedbacks: 12, avgRating: 4.5 },
];

// Mock de feedbacks
const mockFeedbacks = [
  {
    id: 1,
    courseId: 1,
    courseName: "GraphQL na Prática",
    student: { name: "Lucas Mendes", avatar: "" },
    rating: 5,
    type: "positive",
    category: "conteúdo",
    comment: "Excelente explicação sobre mutations e subscriptions! O exemplo prático com Apollo Client ajudou muito a entender o conceito.",
    lesson: "Módulo 3 - Mutations",
    createdAt: "2 horas atrás",
    helpful: 12,
    replied: false,
  },
  {
    id: 2,
    courseId: 1,
    courseName: "GraphQL na Prática",
    student: { name: "Amanda Rocha", avatar: "" },
    rating: 3,
    type: "suggestion",
    category: "didática",
    comment: "O conteúdo é bom, mas senti falta de mais exercícios práticos após cada aula. Seria legal ter desafios para fixar o conhecimento.",
    lesson: "Módulo 2 - Queries",
    createdAt: "5 horas atrás",
    helpful: 8,
    replied: false,
  },
  {
    id: 3,
    courseId: 2,
    courseName: "Rust para Devs JavaScript",
    student: { name: "Pedro Alves", avatar: "" },
    rating: 4,
    type: "positive",
    category: "conteúdo",
    comment: "A comparação entre os conceitos de JavaScript e Rust é muito didática. Consegui entender ownership e borrowing pela primeira vez!",
    lesson: "Módulo 4 - Ownership",
    createdAt: "1 dia atrás",
    helpful: 15,
    replied: true,
    reply: "Fico feliz que a abordagem ajudou! Vou adicionar mais exemplos comparativos nos próximos módulos.",
  },
  {
    id: 4,
    courseId: 2,
    courseName: "Rust para Devs JavaScript",
    student: { name: "Carla Fernandes", avatar: "" },
    rating: 2,
    type: "problem",
    category: "técnico",
    comment: "O código do exemplo no minuto 12:30 está dando erro de compilação. Parece que falta uma dependência no Cargo.toml.",
    lesson: "Módulo 2 - Structs",
    createdAt: "2 dias atrás",
    helpful: 5,
    replied: true,
    reply: "Obrigado por reportar! Já corrigi o código e atualizei o vídeo. Tente baixar os arquivos novamente.",
  },
  {
    id: 5,
    courseId: 3,
    courseName: "Microfrontends com Module Federation",
    student: { name: "Ricardo Souza", avatar: "" },
    rating: 5,
    type: "positive",
    category: "conteúdo",
    comment: "Melhor explicação sobre Module Federation que já vi! O projeto final integrado ficou incrível.",
    lesson: "Módulo 5 - Projeto Final",
    createdAt: "3 dias atrás",
    helpful: 22,
    replied: false,
  },
  {
    id: 6,
    courseId: 1,
    courseName: "GraphQL na Prática",
    student: { name: "Fernanda Lima", avatar: "" },
    rating: 4,
    type: "suggestion",
    category: "conteúdo",
    comment: "Seria interessante adicionar um módulo sobre caching e performance com Apollo. É um tópico que gera muitas dúvidas.",
    lesson: "Geral",
    createdAt: "4 dias atrás",
    helpful: 18,
    replied: false,
  },
];

const feedbackCategories = [
  { value: "all", label: "Todas categorias" },
  { value: "conteúdo", label: "Conteúdo" },
  { value: "didática", label: "Didática" },
  { value: "técnico", label: "Técnico" },
  { value: "sugestão", label: "Sugestão" },
];

const feedbackTypes = [
  { value: "all", label: "Todos os tipos" },
  { value: "positive", label: "Positivos" },
  { value: "suggestion", label: "Sugestões" },
  { value: "problem", label: "Problemas" },
];

export const InstructorFeedbacks = () => {
  const [selectedCourse, setSelectedCourse] = useState<string>("all");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedType, setSelectedType] = useState<string>("all");
  const [replyingTo, setReplyingTo] = useState<number | null>(null);
  const [replyText, setReplyText] = useState("");
  const [feedbacks, setFeedbacks] = useState(mockFeedbacks);
  const { toast } = useToast();

  const filteredFeedbacks = feedbacks.filter((feedback) => {
    if (selectedCourse !== "all" && feedback.courseId !== parseInt(selectedCourse)) return false;
    if (selectedCategory !== "all" && feedback.category !== selectedCategory) return false;
    if (selectedType !== "all" && feedback.type !== selectedType) return false;
    return true;
  });

  const handleReply = (feedbackId: number) => {
    if (!replyText.trim()) return;

    setFeedbacks((prev) =>
      prev.map((f) =>
        f.id === feedbackId ? { ...f, replied: true, reply: replyText } : f
      )
    );
    setReplyingTo(null);
    setReplyText("");
    toast({
      title: "Resposta enviada!",
      description: "O aluno será notificado sobre sua resposta.",
    });
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "positive":
        return <ThumbsUp className="h-4 w-4 text-secondary" />;
      case "suggestion":
        return <TrendingUp className="h-4 w-4 text-primary" />;
      case "problem":
        return <AlertTriangle className="h-4 w-4 text-destructive" />;
      default:
        return <MessageSquare className="h-4 w-4" />;
    }
  };

  const getTypeBadge = (type: string) => {
    switch (type) {
      case "positive":
        return <Badge variant="communityApproved">Positivo</Badge>;
      case "suggestion":
        return <Badge variant="secondary">Sugestão</Badge>;
      case "problem":
        return <Badge variant="destructive">Problema</Badge>;
      default:
        return <Badge variant="outline">{type}</Badge>;
    }
  };

  const totalFeedbacks = feedbacks.length;
  const positiveFeedbacks = feedbacks.filter((f) => f.type === "positive").length;
  const pendingReplies = feedbacks.filter((f) => !f.replied).length;
  const avgRating = (feedbacks.reduce((acc, f) => acc + f.rating, 0) / feedbacks.length).toFixed(1);

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                <MessageSquare className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{totalFeedbacks}</p>
                <p className="text-xs text-muted-foreground">Total de Feedbacks</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-secondary/10 flex items-center justify-center">
                <ThumbsUp className="h-5 w-5 text-secondary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{positiveFeedbacks}</p>
                <p className="text-xs text-muted-foreground">Feedbacks Positivos</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-destructive/10 flex items-center justify-center">
                <AlertTriangle className="h-5 w-5 text-destructive" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{pendingReplies}</p>
                <p className="text-xs text-muted-foreground">Aguardando Resposta</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Star className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{avgRating}</p>
                <p className="text-xs text-muted-foreground">Nota Média</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Cursos Experimentais Overview */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground flex items-center gap-2">
            <Beaker className="h-5 w-5 text-amber-500" />
            Cursos Experimentais
          </CardTitle>
          <CardDescription>
            Cursos em fase de avaliação pela comunidade
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {experimentalCourses.map((course) => (
              <div
                key={course.id}
                className="p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors cursor-pointer"
                onClick={() => setSelectedCourse(course.id.toString())}
              >
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="experimental">Experimental</Badge>
                  <div className="flex items-center gap-1 text-sm">
                    <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                    <span className="font-medium text-foreground">{course.avgRating}</span>
                  </div>
                </div>
                <h4 className="font-medium text-foreground mb-2">{course.title}</h4>
                <p className="text-sm text-muted-foreground">
                  {course.totalFeedbacks} feedbacks recebidos
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Filtros */}
      <Card className="bg-card border-border">
        <CardContent className="p-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium text-foreground">Filtros:</span>
            </div>

            <Select value={selectedCourse} onValueChange={setSelectedCourse}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Selecione o curso" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os cursos</SelectItem>
                {experimentalCourses.map((course) => (
                  <SelectItem key={course.id} value={course.id.toString()}>
                    {course.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Categoria" />
              </SelectTrigger>
              <SelectContent>
                {feedbackCategories.map((cat) => (
                  <SelectItem key={cat.value} value={cat.value}>
                    {cat.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedType} onValueChange={setSelectedType}>
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder="Tipo" />
              </SelectTrigger>
              <SelectContent>
                {feedbackTypes.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {(selectedCourse !== "all" || selectedCategory !== "all" || selectedType !== "all") && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSelectedCourse("all");
                  setSelectedCategory("all");
                  setSelectedType("all");
                }}
              >
                Limpar filtros
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Lista de Feedbacks */}
      <div className="space-y-4">
        {filteredFeedbacks.length === 0 ? (
          <Card className="p-12 text-center">
            <MessageSquare className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
            <p className="text-muted-foreground">Nenhum feedback encontrado com os filtros selecionados.</p>
          </Card>
        ) : (
          filteredFeedbacks.map((feedback) => (
            <Card
              key={feedback.id}
              className={`bg-card border-border transition-all ${
                !feedback.replied ? "border-l-4 border-l-primary" : ""
              }`}
            >
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={feedback.student.avatar} />
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {feedback.student.name.split(" ").map((n) => n[0]).join("")}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-foreground">
                            {feedback.student.name}
                          </span>
                          {getTypeBadge(feedback.type)}
                          <Badge variant="outline" className="text-xs">
                            {feedback.category}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span>{feedback.courseName}</span>
                          <span>•</span>
                          <span>{feedback.lesson}</span>
                          <span>•</span>
                          <span>{feedback.createdAt}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < feedback.rating
                                ? "text-amber-500 fill-amber-500"
                                : "text-muted-foreground"
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    <p className="text-foreground mb-3">{feedback.comment}</p>

                    <div className="flex items-center gap-4">
                      <Button variant="ghost" size="sm" className="text-muted-foreground">
                        <ThumbsUp className="h-4 w-4 mr-1" />
                        {feedback.helpful} acharam útil
                      </Button>

                      {feedback.replied ? (
                        <Badge variant="outline" className="text-secondary">
                          <CheckCircle2 className="h-3 w-3 mr-1" />
                          Respondido
                        </Badge>
                      ) : (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setReplyingTo(feedback.id)}
                        >
                          <MessageSquare className="h-4 w-4 mr-1" />
                          Responder
                        </Button>
                      )}
                    </div>

                    {/* Resposta existente */}
                    {feedback.replied && feedback.reply && (
                      <div className="mt-4 p-4 rounded-lg bg-muted/50 border-l-2 border-secondary">
                        <p className="text-sm text-muted-foreground mb-1">Sua resposta:</p>
                        <p className="text-foreground">{feedback.reply}</p>
                      </div>
                    )}

                    {/* Campo de resposta */}
                    {replyingTo === feedback.id && (
                      <div className="mt-4 space-y-3">
                        <Textarea
                          placeholder="Escreva sua resposta ao aluno..."
                          value={replyText}
                          onChange={(e) => setReplyText(e.target.value)}
                          className="min-h-[100px]"
                        />
                        <div className="flex gap-2">
                          <Button onClick={() => handleReply(feedback.id)}>
                            <Send className="h-4 w-4 mr-2" />
                            Enviar Resposta
                          </Button>
                          <Button
                            variant="ghost"
                            onClick={() => {
                              setReplyingTo(null);
                              setReplyText("");
                            }}
                          >
                            Cancelar
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};
