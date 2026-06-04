import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { certificateService } from '../api/certificate.service';

export const CERTIFICATE_KEYS = {
    my: ['certificates', 'my'] as const,
};

export const useMyCertificates = () =>
    useQuery({
        queryKey: CERTIFICATE_KEYS.my,
        queryFn: () => certificateService.getMyCertificates(),
    });

export const useRequestCertificate = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (courseId: number) => certificateService.requestCertificate(courseId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: CERTIFICATE_KEYS.my });
        },
    });
};
