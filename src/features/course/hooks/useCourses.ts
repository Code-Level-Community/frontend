import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { courseService } from '../api/course.service';
import type { CourseCreateRequest } from '../api/course.service';

export const COURSE_KEYS = {
    all: ['courses'] as const,
    detail: (id: number) => ['courses', id] as const,
    modules: (courseId: number) => ['courses', courseId, 'modules'] as const,
    lessons: (moduleId: number) => ['modules', moduleId, 'lessons'] as const,
    categories: ['categories'] as const,
    tags: ['tags'] as const,
};

export const useCourses = () =>
    useQuery({
        queryKey: COURSE_KEYS.all,
        queryFn: () => courseService.getCourses(),
    });

export const useCourse = (id: number) =>
    useQuery({
        queryKey: COURSE_KEYS.detail(id),
        queryFn: () => courseService.getCourse(id),
        enabled: !!id,
    });

export const useModules = (courseId: number) =>
    useQuery({
        queryKey: COURSE_KEYS.modules(courseId),
        queryFn: () => courseService.getModules(courseId),
        enabled: !!courseId,
    });

export const useLessons = (moduleId: number) =>
    useQuery({
        queryKey: COURSE_KEYS.lessons(moduleId),
        queryFn: () => courseService.getLessons(moduleId),
        enabled: !!moduleId,
    });

export const useCategories = () =>
    useQuery({
        queryKey: COURSE_KEYS.categories,
        queryFn: () => courseService.getCategories(),
        staleTime: 10 * 60 * 1000,
    });

export const useTags = () =>
    useQuery({
        queryKey: COURSE_KEYS.tags,
        queryFn: () => courseService.getTags(),
        staleTime: 10 * 60 * 1000,
    });

export const useCreateCourse = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data: CourseCreateRequest) => courseService.createCourse(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: COURSE_KEYS.all });
        },
    });
};

export const usePublishCourse = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (id: number) => courseService.publishCourse(id),
        onSuccess: (_data, id) => {
            queryClient.invalidateQueries({ queryKey: COURSE_KEYS.all });
            queryClient.invalidateQueries({ queryKey: COURSE_KEYS.detail(id) });
        },
    });
};
