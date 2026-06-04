import type { CourseResponse } from "@/features/course/api/course.service";
import { adaptDifficulty } from "@/features/course/api/course.service";
import { useCourses } from "@/features/course/hooks/useCourses";
import { useMyEnrollments } from "@/features/course/hooks/useEnrollments";
import type { CourseRequestResponse } from "@/features/dashboard/api/courseRequest.service";
import { CourseRequestCard } from "@/features/dashboard/components/CourseRequestCard.tsx";
import { CourseRequestModal } from "@/features/dashboard/components/CourseRequestModal.tsx";
import { useCourseRequests, useCreateCourseRequest, useVoteCourseRequest } from "@/features/dashboard/hooks/useCourseRequests";
import { useLearningPaths } from "@/features/dashboard/hooks/useLearningPaths";
import type { CourseRequest } from "@/features/dashboard/types/courseRequest.ts";
import { CourseCard } from "@/shared/components/CourseCard";
import { Badge } from "@/shared/components/ui/badge.tsx";
import { Button } from "@/shared/components/ui/button.tsx";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/components/ui/dropdown-menu";
import { Input } from "@/shared/components/ui/input.tsx";
import { Progress } from "@/shared/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/components/ui/tabs";
import { type CourseData, type CourseFlag, sortCoursesByFlag } from "@/shared/types/course.ts";
import { Lightbulb, Plus, Search, SlidersHorizontal, X } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

// ── Adapters ─────────────────────────────────────────────────────────────────

function adaptCourse(c: CourseResponse): CourseData {
    return {
        id: String(c.id),
        title: c.title,
        description: c.description,
        image: c.thumbnailUrl || '',
        duration: `${Math.round(c.totalDurationMinutes / 60)} horas`,
        lessons: c.totalLessons,
        level: adaptDifficulty(c.difficultyLevel) as 'Iniciante' | 'Intermediário' | 'Avançado',
        likes: c.totalEnrollments,
        flag: undefined,
    };
}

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

