import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/shared/components/ui/dialog";
import { Button } from "@/shared/components/ui/button";
import { Badge } from "@/shared/components/ui/badge";
import { Separator } from "@/shared/components/ui/separator";
import type { InstructorApplication } from "../types/instructorApplication";
import {
    User,
    Mail,
    Linkedin,
    Briefcase,
    Clock,
    BookOpen,
    CheckCircle,
    XCircle,
    Calendar,
} from "lucide-react";

interface InstructorApplicationDetailsModalProps {
    isOpen: boolean;
    onClose: () => void;
    application: InstructorApplication | null;
    onApprove: (id: number) => void;
    onReject: (id: number) => void;
}

const statusConfig = {
    pending: { label: "Pendente", variant: "secondary" as const },
    approved: { label: "Aprovado", variant: "default" as const },
    rejected: { label: "Rejeitado", variant: "destructive" as const },
};

export function InstructorApplicationDetailsModal({
                                                      isOpen,
                                                      onClose,
                                                      application,
                                                      onApprove,
                                                      onReject,
                                                  }: InstructorApplicationDetailsModalProps) {
    if (!application) return null;

    const status = statusConfig[application.status];

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <div className="flex items-center justify-between">
                        <DialogTitle>Detalhes da Candidatura</DialogTitle>
                        <Badge variant={status.variant}>{status.label}</Badge>
                    </div>
                    <DialogDescription>
                        Analise as informações do candidato a instrutor
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-6 mt-4">
                    {/* Personal Info */}
                    <div className="space-y-3">
                        <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
                            Informações Pessoais
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                                <User className="h-5 w-5 text-primary" />
                                <div>
                                    <p className="text-xs text-muted-foreground">Nome</p>
                                    <p className="font-medium">{application.name}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                                <Mail className="h-5 w-5 text-primary" />
                                <div>
                                    <p className="text-xs text-muted-foreground">Email</p>
                                    <p className="font-medium">{application.email}</p>
                                </div>
                            </div>
                        </div>
                        {application.linkedIn && (
                            <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                                <Linkedin className="h-5 w-5 text-primary" />
                                <div>
                                    <p className="text-xs text-muted-foreground">LinkedIn/Portfolio</p>
                                    <a
                                        href={application.linkedIn}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="font-medium text-primary hover:underline"
                                    >
                                        {application.linkedIn}
                                    </a>
                                </div>
                            </div>
                        )}
                    </div>

                    <Separator />

                    {/* Professional Info */}
                    <div className="space-y-3">
                        <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
                            Experiência Profissional
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                                <Briefcase className="h-5 w-5 text-accent" />
                                <div>
                                    <p className="text-xs text-muted-foreground">Área de Expertise</p>
                                    <p className="font-medium">{application.expertise}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                                <Clock className="h-5 w-5 text-accent" />
                                <div>
                                    <p className="text-xs text-muted-foreground">Anos de Experiência</p>
                                    <p className="font-medium">{application.yearsOfExperience} anos</p>
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                            <BookOpen className="h-5 w-5 text-accent" />
                            <div>
                                <p className="text-xs text-muted-foreground">Curso Sugerido</p>
                                <p className="font-medium">{application.suggestedCourse}</p>
                            </div>
                        </div>
                    </div>

                    <Separator />

                    {/* Motivation */}
                    <div className="space-y-3">
                        <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
                            Motivação
                        </h4>
                        <div className="p-4 bg-muted/50 rounded-lg">
                            <p className="text-sm leading-relaxed whitespace-pre-wrap">
                                {application.motivation}
                            </p>
                        </div>
                    </div>

                    {/* Metadata */}
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            <span>
                Candidatura: {new Date(application.appliedAt).toLocaleDateString("pt-BR")}
              </span>
                        </div>
                        {application.reviewedAt && (
                            <div className="flex items-center gap-1">
                                <CheckCircle className="h-4 w-4" />
                                <span>
                  Avaliado: {new Date(application.reviewedAt).toLocaleDateString("pt-BR")}
                </span>
                            </div>
                        )}
                    </div>

                    {/* Actions */}
                    {application.status === "pending" && (
                        <div className="flex justify-end gap-3 pt-4 border-t">
                            <Button
                                variant="destructive"
                                onClick={() => onReject(application.id)}
                                className="gap-2"
                            >
                                <XCircle className="h-4 w-4" />
                                Rejeitar
                            </Button>
                            <Button onClick={() => onApprove(application.id)} className="gap-2">
                                <CheckCircle className="h-4 w-4" />
                                Aprovar
                            </Button>
                        </div>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    );
}
