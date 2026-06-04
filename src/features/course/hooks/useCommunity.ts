import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { communityService } from '../api/community.service';
import type { QuestionCreateRequest, AnswerCreateRequest, CommunityVoteType } from '../api/community.service';

export const COMMUNITY_KEYS = {
    questions: (courseId?: number) => ['community', 'questions', courseId] as const,
    answers: (questionId: number) => ['community', 'answers', questionId] as const,
};

export const useQuestions = (courseId?: number) =>
    useQuery({
        queryKey: COMMUNITY_KEYS.questions(courseId),
        queryFn: () => communityService.getQuestions(courseId),
    });

export const useCreateQuestion = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data: QuestionCreateRequest) => communityService.createQuestion(data),
        onSuccess: (_data, vars) => {
            queryClient.invalidateQueries({ queryKey: COMMUNITY_KEYS.questions(vars.courseId) });
        },
    });
};

export const useVoteQuestion = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ id, voteType }: { id: number; voteType: CommunityVoteType }) =>
            communityService.voteQuestion(id, voteType),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['community', 'questions'] });
        },
    });
};

export const useAnswers = (questionId: number) =>
    useQuery({
        queryKey: COMMUNITY_KEYS.answers(questionId),
        queryFn: () => communityService.getAnswers(questionId),
        enabled: !!questionId,
    });

export const useCreateAnswer = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data: AnswerCreateRequest) => communityService.createAnswer(data),
        onSuccess: (_data, vars) => {
            queryClient.invalidateQueries({ queryKey: COMMUNITY_KEYS.answers(vars.questionId) });
            queryClient.invalidateQueries({ queryKey: ['community', 'questions'] });
        },
    });
};

export const useVoteAnswer = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ id, voteType }: { id: number; voteType: CommunityVoteType }) =>
            communityService.voteAnswer(id, voteType),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['community', 'answers'] });
        },
    });
};

export const useAcceptAnswer = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (id: number) => communityService.acceptAnswer(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['community'] });
        },
    });
};
