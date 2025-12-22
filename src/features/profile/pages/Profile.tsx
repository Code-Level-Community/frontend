import { NavbarLoged } from "@/shared/components/NavbarLoged";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { Button } from "@/shared/components/ui/button";
import { Badge } from "@/shared/components/ui/badge";
import { Progress } from "@/shared/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/components/ui/tabs";
import {
    Award,
    BookOpen,
    Clock,
    Download,
    Mail,
    MapPin,
    Trophy,
    Target,
    Flame,
    Star,
    Zap
} from "lucide-react";
import {Avatar, AvatarFallback, AvatarImage} from "@/shared/components/ui/avatar.tsx";

// Mock data - Replace with real user data
const mockUser = {
    name: "João Silva",
    email: "joao@email.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=joao",
    memberSince: "Janeiro 2024",
    level: 12,
    xp: 2450,
    nextLevelXp: 3000,
    completedCourses: 8,
    inProgressCourses: 3,
    totalHours: 47,
    streak: 15,
};

const mockCertificates = [
    {
        id: 1,
        course: "Fundamentos de Web Development",
        completedAt: "15/01/2024",
        hours: 12,
        instructor: "Prof. Maria Santos",
        code: "CERT-2024-001-WEB",
    },
    {
        id: 2,
        course: "React - Do Zero ao Avançado",
        completedAt: "10/01/2024",
        hours: 20,
        instructor: "Prof. Carlos Lima",
        code: "CERT-2024-002-REACT",
    },
    {
        id: 3,
        course: "Node.js & Express",
        completedAt: "05/01/2024",
        hours: 15,
        instructor: "Prof. Ana Costa",
        code: "CERT-2024-003-NODE",
    },
];

const mockBadges = [
    { id: 1, name: "Primeira Vitória", description: "Complete seu primeiro curso", icon: Trophy, color: "text-yellow-500" },
    { id: 2, name: "Maratonista", description: "Estude por 5 dias seguidos", icon: Flame, color: "text-orange-500" },
    { id: 3, name: "Dedicado", description: "Complete 10 lições", icon: Star, color: "text-blue-500" },
    { id: 4, name: "Speedster", description: "Complete um curso em 7 dias", icon: Zap, color: "text-purple-500" },
];

const mockInProgress = [
    { id: 1, name: "TypeScript Avançado", progress: 65, nextLesson: "Generics Avançados" },
    { id: 2, name: "Docker & Kubernetes", progress: 40, nextLesson: "Configurando Deployments" },
    { id: 3, name: "GraphQL Fundamentals", progress: 25, nextLesson: "Mutations e Queries" },
];

