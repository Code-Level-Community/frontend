import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { Separator } from "@/shared/components/ui/separator";
import {
  Bug,
  User,
  Calendar,
  AlertTriangle,
  CheckCircle,
  Clock,
  FileText,
  Globe
} from "lucide-react";

export interface BugReport {
  id: number;
  user: string;
  title: string;
  description: string;
  priority: "low" | "high" | "critical";
  date: string;
  status: "open" | "in-progress" | "resolved";
  page?: string;
}

interface BugReportDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  bug: BugReport | null;
  onMarkResolved: (id: number) => void;
  onMarkInProgress: (id: number) => void;
}

export const BugReportDetailsModal = ({
  isOpen,
  onClose,
  bug,
  onMarkResolved,
  onMarkInProgress,
}: BugReportDetailsModalProps) => {
  if (!bug) return null;

  const priorityConfig = {
    low: { label: "Baixa", color: "bg-muted text-muted-foreground hover:bg-muted/20" },
    high: { label: "Alta", color: "bg-orange-500/20 text-orange-500 hover:bg-orange-100" },
    critical: { label: "Crítica", color: "bg-destructive/20 text-destructive hover:bg-red-100" },
  };

  const statusConfig = {
    open: { label: "Aberto", icon: AlertTriangle, color: "text-warning" },
    "in-progress": { label: "Em andamento", icon: Clock, color: "text-primary" },
    resolved: { label: "Resolvido", icon: CheckCircle, color: "text-green-500" },
  };

  const StatusIcon = statusConfig[bug.status].icon;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-destructive/10 flex items-center justify-center">
              <Bug className="h-5 w-5 text-destructive" />
            </div>
            <div className="flex-1">
              <DialogTitle className="text-lg">{bug.title}</DialogTitle>
              <DialogDescription>Relatório de Bug #{bug.id}</DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          {/* Status and Priority */}
          <div className="flex items-center gap-2 flex-wrap">
            <Badge className={priorityConfig[bug.priority].color}>
              Prioridade: {priorityConfig[bug.priority].label}
            </Badge>
            <Badge variant="outline" className="flex items-center gap-1">
              <StatusIcon className={`h-3 w-3 ${statusConfig[bug.status].color}`} />
              {statusConfig[bug.status].label}
            </Badge>
          </div>

          <Separator />

          {/* Description */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm font-medium">
              <FileText className="h-4 w-4 text-muted-foreground" />
              Descrição
            </div>
            <p className="text-sm text-muted-foreground bg-muted/30 rounded-lg p-3">
              {bug.description}
            </p>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm font-medium">
                <User className="h-4 w-4 text-muted-foreground" />
                Reportado por
              </div>
              <p className="text-sm text-muted-foreground">{bug.user}</p>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                Data
              </div>
              <p className="text-sm text-muted-foreground">{bug.date}</p>
            </div>
          </div>

          {bug.page && (
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Globe className="h-4 w-4 text-muted-foreground" />
                Página
              </div>
              <p className="text-sm text-muted-foreground bg-muted/30 rounded-lg p-2 font-mono text-xs">
                {bug.page}
              </p>
            </div>
          )}

          <Separator />

          {/* Actions */}
          <div className="flex items-center gap-2 justify-end">
            <Button variant="outline" onClick={onClose}>
              Fechar
            </Button>
            {bug.status === "open" && (
              <Button variant="secondary" onClick={() => onMarkInProgress(bug.id)}>
                <Clock className="h-4 w-4 mr-2" />
                Em andamento
              </Button>
            )}
            {bug.status !== "resolved" && (
              <Button onClick={() => onMarkResolved(bug.id)}>
                <CheckCircle className="h-4 w-4 mr-2" />
                Marcar resolvido
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
