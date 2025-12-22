import { useState } from "react";
import { BookOpen, ChevronLeft, ChevronRight, Check, Plus, Trash2, Video, GripVertical } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/shared/components/ui/dialog";
import { Input } from "@/shared/components/ui/input";
import { Textarea } from "@/shared/components/ui/textarea";
import { Label } from "@/shared/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/shared/components/ui/select";
import { useToast } from "@/shared/hooks/use-toast";
import { Badge } from "@/shared/components/ui/badge";
import { Card } from "@/shared/components/ui/card";
import { ScrollArea } from "@/shared/components/ui/scroll-area";

interface CreateCourseModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onCourseCreated?: (course: NewCourse) => void;
}

type VideoItem = {
    id: string;
    title: string;
    duration: string;
}

type ModuleItem = {
    id: string;
    title: string;
    videos: VideoItem[];
}

export type NewCourse = {
    id: number;
    title: string;
    description: string;
    category: string;
    level: string;
    tags: string[];
    progress: number;
    modules: { completed: number; total: number };
    lastEdited: string;
    modulesList?: ModuleItem[];
}

const categories = [
    { value: "frontend", label: "Frontend" },
    { value: "backend", label: "Backend" },
    { value: "fullstack", label: "Fullstack" },
    { value: "devops", label: "DevOps" },
    { value: "mobile", label: "Mobile" },
    { value: "data", label: "Data Science" },
];

const levels = [
    { value: "beginner", label: "Iniciante" },
    { value: "intermediate", label: "Intermediário" },
    { value: "advanced", label: "Avançado" },
];

const steps = [
    { id: 1, title: "Informações Básicas", description: "Dados gerais do curso" },
    { id: 2, title: "Módulos e Vídeos", description: "Estruture o conteúdo" },
    { id: 3, title: "Confirmação", description: "Revise e publique" },
];

