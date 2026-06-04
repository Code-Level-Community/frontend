import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "@/features/auth/context/AuthContext";
import { useToast } from "@/shared/hooks/use-toast";
import { useEffect, useState } from "react";

interface RoleBasedRouteProps {
  children: React.ReactNode;
  allowedRoles: string[];
  requireAll?: boolean; // Se true, precisa ter TODAS as roles. Se false, precisa ter PELO MENOS UMA
}

export const RoleBasedRoute = ({
                                 children,
                                 allowedRoles,
                                 requireAll = false
                               }: RoleBasedRouteProps) => {
  const { isAuthenticated, isLoading, roles, hasRole, hasAnyRole } = useAuth();
  const location = useLocation();
  const { toast } = useToast();
  const [hasShownToast, setHasShownToast] = useState(false);

  const hasRequiredRoles = requireAll
    ? allowedRoles.every(role => hasRole(role))
    : hasAnyRole(allowedRoles);

  useEffect(() => {
    if (!isLoading && isAuthenticated && !hasRequiredRoles && !hasShownToast) {
      toast({
        variant: "destructive",
        title: "Acesso negado",
        description: "Você não tem permissão para acessar esta página.",
      });
      setHasShownToast(true);
    }
  }, [isLoading, isAuthenticated, hasRequiredRoles, hasShownToast, toast]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/auth" state={{ from: location.pathname }} replace />;
  }

  if (!hasRequiredRoles) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};
