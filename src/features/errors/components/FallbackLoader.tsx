const FallbackLoader = () => {
    return (
        <div className="flex min-h-screen items-center justify-center bg-muted/50 p-6">
            <div className="flex flex-col items-center space-y-6 animate-fade-in">
                {/* Loading spinner */}
                <div className="relative">
                    <div className="w-12 h-12 rounded-full border-4 border-primary/20 border-t-primary animate-spin"></div>
                </div>

                {/* Text */}
                <div className="text-center">
                    <h2 className="text-2xl font-semibold text-foreground">
                        Carregando...
                    </h2>
                    <p className="mt-2 text-muted-foreground">
                        Estamos preparando tudo para você.
                    </p>
                </div>

                {/* Skeleton bars */}
                <div className="w-64 space-y-3 mt-4">
                    <div className="h-3 bg-muted-foreground/20 rounded animate-pulse" />
                    <div className="h-3 bg-muted-foreground/20 rounded animate-pulse" />
                    <div className="h-3 bg-muted-foreground/20 rounded animate-pulse" />
                </div>
            </div>
        </div>
    );
};

export default FallbackLoader;
