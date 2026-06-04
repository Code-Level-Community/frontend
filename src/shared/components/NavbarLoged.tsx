import { useAuth } from "@/features/auth/context/AuthContext.tsx";
import { useMyStreak, useMyXpSummary } from "@/features/profile/hooks/useGamification";
import { BugReportButton } from "@/features/report-bug/components/BugReportButton.tsx";
import { AIAssistantChat } from "@/shared/components/AIAssistantChat.tsx";
import { AvatarWithProgress } from "@/shared/components/AvatarWithProgress.tsx";
import {
  DropdownMenu,
  DropdownMenuContent, DropdownMenuItem,
  DropdownMenuTrigger
} from "@/shared/components/ui/dropdown-menu.tsx";
import { Code2, LogOut, User } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { ThemeToggle } from "./ThemeToggle";

const mockUser = {
  id: '1',
  username: 'João Silva',
  email: 'joao@email.com',
  avatar: null,
  level: 12,
  currentXP: 2450,
  nextLevelXP: 3000,
  totalCompletedCourses: 8,
  coursesInProgress: 3,
  totalStudyHours: 47,
  streakDays: 15
};

export const NavbarLoged = () => {
  const {isAuthenticated, logout, user } = useAuth();
  const navigate = useNavigate();
  const { data: xpSummary } = useMyXpSummary();
  const { data: streak } = useMyStreak();

  const currentXP   = xpSummary?.totalXp ?? mockUser.currentXP;
  const nextLevelXP = xpSummary?.currentLevel ? (xpSummary.currentLevel.xpRequired + 1500) : mockUser.nextLevelXP;
  const level       = xpSummary?.currentLevel?.id ?? mockUser.level;
  const streakDays  = streak?.currentStreakDays ?? mockUser.streakDays;

  const displayUser = {
    ...mockUser,
    username:  user?.username  ?? mockUser.username,
    email:     user?.email     ?? mockUser.email,
    currentXP,
    nextLevelXP,
    level,
    streakDays,
  };

  const xpRemaining = nextLevelXP - currentXP;
  const progressPercentage = ((currentXP / nextLevelXP) * 100).toFixed(1);

  return (
      <nav datatype={'fixed'} className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
          <div className="container mx-auto px-4 h-16 flex items-center justify-between">
              <Link
                  to={isAuthenticated ? "/dashboard" : "/"}
                  className="flex items-center gap-2 font-bold text-xl"
              >
                  <Code2 className="text-primary" />
                  <span className="bg-gradient-hero bg-clip-text text-transparent">Code Level</span>
              </Link>

              <div className="flex items-center gap-4">
                <BugReportButton />
                <AIAssistantChat />
                <ThemeToggle />

                <DropdownMenu modal={false}>
                  <DropdownMenuTrigger>
                    <div className="cursor-pointer hover:opacity-80 transition">
                      <AvatarWithProgress
                        user={user}
                        size="sm"
                        showProgress={true}
                      />
                    </div>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" >
                    <div className="px-4 py-3 border-b bg-muted/50">
                      <div className="flex items-center gap-3">
                        <AvatarWithProgress
                          user={displayUser}
                          size="sm"
                          showProgress={false}
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-sm truncate">{displayUser.username}</p>
                          <p className="text-xs text-muted-foreground">Nível {displayUser.level ?? 1}</p>
                        </div>
                      </div>

                      <div className="mt-3 space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-muted-foreground">Progresso</span>
                          <span className="font-medium">{progressPercentage ?? 12}%</span>
                        </div>
                        <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary transition-all duration-500"
                            style={{ width: `${progressPercentage ?? 12}%` }}
                          />
                        </div>
                        <div className="flex flex-col gap-0.5 text-xs text-muted-foreground">
                          <div className="flex justify-between gap-4">
                            <span>{displayUser.currentXP} / {displayUser.nextLevelXP} XP</span>
                            <span>{xpRemaining} restantes</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <DropdownMenuItem
                      className="gap-2"
                      onClick={() => navigate("/profile")}>
                      <User className="w-4 h-4" />
                      <span>Meu Perfil</span>
                    </DropdownMenuItem>

                    <DropdownMenuItem
                      onClick={async() => {
                        await logout();
                        navigate("/dashboard");
                      }}
                      className="gap-2 text-destructive hover:bg-destructive hover:text-destructive-foreground"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sair</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
          </div>
      </nav>
  );
};
