import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { gamificationService } from '../api/gamification.service';
import { useAuth } from '@/features/auth/context/AuthContext';

export const GAMIFICATION_KEYS = {
    xpSummary: (userId: string) => ['gamification', 'xp', userId] as const,
    streak: ['gamification', 'streak'] as const,
    achievements: (userId: string) => ['gamification', 'achievements', userId] as const,
    levels: ['gamification', 'levels'] as const,
};

export const useMyXpSummary = () => {
    const { user } = useAuth();
    return useQuery({
        queryKey: GAMIFICATION_KEYS.xpSummary(user?.id ?? ''),
        queryFn: () => gamificationService.getMyXpSummary(user!.id!),
        enabled: !!user?.id,
        staleTime: 2 * 60 * 1000,
    });
};

export const useMyStreak = () =>
    useQuery({
        queryKey: GAMIFICATION_KEYS.streak,
        queryFn: () => gamificationService.getMyStreak(),
        staleTime: 5 * 60 * 1000,
    });

export const useMyAchievements = () => {
    const { user } = useAuth();
    return useQuery({
        queryKey: GAMIFICATION_KEYS.achievements(user?.id ?? ''),
        queryFn: () => gamificationService.getMyAchievements(user!.id!),
        enabled: !!user?.id,
        staleTime: 5 * 60 * 1000,
    });
};

export const useLevels = () =>
    useQuery({
        queryKey: GAMIFICATION_KEYS.levels,
        queryFn: () => gamificationService.getLevels(),
        staleTime: 30 * 60 * 1000,
    });

export const useRecordActivity = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: () => gamificationService.recordActivity(),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: GAMIFICATION_KEYS.streak });
        },
    });
};
