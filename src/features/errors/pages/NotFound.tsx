import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/features/auth/context/AuthContext.tsx";

const NotFound = () => {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  console.error("404 Error: User attempted to access non-existent route:", location.pathname);

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted">
      <div className="text-center space-y-4">
        <p className="text-8xl font-bold text-muted-foreground/20" aria-hidden="true">
          404
        </p>

        <h1 className="text-4xl font-bold">
          Página não encontrada
        </h1>

        <p className="text-xl text-muted-foreground max-w-md mx-auto">
          A página que você procura não existe ou foi movida.
        </p>

        <Link
          to={isAuthenticated ? "/dashboard" : "/"}
          className="
            inline-flex items-center justify-center
            mt-6 px-6 py-3
            rounded-lg
            bg-primary text-primary-foreground
            font-medium
            shadow-sm
            transition-all
            hover:bg-primary/90
            hover:shadow-md
            focus:outline-none
            focus:ring-2 focus:ring-primary focus:ring-offset-2
            active:scale-[0.98]
          "
        >
          Voltar para {isAuthenticated ? "o dashboard" : "a página inicial"}
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
