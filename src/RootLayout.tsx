import { Outlet } from "react-router-dom";
import {Suspense} from "react";
import GlobalLogoLoader from "@/features/errors/components/GlobalLogoLoader.tsx";

const RootLayout = () => {
    return (
        <Suspense fallback={<GlobalLogoLoader />}>
            <div className="app-layout">
                <Outlet />
            </div>
        </Suspense>
    );
};

export default RootLayout;
