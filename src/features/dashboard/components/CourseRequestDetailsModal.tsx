import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/shared/components/ui/dialog";
import { Button } from "@/shared/components/ui/button";
import { Badge } from "@/shared/components/ui/badge";
import { Separator } from "@/shared/components/ui/separator";
import { ThumbsUp, User, Calendar, Mail, CheckCircle, XCircle } from "lucide-react";
import type {CourseRequest} from "@/features/dashboard/types/courseRequest.ts";

interface CourseRequestDetailsModalProps {
    isOpen: boolean;
    onClose: () => void;
    request: CourseRequest | null;
    onApprove?: (id: number) => void;
    onReject?: (id: number) => void;
}

export const CourseRequestDetailsModal = ({
                                              isOpen,
                                              onClose,
                                              request,
                                              onApprove,
                                              onReject,
                                          }: CourseRequestDetailsModalProps) => {
    if (!request) return null;

    const isPending = request.status === "pending";

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[550px]">
                <DialogHeader>
                    <DialogTitle>Detalhes da Solicitação</DialogTitle>
                </DialogHeader>

                <div className="space-y-6 py-4">
                    {/* Title and Category */}
                    <div>
                        <h3 className="text-xl font-semibold mb-2">{request.title}</h3>
                        <Badge variant="outline">{request.category}</Badge>
                    </div>

                    <Separator />

                    {/* Justification */}
                    <div>
                        <h4 className="text-sm font-medium text-muted-foreground mb-2">Justificativa</h4>
                        <p className="text-sm leading-relaxed bg-muted/50 p-4 rounded-lg">
                            "{request.justification}"
                        </p>
                    </div>

                    <Separator />

                    {/* Requester Info */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <h4 className="text-sm font-medium text-muted-foreground">Solicitado por</h4>
                            <div className="flex items-center gap-2">
                                <User className="h-4 w-4 text-muted-foreground" />
                                <span className="text-sm">{request.requestedBy.name}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Mail className="h-4 w-4 text-muted-foreground" />
                                <span className="text-sm text-muted-foreground">{request.requestedBy.email}</span>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <h4 className="text-sm font-medium text-muted-foreground">Data</h4>
                            <div className="flex items-center gap-2">
                                <Calendar className="h-4 w-4 text-muted-foreground" />
                                <span className="text-sm">
                  {new Date(request.createdAt).toLocaleDateString('pt-BR', {
                      day: '2-digit',
                      month: 'long',
                      year: 'numeric'
                  })}
                </span>
                            </div>
                        </div>
                    </div>

                    <Separator />

                    {/* Votes */}
                    <div className="flex items-center justify-between bg-primary/10 p-4 rounded-lg">
                        <div className="flex items-center gap-2">
                            <ThumbsUp className="h-5 w-5 text-primary" />
                            <span className="font-semibold text-lg">{request.votes}</span>
                            <span className="text-muted-foreground">votos da comunidade</span>
                        </div>
                    </div>

                    {/* Assigned Instructor (if completed) */}
                    {request.status === "completed" && request.assignedInstructor && (
                        <div className="bg-green-500/10 p-4 rounded-lg">
                            <h4 className="text-sm font-medium mb-1">Instrutor Responsável</h4>
                            <span className="text-sm">{request.assignedInstructor.name}</span>
                        </div>
                    )}
                </div>

                <DialogFooter className="gap-2">
                    {isPending && onReject && (
                        <Button variant="destructive" onClick={() => onReject(request.id)}>
                            <XCircle className="h-4 w-4 mr-2" />
                            Rejeitar
                        </Button>
                    )}
                    {isPending && onApprove && (
                        <Button onClick={() => onApprove(request.id)}>
                            <CheckCircle className="h-4 w-4 mr-2" />
                            Aprovar e Divulgar
                        </Button>
                    )}
                    {!isPending && (
                        <Button variant="outline" onClick={onClose}>
                            Fechar
                        </Button>
                    )}
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};
