import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { enrollmentService } from '../api/enrollment.service';
import type { LessonProgressRequest } from '../api/enrollment.service';

export const ENROLLMENT_KEYS = {
    myEnrollments: ['enrollments', 'my'] as const,
    myProgress: ['lesson-progress', 'my'] as const,
    lessonProgress: (lessonId: number) => ['lesson-progress', lessonId] as const,
};

export const useMyEnrollments = () =>
    useQuery({
        queryKey: ENROLLMENT_KEYS.myEnrollments,
        queryFn: () => enrollmentService.getMyEnrollments(),
    });

export const useEnrollCourse = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (courseId: number) => enrollmentService.enrollCourse(courseId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ENROLLMENT_KEYS.myEnrollments });
        },
    });
};

export const useMyProgress = () =>
    useQuery({
        queryKey: ENROLLMENT_KEYS.myProgress,
        queryFn: () => enrollmentService.getMyProgress(),
    });

export const useLessonProgress = (lessonId: number) =>
    useQuery({
        queryKey: ENROLLMENT_KEYS.lessonProgress(lessonId),
        queryFn: () => enrollmentService.getLessonProgress(lessonId),
        enabled: !!lessonId,
        retry: false,
    });

export const useTrackLessonProgress = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data: LessonProgressRequest) => enrollmentService.trackLessonProgress(data),
        onSuccess: (_data, vars) => {
            queryClient.invalidateQueries({ queryKey: ENROLLMENT_KEYS.lessonProgress(vars.lessonId) });
            queryClient.invalidateQueries({ queryKey: ENROLLMENT_KEYS.myProgress });
        },
    });
};

export const useCompleteLesson = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (lessonId: number) => enrollmentService.completeLesson(lessonId),
        onSuccess: (_data, lessonId) => {
            queryClient.invalidateQueries({ queryKey: ENROLLMENT_KEYS.lessonProgress(lessonId) });
            queryClient.invalidateQueries({ queryKey: ENROLLMENT_KEYS.myProgress });
            queryClient.invalidateQueries({ queryKey: ENROLLMENT_KEYS.myEnrollments });
        },
    });
};
