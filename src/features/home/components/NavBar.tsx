import { Link } from "react-router-dom";
import { Button } from "@/shared/components/ui/button";
import { Code2 } from "lucide-react";
import { ThemeToggle } from "@/shared/components/ThemeToggle";

export const Navbar = () => {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2 font-bold text-xl">
                    <Code2 className="text-primary" />
                    <span className="bg-gradient-hero bg-clip-text text-transparent">Code Level</span>
                </Link>

                <div className="flex items-center gap-4">
                    {/*<Link to="/dashboard">*/}
                    {/*    <Button variant="ghost">Cursos</Button>*/}
                    {/*</Link>*/}
                    {/*<Link to="/profile">*/}
                    {/*    <Button variant="ghost">Perfil</Button>*/}
                    {/*</Link>*/}
                    {/*<Link to="/admin">*/}
                    {/*    <Button variant="ghost">Admin</Button>*/}
                    {/*</Link>*/}
                    <ThemeToggle />
                    <Link to="/auth">
                        <Button>Entrar</Button>
                    </Link>
                </div>
            </div>
        </nav>
    );
};
