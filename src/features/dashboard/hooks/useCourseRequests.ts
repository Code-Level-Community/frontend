import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { courseRequestService } from '../api/courseRequest.service';
import type { CourseRequestCreateRequest, VoteType } from '../api/courseRequest.service';

export const CR_KEYS = {
    all: (status?: string) => ['courseRequests', status] as const,
    detail: (id: number) => ['courseRequests', 'detail', id] as const,
};

export const useCourseRequests = (status?: string) =>
    useQuery({
        queryKey: CR_KEYS.all(status),
        queryFn: () => courseRequestService.getCourseRequests(status),
    });

export const useCreateCourseRequest = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data: CourseRequestCreateRequest) => courseRequestService.createCourseRequest(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['courseRequests'] });
        },
    });
};

export const useVoteCourseRequest = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ id, voteType }: { id: number; voteType: VoteType }) =>
            courseRequestService.vote(id, voteType),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['courseRequests'] });
        },
    });
};

export const useApproveCourseRequest = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (id: number) => courseRequestService.approve(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['courseRequests'] });
        },
    });
};

export const useRejectCourseRequest = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (id: number) => courseRequestService.reject(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['courseRequests'] });
        },
    });
};

export const useCompleteCourseRequest = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ id, createdCourseId }: { id: number; createdCourseId: number }) =>
            courseRequestService.complete(id, createdCourseId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['courseRequests'] });
        },
    });
};

export const useGiveUpCourseRequest = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (id: number) => courseRequestService.giveUp(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['courseRequests'] });
        },
    });
};