export const CreateCourseModal = ({
                                      open,
                                      onOpenChange,
                                      onCourseCreated,
                                  }: CreateCourseModalProps) => {
    const [currentStep, setCurrentStep] = useState(1);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("");
    const [level, setLevel] = useState("");
    const [tags, setTags] = useState("");
    const [modules, setModules] = useState<ModuleItem[]>([]);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { toast } = useToast();

    const resetForm = () => {
        setCurrentStep(1);
        setTitle("");
        setDescription("");
        setCategory("");
        setLevel("");
        setTags("");
        setModules([]);
    };

    const handleClose = () => {
        resetForm();
        onOpenChange(false);
    };

    const validateStep1 = () => {
        if (!title.trim() || !description.trim() || !category || !level) {
            toast({
                title: "Campos obrigatórios",
                description: "Por favor, preencha todos os campos obrigatórios.",
                variant: "destructive",
            });
            return false;
        }
        return true;
    };

    const validateStep2 = () => {
        if (modules.length === 0) {
            toast({
                title: "Adicione módulos",
                description: "Adicione pelo menos um módulo ao seu curso.",
                variant: "destructive",
            });
            return false;
        }

        const hasEmptyModule = modules.some(m => !m.title.trim());
        if (hasEmptyModule) {
            toast({
                title: "Módulo sem título",
                description: "Todos os módulos precisam ter um título.",
                variant: "destructive",
            });
            return false;
        }
        return true;
    };

    const handleNext = () => {
        if (currentStep === 1 && !validateStep1()) return;
        if (currentStep === 2 && !validateStep2()) return;
        setCurrentStep(prev => Math.min(prev + 1, 3));
    };

    const handleBack = () => {
        setCurrentStep(prev => Math.max(prev - 1, 1));
    };

    const handleSubmit = async () => {
        setIsSubmitting(true);
        await new Promise((resolve) => setTimeout(resolve, 1000));

        const totalVideos = modules.reduce((acc, m) => acc + m.videos.length, 0);

        const newCourse: NewCourse = {
            id: Date.now(),
            title,
            description,
            category,
            level,
            tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
            progress: 0,
            modules: { completed: 0, total: modules.length },
            lastEdited: "agora",
            modulesList: modules,
        };

        console.log("Course created:", newCourse);

        if (onCourseCreated) {
            onCourseCreated(newCourse);
        }

        toast({
            title: "Curso criado com sucesso!",
            description: `${modules.length} módulos e ${totalVideos} vídeos adicionados.`,
        });

        setIsSubmitting(false);
        handleClose();
    };

    const addModule = () => {
        setModules([...modules, { id: crypto.randomUUID(), title: "", videos: [] }]);
    };

    const updateModuleTitle = (moduleId: string, newTitle: string) => {
        setModules(modules.map(m => m.id === moduleId ? { ...m, title: newTitle } : m));
    };

    const removeModule = (moduleId: string) => {
        setModules(modules.filter(m => m.id !== moduleId));
    };

    const addVideo = (moduleId: string) => {
        setModules(modules.map(m => {
            if (m.id === moduleId) {
                return {
                    ...m,
                    videos: [...m.videos, { id: crypto.randomUUID(), title: "", duration: "" }]
                };
            }
            return m;
        }));
    };

    const updateVideo = (moduleId: string, videoId: string, field: "title" | "duration", value: string) => {
        setModules(modules.map(m => {
            if (m.id === moduleId) {
                return {
                    ...m,
                    videos: m.videos.map(v => v.id === videoId ? { ...v, [field]: value } : v)
                };
            }
            return m;
        }));
    };

    const removeVideo = (moduleId: string, videoId: string) => {
        setModules(modules.map(m => {
            if (m.id === moduleId) {
                return { ...m, videos: m.videos.filter(v => v.id !== videoId) };
            }
            return m;
        }));
    };

    const getCategoryLabel = (value: string) => categories.find(c => c.value === value)?.label || value;
    const getLevelLabel = (value: string) => levels.find(l => l.value === value)?.label || value;

    return (
        <Dialog open={open} onOpenChange={handleClose}>
            <DialogContent className="sm:max-w-2xl max-h-[90vh] flex flex-col">
                <DialogHeader>
                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                            <BookOpen className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                            <DialogTitle className="text-foreground">Criar Novo Curso</DialogTitle>
                            <DialogDescription>
                                Etapa {currentStep} de 3: {steps[currentStep - 1].description}
                            </DialogDescription>
                        </div>
                    </div>
                </DialogHeader>

                {/* Stepper */}
                <div className="flex items-center justify-center px-2 py-4">
                    {steps.map((step, index) => (
                        <div key={step.id} className="flex items-center">
                            <div className="flex flex-col items-center">
                                <div
                                    className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                                        currentStep > step.id
                                            ? "bg-primary text-primary-foreground"
                                            : currentStep === step.id
                                                ? "bg-primary text-primary-foreground"
                                                : "bg-muted text-muted-foreground"
                                    }`}
                                >
                                    {currentStep > step.id ? <Check className="h-5 w-5" /> : step.id}
                                </div>
                                <span className={`text-xs mt-1 hidden sm:block ${currentStep >= step.id ? "text-foreground" : "text-muted-foreground"}`}>
                  {step.title}
                </span>
                            </div>
                            {index < steps.length - 1 && (
                                <div className={`w-12 sm:w-20 h-0.5 mx-2 ${currentStep > step.id ? "bg-primary" : "bg-muted"}`} />
                            )}
                        </div>
                    ))}
                </div>

                {/* Step Content */}
                <ScrollArea className="flex-1 px-1">
                    {currentStep === 1 && (
                        <div className="space-y-5 py-2">
                            <div className="space-y-2">
                                <Label htmlFor="course-title">Título do curso *</Label>
                                <Input
                                    id="course-title"
                                    placeholder="Ex: React do Zero ao Avançado"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    className="bg-muted/50"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="course-description">Descrição *</Label>
                                <Textarea
                                    id="course-description"
                                    placeholder="Descreva o que os alunos aprenderão neste curso..."
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    className="bg-muted/50 min-h-[100px] resize-none"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>Categoria *</Label>
                                    <Select value={category} onValueChange={setCategory}>
                                        <SelectTrigger className="bg-muted/50">
                                            <SelectValue placeholder="Selecione" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {categories.map((cat) => (
                                                <SelectItem key={cat.value} value={cat.value}>
                                                    {cat.label}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-2">
                                    <Label>Nível *</Label>
                                    <Select value={level} onValueChange={setLevel}>
                                        <SelectTrigger className="bg-muted/50">
                                            <SelectValue placeholder="Selecione" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {levels.map((lvl) => (
                                                <SelectItem key={lvl.value} value={lvl.value}>
                                                    {lvl.label}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="course-tags">Tags (separadas por vírgula)</Label>
                                <Input
                                    id="course-tags"
                                    placeholder="Ex: react, hooks, typescript"
                                    value={tags}
                                    onChange={(e) => setTags(e.target.value)}
                                    className="bg-muted/50"
                                />
                            </div>
                        </div>
                    )}

                    {currentStep === 2 && (
                        <div className="space-y-4 py-2">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h4 className="font-medium">Módulos do Curso</h4>
                                    <p className="text-sm text-muted-foreground">Organize o conteúdo em módulos e vídeos</p>
                                </div>
                                <Button onClick={addModule} size="sm" variant="outline">
                                    <Plus className="h-4 w-4 mr-1" />
                                    Módulo
                                </Button>
                            </div>

                            {modules.length === 0 ? (
                                <Card className="p-8 text-center border-dashed">
                                    <Video className="h-10 w-10 mx-auto text-muted-foreground mb-3" />
                                    <p className="text-muted-foreground">Nenhum módulo adicionado</p>
                                    <p className="text-sm text-muted-foreground">Clique em "Módulo" para começar</p>
                                </Card>
                            ) : (
                                <div className="space-y-4">
                                    {modules.map((module, moduleIndex) => (
                                        <Card key={module.id} className="p-4">
                                            <div className="flex items-start gap-3">
                                                <GripVertical className="h-5 w-5 text-muted-foreground mt-2 cursor-grab" />
                                                <div className="flex-1 space-y-3">
                                                    <div className="flex items-center gap-2">
                                                        <Badge variant="secondary" className="text-xs">
                                                            Módulo {moduleIndex + 1}
                                                        </Badge>
                                                        <Input
                                                            placeholder="Título do módulo"
                                                            value={module.title}
                                                            onChange={(e) => updateModuleTitle(module.id, e.target.value)}
                                                            className="flex-1 h-8 bg-muted/50"
                                                        />
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            className="h-8 w-8 text-destructive hover:text-destructive"
                                                            onClick={() => removeModule(module.id)}
                                                        >
                                                            <Trash2 className="h-4 w-4" />
                                                        </Button>
                                                    </div>

                                                    {/* Videos */}
                                                    <div className="ml-4 space-y-2">
                                                        {module.videos.map((video, videoIndex) => (
                                                            <div key={video.id} className="flex items-center gap-2 p-2 bg-muted/30 rounded-md">
                                                                <Video className="h-4 w-4 text-muted-foreground" />
                                                                <span className="text-xs text-muted-foreground w-6">{videoIndex + 1}.</span>
                                                                <Input
                                                                    placeholder="Título do vídeo"
                                                                    value={video.title}
                                                                    onChange={(e) => updateVideo(module.id, video.id, "title", e.target.value)}
                                                                    className="flex-1 h-7 text-sm bg-background"
                                                                />
                                                                <Input
                                                                    placeholder="00:00"
                                                                    value={video.duration}
                                                                    onChange={(e) => updateVideo(module.id, video.id, "duration", e.target.value)}
                                                                    className="w-16 h-7 text-sm text-center bg-background"
                                                                />
                                                                <Button
                                                                    variant="ghost"
                                                                    size="icon"
                                                                    className="h-7 w-7 text-muted-foreground hover:text-destructive"
                                                                    onClick={() => removeVideo(module.id, video.id)}
                                                                >
                                                                    <Trash2 className="h-3 w-3" />
                                                                </Button>
                                                            </div>
                                                        ))}
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            className="text-xs h-7"
                                                            onClick={() => addVideo(module.id)}
                                                        >
                                                            <Plus className="h-3 w-3 mr-1" />
                                                            Adicionar vídeo
                                                        </Button>
                                                    </div>
                                                </div>
                                            </div>
                                        </Card>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {currentStep === 3 && (
                        <div className="space-y-6 py-2">
                            <div className="text-center pb-4">
                                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                                    <Check className="h-8 w-8 text-primary" />
                                </div>
                                <h3 className="text-lg font-semibold">Revise seu curso</h3>
                                <p className="text-sm text-muted-foreground">Confira se está tudo certo antes de criar</p>
                            </div>

                            <Card className="p-4 space-y-4">
                                <div>
                                    <Label className="text-muted-foreground text-xs">Título</Label>
                                    <p className="font-medium">{title}</p>
                                </div>
                                <div>
                                    <Label className="text-muted-foreground text-xs">Descrição</Label>
                                    <p className="text-sm text-muted-foreground">{description}</p>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <Label className="text-muted-foreground text-xs">Categoria</Label>
                                        <p className="font-medium">{getCategoryLabel(category)}</p>
                                    </div>
                                    <div>
                                        <Label className="text-muted-foreground text-xs">Nível</Label>
                                        <p className="font-medium">{getLevelLabel(level)}</p>
                                    </div>
                                </div>
                                {tags && (
                                    <div>
                                        <Label className="text-muted-foreground text-xs">Tags</Label>
                                        <div className="flex flex-wrap gap-1 mt-1">
                                            {tags.split(",").map((tag, i) => (
                                                <Badge key={i} variant="secondary" className="text-xs">
                                                    {tag.trim()}
                                                </Badge>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </Card>

                            <Card className="p-4">
                                <Label className="text-muted-foreground text-xs">Estrutura do Curso</Label>
                                <div className="mt-2 space-y-2">
                                    {modules.map((module, i) => (
                                        <div key={module.id} className="text-sm">
                                            <p className="font-medium">
                                                {i + 1}. {module.title || "Módulo sem título"}
                                            </p>
                                            {module.videos.length > 0 && (
                                                <ul className="ml-4 text-muted-foreground">
                                                    {module.videos.map((video, j) => (
                                                        <li key={video.id} className="flex items-center gap-2">
                                                            <Video className="h-3 w-3" />
                                                            {video.title || "Vídeo sem título"}
                                                            {video.duration && <span className="text-xs">({video.duration})</span>}
                                                        </li>
                                                    ))}
                                                </ul>
                                            )}
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-3 pt-3 border-t flex gap-4 text-sm text-muted-foreground">
                                    <span>{modules.length} módulos</span>
                                    <span>{modules.reduce((acc, m) => acc + m.videos.length, 0)} vídeos</span>
                                </div>
                            </Card>
                        </div>
                    )}
                </ScrollArea>

                {/* Footer Buttons */}
                <div className="flex gap-3 pt-4 border-t">
                    {currentStep > 1 ? (
                        <Button type="button" variant="outline" onClick={handleBack} className="flex-1">
                            <ChevronLeft className="h-4 w-4 mr-1" />
                            Voltar
                        </Button>
                    ) : (
                        <Button type="button" variant="destructive" onClick={handleClose} className="flex-1">
                            Cancelar
                        </Button>
                    )}

                    {currentStep < 3 ? (
                        <Button onClick={handleNext} className="flex-1">
                            Próximo
                            <ChevronRight className="h-4 w-4 ml-1" />
                        </Button>
                    ) : (
                        <Button onClick={handleSubmit} disabled={isSubmitting} className="flex-1">
                            {isSubmitting ? "Criando..." : "Criar Curso"}
                        </Button>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    );
};
