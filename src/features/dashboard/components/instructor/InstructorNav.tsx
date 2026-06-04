import { useState } from "react";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/components/ui/dropdown-menu";
import {
  Eye,
  BarChart3,
  Beaker,
  Clock,
  Briefcase,
  MessageSquare,
  Bell,
  ChevronDown,
  TrendingUp,
  FolderOpen,
  Users
} from "lucide-react";
import { cn } from "@/shared/lib/utils";

interface NavGroup {
  id: string;
  label: string;
  icon: React.ReactNode;
  items?: {
    id: string;
    label: string;
    icon: React.ReactNode;
    badge?: number;
  }[];
  badge?: number;
}

interface InstructorNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  pendingQuestions: number;
  unreadNotifications: number;
  vacanciesCount: number;
}

export const InstructorNav = ({
                                activeTab,
                                onTabChange,
                                pendingQuestions,
                                unreadNotifications,
                                vacanciesCount,
                              }: InstructorNavProps) => {
  const navGroups: NavGroup[] = [
    {
      id: "overview",
      label: "Visão Geral",
      icon: <Eye className="w-4 h-4" />,
    },
    {
      id: "performance",
      label: "Desempenho",
      icon: <TrendingUp className="w-4 h-4" />,
      items: [
        {
          id: "analytics",
          label: "Analytics",
          icon: <BarChart3 className="w-4 h-4" />,
        },
        {
          id: "feedbacks",
          label: "Feedbacks",
          icon: <Beaker className="w-4 h-4" />,
        },
      ],
    },
    {
      id: "content",
      label: "Conteúdo",
      icon: <FolderOpen className="w-4 h-4" />,
      badge: vacanciesCount > 0 ? vacanciesCount : undefined,
      items: [
        {
          id: "drafts",
          label: "Em Desenvolvimento",
          icon: <Clock className="w-4 h-4" />,
        },
        {
          id: "vacancies",
          label: "Vagas",
          icon: <Briefcase className="w-4 h-4" />,
          badge: vacanciesCount,
        },
      ],
    },
    {
      id: "community",
      label: "Comunidade",
      icon: <Users className="w-4 h-4" />,
      badge: pendingQuestions + unreadNotifications > 0 ? pendingQuestions + unreadNotifications : undefined,
      items: [
        {
          id: "forum",
          label: "Fórum",
          icon: <MessageSquare className="w-4 h-4" />,
          badge: pendingQuestions,
        },
        {
          id: "notifications",
          label: "Notificações",
          icon: <Bell className="w-4 h-4" />,
          badge: unreadNotifications,
        },
      ],
    },
  ];

  const isTabActive = (group: NavGroup) => {
    if (!group.items) return activeTab === group.id;
    return group.items.some(item => item.id === activeTab);
  };

  const getActiveLabel = (group: NavGroup) => {
    if (!group.items) return null;
    const activeItem = group.items.find(item => item.id === activeTab);
    return activeItem?.label;
  };

  return (
    <div className="flex flex-wrap items-center gap-2 p-1 bg-muted rounded-lg">
      {navGroups.map((group) => {
        const isActive = isTabActive(group);

        if (!group.items) {
          // Single item - render as button
          return (
            <Button
              key={group.id}
              variant="ghost"
              size="sm"
              onClick={() => onTabChange(group.id)}
              className={cn(
                "h-9 px-3 gap-2 transition-all",
                isActive && "bg-background text-foreground shadow-sm"
              )}
            >
              {group.icon}
              <span>{group.label}</span>
            </Button>
          );
        }

        // Group with dropdown
        return (
          <DropdownMenu modal={false} key={group.id}>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className={cn(
                  "h-9 px-3 gap-2 transition-all",
                  isActive && "bg-background text-foreground shadow-sm"
                )}
              >
                {group.icon}
                <span className="hidden sm:inline">
                  {isActive ? getActiveLabel(group) || group.label : group.label}
                </span>
                {group.badge && group.badge > 0 && (
                  <Badge variant="destructive" className="h-5 min-w-5 p-0 flex items-center justify-center text-xs">
                    {group.badge}
                  </Badge>
                )}
                <ChevronDown className="w-3 h-3 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-48">
              {group.items.map((item) => (
                <DropdownMenuItem
                  key={item.id}
                  onClick={() => onTabChange(item.id)}
                  className={cn(
                    "cursor-pointer gap-2",
                    activeTab === item.id && "bg-accent"
                  )}
                >
                  {item.icon}
                  <span className="flex-1">{item.label}</span>
                  {item.badge && item.badge > 0 && (
                    <Badge variant="destructive" className="h-5 min-w-5 p-0 flex items-center justify-center text-xs">
                      {item.badge}
                    </Badge>
                  )}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        );
      })}
    </div>
  );
};
