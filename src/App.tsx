import { Toaster } from "@/shared/components/ui/toaster";
import { Toaster as Sonner } from "@/shared/components/ui/sonner";
import { TooltipProvider } from "@/shared/components/ui/tooltip";
import { QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import Auth from "@/features/auth/pages/Auth";
import { queryClient } from "@/shared/lib/queryClient";
import Index from "@/features/home/pages/Index";
import { AuthProvider } from "@/features/auth/context/AuthContext";
import { PrivateRoute } from "@/features/auth/components/PrivateRoute";
import NotFound from "@/features/errors/pages/NotFound";
import RootLayout from "@/RootLayout.tsx";
import ErrorBoundary from "@/features/errors/components/ErrorBoundary.tsx";
import Dashboard from "@/features/dashboard/pages/Dashboard.tsx";
import Course from "@/features/course/pages/Course.tsx";
import Profile from "@/features/profile/pages/Profile.tsx";
import DashboardAdmin from "@/features/dashboard/components/DashboardAdmin.tsx";
import DashboardInstructor from "@/features/dashboard/components/DashboardInstructor.tsx";
import {RoleBasedRoute} from "@/features/auth/components/RoleBasedRoute.tsx";

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter
            future={{
              v7_startTransition: true,
              v7_relativeSplatPath: true,
            }}
          >
            <Routes>
              <Route
                path="/"
                element={<RootLayout />}
                errorElement={<ErrorBoundary />}
              >
                <Route index element={<Index />} />
                <Route path="auth" element={<Auth />} />

                {/* Rotas protegidas por autenticação apenas */}
                <Route
                  path="dashboard"
                  element={
                    <PrivateRoute>
                      <Dashboard />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="course/:id"
                  element={
                    <PrivateRoute>
                      <Course />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="profile"
                  element={
                    <PrivateRoute>
                      <Profile />
                    </PrivateRoute>
                  }
                />

                {/* Rotas protegidas por roles */}
                <Route
                  path="admin"
                  element={
                    <RoleBasedRoute allowedRoles={["ROLE_ADMIN"]}>
                      <DashboardAdmin />
                    </RoleBasedRoute>
                  }
                />
                <Route
                  path="instructor"
                  element={
                    <RoleBasedRoute allowedRoles={["ROLE_INSTRUCTOR", "ROLE_ADMIN"]}>
                      <DashboardInstructor />
                    </RoleBasedRoute>
                  }
                />

                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
