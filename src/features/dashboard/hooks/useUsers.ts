import { useQuery } from '@tanstack/react-query';
import { userService } from '../api/user.service';

export const USER_KEYS = {
    all: ['users'] as const,
    detail: (id: string) => ['users', id] as const,
};

export const useUsers = () =>
    useQuery({
        queryKey: USER_KEYS.all,
        queryFn: () => userService.getUsers(),
    });

export const useUser = (id: string) =>
    useQuery({
        queryKey: USER_KEYS.detail(id),
        queryFn: () => userService.getUser(id),
        enabled: !!id,
    });
