import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent, CardHeader } from "@/shared/components/ui/card";
import { ThumbsUp, Users, BookOpen } from "lucide-react";
import type {CourseRequest} from "@/features/dashboard/types/courseRequest.ts";

interface InstructorVacancyCardProps {
    request: CourseRequest;
    onAccept: (id: number) => void;
}

export const InstructorVacancyCard = ({ request, onAccept }: InstructorVacancyCardProps) => {
    return (
        <Card className="hover:shadow-lg transition-all hover:border-primary/50">
            <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1 flex-1">
                        <div className="flex items-center gap-2">
                            <BookOpen className="h-5 w-5 text-primary" />
                            <h3 className="font-semibold text-lg leading-tight">{request.title}</h3>
                        </div>
                        <Badge variant="outline">{request.category}</Badge>
                    </div>
                    <div className="flex items-center gap-1 bg-primary/10 px-3 py-1 rounded-full">
                        <ThumbsUp className="h-4 w-4 text-primary" />
                        <span className="font-semibold text-primary">{request.votes}</span>
                    </div>
                </div>
            </CardHeader>

            <CardContent className="space-y-4">
                <div>
                    <h4 className="text-sm font-medium text-muted-foreground mb-2 flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        A comunidade precisa deste curso:
                    </h4>
                    <p className="text-sm bg-muted/50 p-3 rounded-lg italic">
                        "{request.justification}"
                    </p>
                </div>

                <div className="flex items-center justify-between pt-2">
          <span className="text-xs text-muted-foreground">
            Aprovado em {request.approvedAt ? new Date(request.approvedAt).toLocaleDateString('pt-BR') : 'N/A'}
          </span>
                    <Button onClick={() => onAccept(request.id)}>
                        Assumir este Curso
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
};
