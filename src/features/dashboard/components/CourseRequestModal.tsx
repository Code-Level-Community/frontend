import { useState } from "react";
import {
    Dialog,
    DialogContent,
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
import { Lightbulb } from "lucide-react";

interface CourseRequestModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (request: { title: string; justification: string; category: string }) => void;
}

const categories = [
    "Frontend",
    "Backend",
    "DevOps",
    "Mobile",
    "Data Science",
    "Machine Learning",
    "Design",
    "Outros"
];

export const CourseRequestModal = ({ isOpen, onClose, onSubmit }: CourseRequestModalProps) => {
    const [title, setTitle] = useState("");
    const [justification, setJustification] = useState("");
    const [category, setCategory] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { toast } = useToast();

    const handleSubmit = async () => {
        if (!title.trim() || !justification.trim() || !category) {
            toast({
                title: "Campos obrigatórios",
                description: "Preencha todos os campos para enviar sua solicitação.",
                variant: "destructive",
            });
            return;
        }

        setIsSubmitting(true);

        // Simular envio
        await new Promise(resolve => setTimeout(resolve, 1000));

        onSubmit({ title, justification, category });

        toast({
            title: "Solicitação enviada!",
            description: "Sua sugestão de curso foi enviada para análise.",
        });

        setTitle("");
        setJustification("");
        setCategory("");
        setIsSubmitting(false);
        onClose();
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <Lightbulb className="h-5 w-5 text-primary" />
                        Solicitar Novo Curso
                    </DialogTitle>
                </DialogHeader>

                <div className="space-y-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="title">Título do Curso *</Label>
                        <Input
                            id="title"
                            placeholder="Ex: Docker e Kubernetes para Iniciantes"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="category">Categoria *</Label>
                        <Select value={category} onValueChange={setCategory}>
                            <SelectTrigger>
                                <SelectValue placeholder="Selecione uma categoria" />
                            </SelectTrigger>
                            <SelectContent>
                                {categories.map((cat) => (
                                    <SelectItem key={cat} value={cat}>
                                        {cat}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="justification">Justificativa *</Label>
                        <Textarea
                            id="justification"
                            placeholder="Por que esse curso seria útil? Explique sua motivação e como ajudaria na sua carreira..."
                            value={justification}
                            onChange={(e) => setJustification(e.target.value)}
                            rows={4}
                        />
                        <p className="text-xs text-muted-foreground">
                            Uma boa justificativa aumenta as chances de aprovação do curso.
                        </p>
                    </div>
                </div>

                <div className="flex justify-end gap-3">
                    <Button variant="destructive-outline" onClick={onClose}>
                        Cancelar
                    </Button>
                    <Button onClick={handleSubmit} disabled={isSubmitting}>
                        {isSubmitting ? "Enviando..." : "Enviar Solicitação"}
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
};
