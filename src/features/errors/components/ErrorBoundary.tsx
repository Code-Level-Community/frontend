import { useRouteError } from "react-router-dom";

const ErrorBoundary = () => {
    const error = useRouteError();
    console.error("UI Error:", error);

    return (
        <div className="flex min-h-screen items-center justify-center bg-muted">
            <div className="text-center">
                <h1 className="mb-4 text-4xl font-bold">Algo deu errado</h1>
                <p className="mb-4 text-xl text-muted-foreground">
                    Ocorreu um erro inesperado. Tente novamente.
                </p>
                <a
                    href="/"
                    className="text-primary underline hover:text-primary/90"
                >
                    Voltar ao início
                </a>
            </div>
        </div>
    );
};

export default ErrorBoundary;
