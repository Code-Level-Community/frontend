import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { learningPathService } from '../api/learningPath.service';
import type { LearningPathCreateRequest } from '../api/learningPath.service';

export const LP_KEYS = {
    all: ['learningPaths'] as const,
    detail: (id: number) => ['learningPaths', id] as const,
};

export const useLearningPaths = () =>
    useQuery({
        queryKey: LP_KEYS.all,
        queryFn: () => learningPathService.getLearningPaths(),
    });

export const useCreateLearningPath = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data: LearningPathCreateRequest) => learningPathService.createLearningPath(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: LP_KEYS.all });
        },
    });
};
