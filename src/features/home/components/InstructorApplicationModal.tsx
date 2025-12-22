import { useState } from "react";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/shared/components/ui/dialog";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import { Textarea } from "@/shared/components/ui/textarea";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/shared/components/ui/select";
import { useToast } from "@/shared/hooks/use-toast";
import { GraduationCap, Send } from "lucide-react";

interface InstructorApplicationModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (application: {
        name: string;
        email: string;
        linkedIn?: string;
        expertise: string;
        yearsOfExperience: number;
        motivation: string;
        suggestedCourse: string;
    }) => void;
}

const expertiseOptions = [
    "Frontend",
    "Backend",
    "Fullstack",
    "DevOps",
    "Mobile",
    "Data Science",
    "Machine Learning",
    "Segurança",
    "Cloud",
    "Outro",
];

export function InstructorApplicationModal({
                                               isOpen,
                                               onClose,
                                               onSubmit,
                                           }: InstructorApplicationModalProps) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [linkedIn, setLinkedIn] = useState("");
    const [expertise, setExpertise] = useState("");
    const [yearsOfExperience, setYearsOfExperience] = useState("");
    const [motivation, setMotivation] = useState("");
    const [suggestedCourse, setSuggestedCourse] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { toast } = useToast();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!name || !email || !expertise || !yearsOfExperience || !motivation || !suggestedCourse) {
            toast({
                title: "Campos obrigatórios",
                description: "Por favor, preencha todos os campos obrigatórios.",
                variant: "destructive",
            });
            return;
        }

        if (motivation.length < 100) {
            toast({
                title: "Motivação muito curta",
                description: "Por favor, escreva pelo menos 100 caracteres na sua motivação.",
                variant: "destructive",
            });
            return;
        }

        setIsSubmitting(true);

        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000));

        onSubmit({
            name,
            email,
            linkedIn: linkedIn || undefined,
            expertise,
            yearsOfExperience: parseInt(yearsOfExperience),
            motivation,
            suggestedCourse,
        });

        setIsSubmitting(false);
        resetForm();
        onClose();

        toast({
            title: "Solicitação enviada!",
            description: "Analisaremos sua candidatura e entraremos em contato em breve.",
        });
    };

    const resetForm = () => {
        setName("");
        setEmail("");
        setLinkedIn("");
        setExpertise("");
        setYearsOfExperience("");
        setMotivation("");
        setSuggestedCourse("");
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <div className="flex items-center gap-2">
                        <div className="p-2 bg-primary/10 rounded-lg">
                            <GraduationCap className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                            <DialogTitle>Quero ser Instrutor</DialogTitle>
                            <DialogDescription>
                                Preencha o formulário abaixo para se candidatar como instrutor
                            </DialogDescription>
                        </div>
                    </div>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4 mt-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="name">Nome completo *</Label>
                            <Input
                                id="name"
                                placeholder="Seu nome completo"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="email">Email de contato *</Label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="seu@email.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="linkedIn">LinkedIn ou Portfolio</Label>
                            <Input
                                id="linkedIn"
                                placeholder="https://linkedin.com/in/..."
                                value={linkedIn}
                                onChange={(e) => setLinkedIn(e.target.value)}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="yearsOfExperience">Anos de experiência *</Label>
                            <Input
                                id="yearsOfExperience"
                                type="number"
                                min="1"
                                max="50"
                                placeholder="5"
                                value={yearsOfExperience}
                                onChange={(e) => setYearsOfExperience(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="expertise">Área de expertise *</Label>
                        <Select value={expertise} onValueChange={setExpertise} required>
                            <SelectTrigger>
                                <SelectValue placeholder="Selecione sua área principal" />
                            </SelectTrigger>
                            <SelectContent>
                                {expertiseOptions.map((option) => (
                                    <SelectItem key={option} value={option}>
                                        {option}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="suggestedCourse">Curso que gostaria de ensinar *</Label>
                        <Input
                            id="suggestedCourse"
                            placeholder="Ex: React Hooks Avançado, APIs com Node.js..."
                            value={suggestedCourse}
                            onChange={(e) => setSuggestedCourse(e.target.value)}
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="motivation">
                            Por que você quer ser instrutor? *
                            <span className="text-muted-foreground text-xs ml-2">
                (mín. 100 caracteres - {motivation.length}/100)
              </span>
                        </Label>
                        <Textarea
                            id="motivation"
                            placeholder="Conte-nos sobre sua motivação para ensinar, sua experiência profissional e como você pode contribuir para a comunidade..."
                            value={motivation}
                            onChange={(e) => setMotivation(e.target.value)}
                            rows={5}
                            required
                        />
                    </div>

                    <div className="flex justify-end gap-3 pt-4">
                        <Button type="button" variant="destructive-outline" onClick={onClose}>
                            Cancelar
                        </Button>
                        <Button type="submit" disabled={isSubmitting} className="gap-2">
                            {isSubmitting ? (
                                "Enviando..."
                            ) : (
                                <>
                                    <Send className="h-4 w-4" />
                                    Enviar candidatura
                                </>
                            )}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}
