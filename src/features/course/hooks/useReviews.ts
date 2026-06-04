import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { reviewService } from '../api/review.service';
import type { CourseReviewCreateRequest, LessonFeedbackCreateRequest } from '../api/review.service';

export const REVIEW_KEYS = {
    byCourse: (courseId: number) => ['reviews', 'course', courseId] as const,
    instructorFeedbacks: ['feedbacks', 'instructor'] as const,
    byLesson: (lessonId: number) => ['feedbacks', 'lesson', lessonId] as const,
};

export const useCourseReviews = (courseId: number) =>
    useQuery({
        queryKey: REVIEW_KEYS.byCourse(courseId),
        queryFn: () => reviewService.getReviewsByCourse(courseId),
        enabled: !!courseId,
    });

export const useCreateReview = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data: CourseReviewCreateRequest) => reviewService.createReview(data),
        onSuccess: (_data, vars) => {
            queryClient.invalidateQueries({ queryKey: REVIEW_KEYS.byCourse(vars.courseId) });
        },
    });
};

export const useInstructorFeedbacks = () =>
    useQuery({
        queryKey: REVIEW_KEYS.instructorFeedbacks,
        queryFn: () => reviewService.getInstructorFeedbacks(),
    });

export const useFeedbacksByLesson = (lessonId: number) =>
    useQuery({
        queryKey: REVIEW_KEYS.byLesson(lessonId),
        queryFn: () => reviewService.getFeedbacksByLesson(lessonId),
        enabled: !!lessonId,
    });

export const useCreateLessonFeedback = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data: LessonFeedbackCreateRequest) => reviewService.createLessonFeedback(data),
        onSuccess: (_data, vars) => {
            queryClient.invalidateQueries({ queryKey: REVIEW_KEYS.byLesson(vars.lessonId) });
        },
    });
};
