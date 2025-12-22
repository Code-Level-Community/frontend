import { useState } from "react";
import { Bug, Send } from "lucide-react";
import { useLocation } from "react-router-dom";
import { Button } from "@/shared/components/ui/button";
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/shared/components/ui/sheet";
import { Input } from "@/shared/components/ui/input";
import { Textarea } from "@/shared/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/shared/components/ui/radio-group.tsx";
import { Label } from "@/shared/components/ui/label";
import { useToast } from "@/shared/hooks/use-toast";

export const BugReportButton = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [priority, setPriority] = useState("low");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const location = useLocation();
    const { toast } = useToast();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!title.trim() || !description.trim()) {
            toast({
                title: "Campos obrigatórios",
                description: "Por favor, preencha o título e a descrição do bug.",
                variant: "destructive",
            });
            return;
        }

        setIsSubmitting(true);

        // Simulating API call - replace with real API
        await new Promise(resolve => setTimeout(resolve, 1000));

        console.log("Bug report submitted:", {
            title,
            description,
            priority,
            page: location.pathname,
            date: new Date().toISOString(),
        });

        toast({
            title: "Bug reportado com sucesso!",
            description: "Obrigado pelo feedback. Nossa equipe irá analisar o problema.",
        });

        // Reset form
        setTitle("");
        setDescription("");
        setPriority("low");
        setIsSubmitting(false);
        setIsOpen(false);
    };

    return (
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
                <Button
                    variant="ghost"
                    size="icon"
                    className="relative hover:bg-destructive/10 hover:text-destructive transition-colors"
                >
                    <Bug className="h-5 w-5" />
                </Button>
            </SheetTrigger>
            <SheetContent className="w-full sm:max-w-md">
                <SheetHeader className="pb-4 border-b border-border">
                    <div className="flex items-center gap-2">
                        <div className="h-10 w-10 rounded-full bg-destructive/10 flex items-center justify-center">
                            <Bug className="h-5 w-5 text-destructive" />
                        </div>
                        <div>
                            <SheetTitle className="text-foreground">Reportar Bug</SheetTitle>
                            <SheetDescription>
                                Ajude-nos a melhorar a plataforma
                            </SheetDescription>
                        </div>
                    </div>
                </SheetHeader>

                <form onSubmit={handleSubmit} className="mt-6 space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="bug-title">Título do bug *</Label>
                        <Input
                            id="bug-title"
                            placeholder="Ex: Vídeo não carrega na aula 5"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="bg-muted/50"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="bug-description">Descrição detalhada *</Label>
                        <Textarea
                            id="bug-description"
                            placeholder="Descreva o problema com o máximo de detalhes possível..."
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="bg-muted/50 min-h-[120px] resize-none"
                        />
                    </div>

                    <div className="space-y-3">
                        <Label>Prioridade</Label>
                        <RadioGroup value={priority} onValueChange={setPriority} className="space-y-2">
                            <div className="flex items-center space-x-3 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                                <RadioGroupItem value="low" id="low" />
                                <Label htmlFor="low" className="flex-1 cursor-pointer">
                                    <span className="font-medium">Baixa</span>
                                    <p className="text-xs text-muted-foreground">Problema menor, não impede o uso</p>
                                </Label>
                            </div>
                            <div className="flex items-center space-x-3 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                                <RadioGroupItem value="high" id="high" />
                                <Label htmlFor="high" className="flex-1 cursor-pointer">
                                    <span className="font-medium">Alta</span>
                                    <p className="text-xs text-muted-foreground">Impacta significativamente o uso</p>
                                </Label>
                            </div>
                            <div className="flex items-center space-x-3 p-3 rounded-lg bg-destructive/10 hover:bg-destructive/20 transition-colors">
                                <RadioGroupItem value="critical" id="critical" />
                                <Label htmlFor="critical" className="flex-1 cursor-pointer">
                                    <span className="font-medium text-destructive">Crítica</span>
                                    <p className="text-xs text-muted-foreground">Bloqueio total de funcionalidade</p>
                                </Label>
                            </div>
                        </RadioGroup>
                    </div>

                    <div className="p-3 rounded-lg bg-muted/30 border border-border">
                        <p className="text-xs text-muted-foreground">
                            <span className="font-medium">Página atual:</span> {location.pathname}
                        </p>
                    </div>

                    <Button
                        type="submit"
                        className="w-full"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? (
                            <>Enviando...</>
                        ) : (
                            <>
                                <Send className="h-4 w-4 mr-2" />
                                Enviar Report
                            </>
                        )}
                    </Button>
                </form>
            </SheetContent>
        </Sheet>
    );
};