export default function DashboardUser() {
    const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
    const [votedRequests, setVotedRequests] = useState<number[]>([]);

    const [searchQuery, setSearchQuery] = useState("");
    const [levelFilter, setLevelFilter] = useState<string[]>([]);
    const [flagFilter, setFlagFilter] = useState<CourseFlag[]>([]);
    const [pathSearchQuery, setPathSearchQuery] = useState("");

    const { data: coursesData } = useCourses();
    const { data: enrollments } = useMyEnrollments();
    const { data: learningPathsData } = useLearningPaths();
    const { data: courseRequestsData } = useCourseRequests();
    const createRequestMutation = useCreateCourseRequest();
    const voteRequestMutation = useVoteCourseRequest();

    const currentUserId = "current-user";

    const allCoursesData = useMemo(() => (coursesData ?? []).map(adaptCourse), [coursesData]);

    const myCourses = useMemo(() => {
        if (!enrollments || !coursesData) return [];
        return enrollments.map(enrollment => {
            const course = coursesData.find(c => c.id === enrollment.courseId);
            if (!course) return null;
            return { ...adaptCourse(course), progress: Math.round(enrollment.progressPercentage) };
        }).filter(Boolean) as ReturnType<typeof adaptCourse>[];
    }, [enrollments, coursesData]);

    const courseRequests = useMemo(
        () => (courseRequestsData ?? []).map(adaptCourseRequest),
        [courseRequestsData]
    );

    const paths = useMemo(() => (learningPathsData ?? []).map(p => ({
        id: String(p.id),
        title: p.title,
        description: p.description,
        progress: 0,
        completed: 0,
        total: p.coursesCount,
    })), [learningPathsData]);

    const handleNewRequest = (newRequest: { title: string; justification: string; category: string }) => {
        createRequestMutation.mutate({
            title: newRequest.title,
            description: newRequest.justification,
            categoryId: 1,
        });
    };

    const handleVote = (id: number) => {
        if (votedRequests.includes(id)) return;
        voteRequestMutation.mutate({ id, voteType: 'UPVOTE' });
        setVotedRequests([...votedRequests, id]);
    };
    // Filter and sort courses
    const filteredMyCourses = useMemo(() => {
      return myCourses.filter(course => {
        const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          course.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesLevel = levelFilter.length === 0 || levelFilter.includes(course.level);
        return matchesSearch && matchesLevel;
      });
    }, [myCourses, searchQuery, levelFilter]);

    const filteredAllCourses = useMemo(() => {
      let courses = allCoursesData.filter(course => {
        const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          course.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesLevel = levelFilter.length === 0 || levelFilter.includes(course.level);
        const matchesFlag = flagFilter.length === 0 || (course.flag && flagFilter.includes(course.flag));
        return matchesSearch && matchesLevel && matchesFlag;
      });
      return sortCoursesByFlag(courses);
    }, [allCoursesData, searchQuery, levelFilter, flagFilter]);

const filteredPaths = useMemo(() => {
      return paths.filter(path =>
        path.title.toLowerCase().includes(pathSearchQuery.toLowerCase()) ||
        path.description.toLowerCase().includes(pathSearchQuery.toLowerCase())
      );
    }, [paths, pathSearchQuery]);

    const hasActiveFilters = levelFilter.length > 0 || flagFilter.length > 0;

    const clearFilters = () => {
      setSearchQuery("");
      setLevelFilter([]);
      setFlagFilter([]);
    };

    const toggleLevelFilter = (level: string) => {
      setLevelFilter(prev =>
        prev.includes(level) ? prev.filter(l => l !== level) : [...prev, level]
      );
    };

    const toggleFlagFilter = (flag: CourseFlag) => {
      setFlagFilter(prev =>
        prev.includes(flag) ? prev.filter(f => f !== flag) : [...prev, flag]
      );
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
                      {/* Search Bar */}
                      <div className="flex flex-col sm:flex-row gap-3 mb-6">
                        <div className="relative flex-1">
                          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <Input
                            placeholder="Pesquisar cursos..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-9"
                          />
                        </div>
                        <DropdownMenu modal={false}>
                          <DropdownMenuTrigger asChild>
                            <Button variant="outline" className="gap-2">
                              <SlidersHorizontal className="w-4 h-4" />
                              Filtros
                              {hasActiveFilters && (
                                <Badge variant="secondary" className="ml-1 h-5 w-5 p-0 flex items-center justify-center text-xs">
                                  {levelFilter.length + flagFilter.length}
                                </Badge>
                              )}
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-56 bg-popover">
                            <DropdownMenuLabel>Nível</DropdownMenuLabel>
                            <DropdownMenuCheckboxItem
                              checked={levelFilter.includes("Iniciante")}
                              onCheckedChange={() => toggleLevelFilter("Iniciante")}
                            >
                              Iniciante
                            </DropdownMenuCheckboxItem>
                            <DropdownMenuCheckboxItem
                              checked={levelFilter.includes("Intermediário")}
                              onCheckedChange={() => toggleLevelFilter("Intermediário")}
                            >
                              Intermediário
                            </DropdownMenuCheckboxItem>
                            <DropdownMenuCheckboxItem
                              checked={levelFilter.includes("Avançado")}
                              onCheckedChange={() => toggleLevelFilter("Avançado")}
                            >
                              Avançado
                            </DropdownMenuCheckboxItem>
                            {hasActiveFilters && (
                              <>
                                <DropdownMenuSeparator />
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="w-full justify-start text-destructive"
                                  onClick={clearFilters}
                                >
                                  <X className="w-4 h-4 mr-2" />
                                  Limpar filtros
                                </Button>
                              </>
                            )}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>

                      {/* Active Filters */}
                      {hasActiveFilters && (
                        <div className="flex flex-wrap gap-2 mb-4">
                          {levelFilter.map(level => (
                            <Badge key={level} variant="secondary" className="gap-1">
                              {level}
                              <X className="w-3 h-3 cursor-pointer" onClick={() => toggleLevelFilter(level)} />
                            </Badge>
                          ))}
                        </div>
                      )}

                      {filteredMyCourses.length > 0 ? (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                          {filteredMyCourses.map((course) => (
                            <CourseCard key={course.id} {...course} />
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-12 text-muted-foreground">
                          <Search className="w-12 h-12 mx-auto mb-4 opacity-50" />
                          <p>Nenhum curso encontrado com os filtros selecionados.</p>
                        </div>
                      )}
                    </TabsContent>

                    <TabsContent value="all-courses" className="mt-6">
                      {/* Search Bar with more filters */}
                      <div className="flex flex-col sm:flex-row gap-3 mb-6">
                        <div className="relative flex-1">
                          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <Input
                            placeholder="Pesquisar cursos..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-9"
                          />
                        </div>
                        <DropdownMenu modal={false}>
                          <DropdownMenuTrigger asChild>
                            <Button variant="outline" className="gap-2">
                              <SlidersHorizontal className="w-4 h-4" />
                              Filtros
                              {hasActiveFilters && (
                                <Badge variant="secondary" className="ml-1 h-5 w-5 p-0 flex items-center justify-center text-xs">
                                  {levelFilter.length + flagFilter.length}
                                </Badge>
                              )}
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-56 bg-popover">
                            <DropdownMenuLabel>Nível</DropdownMenuLabel>
                            <DropdownMenuCheckboxItem
                              checked={levelFilter.includes("Iniciante")}
                              onCheckedChange={() => toggleLevelFilter("Iniciante")}
                            >
                              Iniciante
                            </DropdownMenuCheckboxItem>
                            <DropdownMenuCheckboxItem
                              checked={levelFilter.includes("Intermediário")}
                              onCheckedChange={() => toggleLevelFilter("Intermediário")}
                            >
                              Intermediário
                            </DropdownMenuCheckboxItem>
                            <DropdownMenuCheckboxItem
                              checked={levelFilter.includes("Avançado")}
                              onCheckedChange={() => toggleLevelFilter("Avançado")}
                            >
                              Avançado
                            </DropdownMenuCheckboxItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuLabel>Status</DropdownMenuLabel>
                            <DropdownMenuCheckboxItem
                              checked={flagFilter.includes("experimental")}
                              onCheckedChange={() => toggleFlagFilter("experimental")}
                            >
                              🧪 Experimental
                            </DropdownMenuCheckboxItem>
                            <DropdownMenuCheckboxItem
                              checked={flagFilter.includes("community-approved")}
                              onCheckedChange={() => toggleFlagFilter("community-approved")}
                            >
                              👥 Aprovado pela Comunidade
                            </DropdownMenuCheckboxItem>
                            <DropdownMenuCheckboxItem
                              checked={flagFilter.includes("expert-approved")}
                              onCheckedChange={() => toggleFlagFilter("expert-approved")}
                            >
                              ✅ Aprovado por Expert
                            </DropdownMenuCheckboxItem>
                            {hasActiveFilters && (
                              <>
                                <DropdownMenuSeparator />
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="w-full justify-start text-destructive"
                                  onClick={clearFilters}
                                >
                                  <X className="w-4 h-4 mr-2" />
                                  Limpar filtros
                                </Button>
                              </>
                            )}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>

                      {/* Active Filters */}
                      {hasActiveFilters && (
                        <div className="flex flex-wrap gap-2 mb-4">
                          {levelFilter.map(level => (
                            <Badge key={level} variant="secondary" className="gap-1">
                              {level}
                              <X className="w-3 h-3 cursor-pointer" onClick={() => toggleLevelFilter(level)} />
                            </Badge>
                          ))}
                          {flagFilter.map(flag => (
                            <Badge key={flag} variant="secondary" className="gap-1">
                              {flag === "experimental" ? "Experimental" :
                                flag === "community-approved" ? "Aprovado Comunidade" : "Aprovado Expert"}
                              <X className="w-3 h-3 cursor-pointer" onClick={() => toggleFlagFilter(flag)} />
                            </Badge>
                          ))}
                        </div>
                      )}

                      {filteredAllCourses.length > 0 ? (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                          {filteredAllCourses.map((course) => (
                            <CourseCard key={course.id} {...course} />
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-12 text-muted-foreground">
                          <Search className="w-12 h-12 mx-auto mb-4 opacity-50" />
                          <p>Nenhum curso encontrado com os filtros selecionados.</p>
                        </div>
                      )}
                    </TabsContent>

                    <TabsContent value="paths" className="mt-6">
                      {/* Search Bar for Paths */}
                      <div className="mb-6">
                        <div className="relative max-w-md">
                          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <Input
                            placeholder="Pesquisar trilhas..."
                            value={pathSearchQuery}
                            onChange={(e) => setPathSearchQuery(e.target.value)}
                            className="pl-9"
                          />
                        </div>
                      </div>

                      {filteredPaths.length > 0 ? (
                        <div className="space-y-6">
                          {filteredPaths.map(path => (
                            <Link key={path.id} to={`/path/${path.id}`} className="block transition-all hover:scale-[1.02]">
                              <div className="bg-gradient-card border border-border rounded-lg p-6 hover:shadow-card">
                                <h3 className="text-xl font-semibold mb-2">{path.title}</h3>
                                <p className="text-muted-foreground mb-4">{path.description}</p>
                                <div className="mb-2">
                                  <div className="flex justify-between text-sm mb-1">
                                    <span className="text-muted-foreground">Progresso geral</span>
                                    <span className="font-medium">{path.progress}%</span>
                                  </div>
                                  <Progress value={path.progress} className="h-2" />
                                </div>
                                <div className="text-sm text-muted-foreground mt-4">
                                  {path.completed} de {path.total} cursos concluídos
                                </div>
                              </div>
                            </Link>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-12 text-muted-foreground">
                          <Search className="w-12 h-12 mx-auto mb-4 opacity-50" />
                          <p>Nenhuma trilha encontrada.</p>
                        </div>
                      )}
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
