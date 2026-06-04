import type { CertificateResponse } from './certificate.service';

// ── Mock data ─────────────────────────────────────────────────────────────────

let MOCK_CERTIFICATES: CertificateResponse[] = [
    {
        id: 1,
        courseId: 1,
        status: 'ISSUED',
        certificateCode: 'CERT-2024-001-WEB',
        verificationUrl: 'https://codelevel.com.br/certificates/verify/CERT-2024-001-WEB',
        requestedAt: '2024-01-15T00:00:00',
        sentAt: '2024-01-15T01:00:00',
    },
    {
        id: 2,
        courseId: 2,
        status: 'ISSUED',
        certificateCode: 'CERT-2024-002-REACT',
        verificationUrl: 'https://codelevel.com.br/certificates/verify/CERT-2024-002-REACT',
        requestedAt: '2024-01-10T00:00:00',
        sentAt: '2024-01-10T01:00:00',
    },
    {
        id: 3,
        courseId: 3,
        status: 'ISSUED',
        certificateCode: 'CERT-2024-003-NODE',
        verificationUrl: 'https://codelevel.com.br/certificates/verify/CERT-2024-003-NODE',
        requestedAt: '2024-01-05T00:00:00',
        sentAt: '2024-01-05T01:00:00',
    },
];

// ── Mock service ─────────────────────────────────────────────────────────────

export const mockCertificateService = {
    async getMyCertificates(): Promise<CertificateResponse[]> {
        return Promise.resolve([...MOCK_CERTIFICATES]);
    },

    async requestCertificate(courseId: number): Promise<CertificateResponse> {
        const existing = MOCK_CERTIFICATES.find(c => c.courseId === courseId);
        if (existing) return Promise.resolve(existing);
        const newCert: CertificateResponse = {
            id: Date.now(),
            courseId,
            status: 'PENDING',
            certificateCode: `CERT-${Date.now()}`,
            verificationUrl: '',
            requestedAt: new Date().toISOString(),
            sentAt: null,
        };
        MOCK_CERTIFICATES = [...MOCK_CERTIFICATES, newCert];
        return Promise.resolve(newCert);
    },

    async verifyCertificate(code: string): Promise<CertificateResponse> {
        const found = MOCK_CERTIFICATES.find(c => c.certificateCode === code);
        if (!found) throw new Error('Certificate not found');
        return Promise.resolve(found);
    },
};
