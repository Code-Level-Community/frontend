import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
    server: {
        host: "::",
        port: 80,
    },
    plugins: [
        react(),
        ...(mode === "development" ? [] : [])
    ].filter(Boolean),
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "./src"),
        },
    },
}));