const Profile = () => {
    const xpProgress = (mockUser.xp / mockUser.nextLevelXp) * 100;

    return (
        <div className="min-h-screen bg-background">
            <NavbarLoged />
            <div className="container mx-auto px-4 pt-24 pb-12">
                {/* Profile Header */}
                <Card className="mb-8 border-primary/20 bg-gradient-to-br from-primary/5 via-transparent to-accent/5">
                    <CardContent className="pt-6">
                        <div className="flex flex-col md:flex-row gap-6 items-start">
                            <div className="relative">
                                <Avatar className={"w-24 h-24 rounded-full border-4 border-primary/20"}>
                                    <AvatarImage
                                        src={mockUser.avatar}
                                        alt={mockUser.name}
                                    />
                                    <AvatarFallback className={"bg-primary text-4xl"}>
                                        J
                                    </ AvatarFallback>
                                </Avatar>
                                {/*<img*/}
                                {/*    src={mockUser.avatar}*/}
                                {/*    alt={mockUser.name}*/}
                                {/*    className="w-24 h-24 rounded-full border-4 border-primary/20"*/}
                                {/*/>*/}
                                <div className="absolute -bottom-2 -right-2 bg-primary text-primary-foreground rounded-full w-10 h-10 flex items-center justify-center font-bold text-sm border-4 border-background">
                                    {mockUser.level}
                                </div>
                            </div>

                            <div className="flex-1 space-y-4">
                                <div>
                                    <h1 className="text-3xl font-bold mb-1">{mockUser.name}</h1>
                                    <p className="text-muted-foreground flex items-center gap-2">
                                        <Mail className="h-4 w-4" />
                                        {mockUser.email}
                                    </p>
                                    <p className="text-muted-foreground flex items-center gap-2 mt-1">
                                        <MapPin className="h-4 w-4" />
                                        Membro desde {mockUser.memberSince}
                                    </p>
                                </div>

                                <div className="space-y-2">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-muted-foreground">Nível {mockUser.level}</span>
                                        <span className="font-medium">{mockUser.xp} / {mockUser.nextLevelXp} XP</span>
                                    </div>
                                    <Progress value={xpProgress} className="h-3" />
                                </div>

                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    <div className="text-center p-3 bg-background/50 rounded-lg border border-border">
                                        <Trophy className="h-5 w-5 text-primary mx-auto mb-1" />
                                        <p className="text-2xl font-bold">{mockUser.completedCourses}</p>
                                        <p className="text-xs text-muted-foreground">Cursos Completos</p>
                                    </div>
                                    <div className="text-center p-3 bg-background/50 rounded-lg border border-border">
                                        <BookOpen className="h-5 w-5 text-accent mx-auto mb-1" />
                                        <p className="text-2xl font-bold">{mockUser.inProgressCourses}</p>
                                        <p className="text-xs text-muted-foreground">Em Progresso</p>
                                    </div>
                                    <div className="text-center p-3 bg-background/50 rounded-lg border border-border">
                                        <Clock className="h-5 w-5 text-primary mx-auto mb-1" />
                                        <p className="text-2xl font-bold">{mockUser.totalHours}h</p>
                                        <p className="text-xs text-muted-foreground">Horas de Estudo</p>
                                    </div>
                                    <div className="text-center p-3 bg-background/50 rounded-lg border border-border">
                                        <Flame className="h-5 w-5 text-orange-500 mx-auto mb-1" />
                                        <p className="text-2xl font-bold">{mockUser.streak}</p>
                                        <p className="text-xs text-muted-foreground">Dias Seguidos</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Tabs defaultValue="certificates" className="space-y-6">
                    <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="certificates">Certificados</TabsTrigger>
                        <TabsTrigger value="badges">Conquistas</TabsTrigger>
                        <TabsTrigger value="progress">Progresso</TabsTrigger>
                    </TabsList>

                    <TabsContent value="certificates" className="space-y-4">
                        {mockCertificates.map((cert) => (
                            <Card key={cert.id} className="group hover:border-primary/50 transition-all hover:shadow-glow">
                                <CardContent className="pt-6">
                                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                                        <div className="flex-1">
                                            <div className="flex items-start gap-4">
                                                <div className="p-3 bg-primary/10 rounded-lg">
                                                    <Award className="h-8 w-8 text-primary" />
                                                </div>
                                                <div className="space-y-2">
                                                    <h3 className="font-bold text-lg">{cert.course}</h3>
                                                    <div className="space-y-1 text-sm text-muted-foreground">
                                                        <p className="flex items-center gap-2">
                                                            <Clock className="h-4 w-4" />
                                                            {cert.hours} horas de curso
                                                        </p>
                                                        <p>Instrutor: {cert.instructor}</p>
                                                        <p>Concluído em: {cert.completedAt}</p>
                                                        <p className="font-mono text-xs">Código: {cert.code}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex flex-col gap-2 w-full md:w-auto">
                                            <Button className="w-full md:w-auto gap-2">
                                                <Download className="h-4 w-4" />
                                                Baixar PDF
                                            </Button>
                                            <Button variant="outline" className="w-full md:w-auto gap-2">
                                                <Target className="h-4 w-4" />
                                                Compartilhar
                                            </Button>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </TabsContent>

                    <TabsContent value="badges" className="space-y-4">
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                            {mockBadges.map((badge) => (
                                <Card key={badge.id} className="text-center hover:border-primary/50 transition-all hover:shadow-glow group">
                                    <CardContent className="pt-6 space-y-3">
                                        <div className="mx-auto w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                                            <badge.icon className={`h-8 w-8 ${badge.color}`} />
                                        </div>
                                        <div>
                                            <h3 className="font-bold mb-1">{badge.name}</h3>
                                            <p className="text-sm text-muted-foreground">{badge.description}</p>
                                        </div>
                                        <Badge variant="secondary">Desbloqueado</Badge>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </TabsContent>

                    <TabsContent value="progress" className="space-y-4">
                        <Card>
                            <CardHeader>
                                <CardTitle>Cursos em Andamento</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                {mockInProgress.map((course) => (
                                    <div key={course.id} className="space-y-3">
                                        <div className="flex items-start justify-between">
                                            <div>
                                                <h3 className="font-semibold mb-1">{course.name}</h3>
                                                <p className="text-sm text-muted-foreground">
                                                    Próxima lição: {course.nextLesson}
                                                </p>
                                            </div>
                                            <Badge variant="secondary">{course.progress}%</Badge>
                                        </div>
                                        <Progress value={course.progress} className="h-2" />
                                        <Button size="sm" className="w-full md:w-auto">
                                            Continuar Aprendendo
                                        </Button>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    );
};

export default Profile;
