import { Link } from "react-router-dom";
import { Code2 } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import {Avatar, AvatarFallback} from "@radix-ui/react-avatar";
import {AIAssistantChat} from "@/shared/components/AIAssistantChat.tsx";
import {BugReportButton} from "@/features/report-bug/components/BugReportButton.tsx";
import {useAuth} from "@/features/auth/context/AuthContext.tsx";

export const NavbarLoged = () => {
    const {isAuthenticated, logout, user } = useAuth();

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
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
                    <Link to="/" onClick={logout}>
                        <Avatar className="cursor-pointer hover:opacity-80 transition">
                            {/*<AvatarImage src={user?.avatarUrl} />*/}
                            <AvatarFallback
                                className={"bg-primary text-primary-foreground rounded-full h-9 w-9 flex items-center justify-center"}
                            >
                                {user?.username?.charAt(0).toUpperCase()}
                            </AvatarFallback>
                        </Avatar>
                    </Link>
                </div>
            </div>
        </nav>
    );
};
