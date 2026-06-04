import { NavbarLoged } from "@/shared/components/NavbarLoged.tsx";
import { useAuth } from "@/features/auth/context/AuthContext.tsx";
import DashboardUser from "@/features/dashboard/components/DashboardUser.tsx";
import DashboardAdmin from "@/features/dashboard/components/DashboardAdmin.tsx";
import DashboardInstructor from "@/features/dashboard/components/DashboardInstructor.tsx";

const Dashboard = () => {
    const { hasRole } = useAuth();
    const isAdmin = hasRole("ROLE_ADMIN");
    const isInstructor = hasRole("ROLE_INSTRUCTOR");
    const isUserDefault = hasRole("ROLE_USER");

    return (
        <div className="min-h-screen bg-background">
            <NavbarLoged />

            {isAdmin && <DashboardAdmin />}
            {isInstructor && <DashboardInstructor />}
            {isUserDefault && <DashboardUser />}
        </div>
    );
};

export default Dashboard;
