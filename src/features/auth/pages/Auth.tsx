import { useState, useEffect } from "react";
import {Link, useLocation, useNavigate} from "react-router-dom";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/components/ui/tabs";
import { Code2, Loader2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useToast } from "@/shared/hooks/use-toast";

const Auth = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [activeTab, setActiveTab] = useState<string>('login');
    const { login, signup, isAuthenticated, isLoading: authLoading } = useAuth();
    const { toast } = useToast();

    const [loginUsername, setLoginUsername] = useState("");
    const [loginPassword, setLoginPassword] = useState("");
    const [signupName, setSignupName] = useState("");
    const [signupEmail, setSignupEmail] = useState("");
    const [signupPassword, setSignupPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    // Redirect if already authenticated
    useEffect(() => {
        // ✅ Só redireciona se realmente estiver autenticado E não estiver carregando
        if (isAuthenticated && !authLoading) {
            navigate("/dashboard");
        }
    }, [isAuthenticated, authLoading, navigate]);

    useEffect(() => {
        const hash = location.hash.replace('#', '');
        if (hash === 'signup' || hash === 'login') {
            setActiveTab(hash);
        } else {
            setActiveTab('login');
        }
    }, [location.hash]);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const result = await login(loginUsername, loginPassword);

            if (result.success) {
                toast({
                    title: "Login realizado!",
                    description: "Bem-vindo de volta!",
                });
                // ✅ Navega apenas em caso de sucesso
                navigate("/dashboard");
            } else {
                toast({
                    title: "Erro no login",
                    description: "Username or password invalid",
                    variant: "destructive",
                });
            }
        } catch (error: any) {
            toast({
                title: "Erro no login",
                description: error?.message || "Ocorreu um erro ao fazer login",
                variant: "destructive",
            });
        } finally {
            setIsLoading(false);
        }
    };

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const result = await signup(signupName, signupEmail, signupPassword);

            if (result.success) {
                toast({
                    title: "Conta criada!",
                    description: "Bem-vindo ao Code Level!",
                });
                // ✅ Navega apenas em caso de sucesso
                navigate("/dashboard");
            } else {
                toast({
                    title: "Erro ao criar conta",
                    description: result.error || "Não foi possível criar a conta",
                    variant: "destructive",
                });
            }
        } catch (error: any) {
            toast({
                title: "Erro ao criar conta",
                description: error?.message || "Ocorreu um erro ao criar a conta",
                variant: "destructive",
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-muted/30 p-4">
            <div className="w-full max-w-md">
                <Link to="/" className="flex items-center justify-center gap-2 mb-8">
                    <Code2 className="text-primary w-8 h-8" />
                    <span className="font-bold text-2xl bg-gradient-hero bg-clip-text text-transparent">
                        Code Level
                    </span>
                </Link>

                <Tabs defaultValue={activeTab} className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="login">Entrar</TabsTrigger>
                        <TabsTrigger value="signup" id={"signup"}>Criar Conta</TabsTrigger>
                    </TabsList>

                    <TabsContent value="login">
                        <Card>
                            <CardHeader>
                                <CardTitle>Bem-vindo de volta!</CardTitle>
                                <CardDescription>
                                    Entre com sua conta para continuar aprendendo
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={handleLogin} className="space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="login-username">Username</Label>
                                        <Input
                                            id="login-username"
                                            type="text"
                                            placeholder="johndoe"
                                            value={loginUsername}
                                            onChange={(e) => setLoginUsername(e.target.value)}
                                            required
                                            disabled={isLoading}
                                            autoComplete={"username"}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="login-password">Senha</Label>
                                        <Input
                                            id="login-password"
                                            type="password"
                                            placeholder="••••••••"
                                            value={loginPassword}
                                            onChange={(e) => setLoginPassword(e.target.value)}
                                            required
                                            disabled={isLoading}
                                            autoComplete={"current-password"}
                                        />
                                    </div>
                                    <Button type="submit" className="w-full" disabled={isLoading}>
                                        {isLoading ? (
                                            <>
                                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                                Entrando...
                                            </>
                                        ) : (
                                            "Entrar"
                                        )}
                                    </Button>
                                </form>
                                <div className="mt-4 p-3 bg-muted/50 rounded-lg text-sm text-muted-foreground">
                                    <p className="font-medium mb-1">Usuários de teste:</p>
                                    <p>Admin: admin / admin</p>
                                    <p>User: user / user</p>
                                    <p>Instructor: instructor / instructor</p>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="signup">
                        <Card>
                            <CardHeader>
                                <CardTitle>Criar conta</CardTitle>
                                <CardDescription>
                                    Comece sua jornada de aprendizado gratuitamente
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={handleSignup} className="space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="signup-name">Nome completo</Label>
                                        <Input
                                            id="signup-name"
                                            type="text"
                                            placeholder="Seu nome"
                                            value={signupName}
                                            onChange={(e) => setSignupName(e.target.value)}
                                            required
                                            disabled={isLoading}
                                            autoComplete={"new-password"}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="signup-email">Email</Label>
                                        <Input
                                            id="signup-email"
                                            type="email"
                                            placeholder="seu@email.com"
                                            value={signupEmail}
                                            onChange={(e) => setSignupEmail(e.target.value)}
                                            required
                                            disabled={isLoading}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="signup-password">Senha</Label>
                                        <Input
                                            id="signup-password"
                                            type="password"
                                            placeholder="••••••••"
                                            value={signupPassword}
                                            onChange={(e) => setSignupPassword(e.target.value)}
                                            required
                                            disabled={isLoading}
                                        />
                                    </div>
                                    <Button type="submit" variant="hero" className="w-full" disabled={isLoading}>
                                        {isLoading ? (
                                            <>
                                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                                Criando conta...
                                            </>
                                        ) : (
                                            "Criar conta grátis"
                                        )}
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>

                <p className="text-center text-sm text-muted-foreground mt-4">
                    Ao continuar, você concorda com nossos{" "}
                    <a href="#" className="text-primary hover:underline">
                        Termos de Uso
                    </a>
                </p>
            </div>
        </div>
    );
};

export default Auth;