// src/config/env.ts
type EnvConfig = {
    apiUrl: string;
    appName: string;
    isDevelopment: boolean;
    isProduction: boolean;
}

export const env: EnvConfig = {
    apiUrl: import.meta.env.VITE_API_URL || 'http://localhost:8080/api',
    appName: import.meta.env.VITE_APP_NAME || 'Code Level',
    isDevelopment: import.meta.env.DEV || true,
    isProduction: import.meta.env.PROD  || false,
};

if (!env.apiUrl) {
    throw new Error('VITE_API_URL não está configurada!');
}