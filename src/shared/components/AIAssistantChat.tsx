import { useState, useRef, useEffect } from "react";
import { Bot, Send, X } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "./ui/sheet";
import { ScrollArea } from "./ui/scroll-area";
import { cn } from "@/shared/lib/utils";

interface Message {
    id: string;
    role: "user" | "assistant";
    content: string;
    timestamp: Date;
}

const initialMessages: Message[] = [
    {
        id: "1",
        role: "assistant",
        content: "Olá! 👋 Sou o assistente virtual da Code Level. Como posso ajudar você hoje? Posso responder dúvidas sobre a plataforma, cursos, certificados e muito mais!",
        timestamp: new Date(),
    },
];

// Simulated responses based on keywords
const getAIResponse = (message: string): string => {
    const lowerMessage = message.toLowerCase();

    if (lowerMessage.includes("curso") || lowerMessage.includes("aula")) {
        return "Temos diversos cursos disponíveis! Você pode acessar todos os cursos pelo menu 'Cursos' ou pela sua Dashboard. Cada curso tem aulas em vídeo, materiais complementares e um fórum para tirar dúvidas com outros alunos. 📚";
    }

    if (lowerMessage.includes("certificado")) {
        return "Após concluir 100% das aulas de um curso, você receberá automaticamente um certificado digital! Ele fica disponível no seu perfil e você pode compartilhar no LinkedIn. 🎓";
    }

    if (lowerMessage.includes("preço") || lowerMessage.includes("valor") || lowerMessage.includes("pagar")) {
        return "Oferecemos planos mensais e anuais com acesso ilimitado a todos os cursos. Acesse a página de Planos para ver os valores e benefícios de cada opção. 💳";
    }

    if (lowerMessage.includes("fórum") || lowerMessage.includes("dúvida") || lowerMessage.includes("pergunta")) {
        return "Cada curso tem sua própria comunidade onde você pode fazer perguntas e ajudar outros alunos. Instrutores também participam respondendo dúvidas! Acesse a aba 'Comunidade do Curso' dentro de qualquer curso. 💬";
    }

    if (lowerMessage.includes("perfil") || lowerMessage.includes("conta")) {
        return "No seu perfil você pode ver seu progresso, cursos em andamento, certificados conquistados e editar suas informações pessoais. Clique em 'Perfil' no menu superior. 👤";
    }

    if (lowerMessage.includes("ajuda") || lowerMessage.includes("suporte")) {
        return "Estou aqui para ajudar! Você pode me perguntar sobre cursos, certificados, fórum, pagamentos ou qualquer funcionalidade da plataforma. Se precisar de suporte técnico específico, envie um email para suporte@codelevel.com 🛠️";
    }

    return "Entendi sua pergunta! Para te ajudar melhor, você pode me perguntar sobre: cursos disponíveis, certificados, fórum da comunidade, seu perfil ou planos de assinatura. Como posso ajudar? 🤔";
};

export const AIAssistantChat = () => {
    const [messages, setMessages] = useState<Message[]>(initialMessages);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            role: "user",
            content: input,
            timestamp: new Date(),
        };

        setMessages((prev) => [...prev, userMessage]);
        setInput("");
        setIsTyping(true);

        // Simulate AI thinking time
        setTimeout(() => {
            const aiResponse: Message = {
                id: (Date.now() + 1).toString(),
                role: "assistant",
                content: getAIResponse(input),
                timestamp: new Date(),
            };
            setMessages((prev) => [...prev, aiResponse]);
            setIsTyping(false);
        }, 1000 + Math.random() * 1000);
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <Sheet>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="relative">
                    <Bot className="h-5 w-5" />
                    <span className="absolute -top-1 -right-1 h-3 w-3 bg-primary rounded-full animate-pulse" />
                </Button>
            </SheetTrigger>
            <SheetContent className="w-full sm:w-[400px] flex flex-col p-0">
                <SheetHeader className="p-4 border-b border-border bg-gradient-hero">
                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-background/20 flex items-center justify-center">
                            <Bot className="h-6 w-6 text-primary-foreground" />
                        </div>
                        <div>
                            <SheetTitle className="text-primary-foreground text-left">Assistente Code Level</SheetTitle>
                            <p className="text-sm text-primary-foreground/80">Online • Responde em segundos</p>
                        </div>
                    </div>
                </SheetHeader>

                <ScrollArea className="flex-1 p-4" ref={scrollRef}>
                    <div className="space-y-4">
                        {messages.map((message) => (
                            <div
                                key={message.id}
                                className={cn(
                                    "flex",
                                    message.role === "user" ? "justify-end" : "justify-start"
                                )}
                            >
                                <div
                                    className={cn(
                                        "max-w-[85%] rounded-2xl px-4 py-2.5",
                                        message.role === "user"
                                            ? "bg-primary text-primary-foreground rounded-br-md"
                                            : "bg-muted text-foreground rounded-bl-md"
                                    )}
                                >
                                    <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                                    <p
                                        className={cn(
                                            "text-[10px] mt-1",
                                            message.role === "user"
                                                ? "text-primary-foreground/70"
                                                : "text-muted-foreground"
                                        )}
                                    >
                                        {message.timestamp.toLocaleTimeString("pt-BR", {
                                            hour: "2-digit",
                                            minute: "2-digit",
                                        })}
                                    </p>
                                </div>
                            </div>
                        ))}

                        {isTyping && (
                            <div className="flex justify-start">
                                <div className="bg-muted rounded-2xl rounded-bl-md px-4 py-3">
                                    <div className="flex gap-1">
                                        <span className="w-2 h-2 bg-foreground/40 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                                        <span className="w-2 h-2 bg-foreground/40 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                                        <span className="w-2 h-2 bg-foreground/40 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </ScrollArea>

                <div className="p-4 border-t border-border bg-background">
                    <div className="flex gap-2">
                        <Input
                            placeholder="Digite sua pergunta..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={handleKeyPress}
                            className="flex-1"
                        />
                        <Button onClick={handleSend} disabled={!input.trim() || isTyping} size="icon">
                            <Send className="h-4 w-4" />
                        </Button>
                    </div>
                    <p className="text-[10px] text-muted-foreground text-center mt-2">
                        Powered by Code Level AI
                    </p>
                </div>
            </SheetContent>
        </Sheet>
    );
};
