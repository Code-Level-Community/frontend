import { api } from '@/shared/lib/axios';
import { env } from '@/shared/config/env';
import { mockCertificateService } from './certificate.mock';

// ── Types ────────────────────────────────────────────────────────────────────

export type CertificateResponse = {
    id: number;
    courseId: number;
    status: 'PENDING' | 'ISSUED' | 'FAILED';
    certificateCode: string;
    verificationUrl: string;
    requestedAt: string;
    sentAt: string | null;
}

// ── Real service ─────────────────────────────────────────────────────────────

const realCertificateService = {
    async getMyCertificates(): Promise<CertificateResponse[]> {
        const res = await api.get('/certificates/my');
        return res.data;
    },

    async requestCertificate(courseId: number): Promise<CertificateResponse> {
        const res = await api.post('/certificates/request', { courseId });
        return res.data;
    },

    async verifyCertificate(code: string): Promise<CertificateResponse> {
        const res = await api.get(`/certificates/verify/${code}`);
        return res.data;
    },
};

// ── Export ───────────────────────────────────────────────────────────────────

export const certificateService = env.useMock ? mockCertificateService : realCertificateService;
