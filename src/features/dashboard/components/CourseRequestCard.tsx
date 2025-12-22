import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent, CardHeader } from "@/shared/components/ui/card";
import { ThumbsUp, Clock, CheckCircle, XCircle, User } from "lucide-react";
import type { CourseRequest } from "../types/courseRequest";

type CourseRequestCardProps = {
    request: CourseRequest;
    onVote?: (id: number) => void;
    hasVoted?: boolean;
    showActions?: boolean;
    currentUserId?: string;
}

const statusConfig = {
    pending: { label: "Pendente", icon: Clock, variant: "warning" as const },
    "in-progress": { label: "Em andamento", icon: Clock, variant: "default" as const },
    completed: { label: "Concluído", icon: CheckCircle, variant: "default" as const },
    rejected: { label: "Rejeitado", icon: XCircle, variant: "destructive" as const },
};

export const CourseRequestCard = ({
                                      request,
                                      onVote,
                                      hasVoted = false,
                                      showActions = true,
                                      currentUserId = "current-user",
                                  }: CourseRequestCardProps) => {
    const status = statusConfig[request.status];
    const StatusIcon = status.icon;
    const isOwnRequest = request.requestedBy.id === currentUserId;

    return (
        <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1 flex-1">
                        <h3 className="font-semibold text-lg leading-tight">{request.title}</h3>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Badge variant="outline">{request.category}</Badge>
                            <span>•</span>
                            <span className="flex items-center gap-1">
                                <User className="h-3 w-3" />
                                {request.requestedBy.name}
                            </span>
                        </div>
                    </div>
                    <Badge
                        variant={status.variant}
                        className="flex items-center gap-1 shrink-0"
                    >
                        <StatusIcon className="h-3 w-3" />
                        {status.label}
                    </Badge>
                </div>
            </CardHeader>

            <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground line-clamp-2">
                    {request.justification}
                </p>

                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <ThumbsUp className="h-4 w-4" />
                        <span className="font-medium">{request.votes} votos</span>
                    </div>

                    {showActions && request.status === "pending" && !isOwnRequest && (
                        <Button
                            size="sm"
                            variant={hasVoted ? "secondary" : "default"}
                            onClick={() => onVote?.(request.id)}
                            disabled={hasVoted}
                        >
                            <ThumbsUp className="h-4 w-4 mr-1" />
                            {hasVoted ? "Votado" : "Votar"}
                        </Button>
                    )}

                    {request.status === "completed" && request.assignedInstructor && (
                        <span className="text-sm text-muted-foreground">
                          Instrutor: {request.assignedInstructor.name}
                        </span>
                    )}
                </div>

                <div className="text-xs text-muted-foreground">
                    Solicitado em {new Date(request.createdAt).toLocaleDateString('pt-BR')}
                </div>
            </CardContent>
        </Card>
    );
};
