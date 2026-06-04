// src/config/env.ts
type EnvConfig = {
    apiUrl: string;
    appName: string;
    useMock: boolean;
    isDevelopment: boolean;
    isProduction: boolean;
}

export const env: EnvConfig = {
    apiUrl:        import.meta.env.VITE_API_URL  || 'http://localhost:8080/api',
    appName:       import.meta.env.VITE_APP_NAME || 'Code Level',
    useMock:       import.meta.env.VITE_USE_MOCK === 'true',
    isDevelopment: import.meta.env.DEV,
    isProduction:  import.meta.env.PROD,
};

if (!env.useMock && !env.apiUrl) {
    throw new Error('VITE_API_URL não está configurada!');
}
