import type { UseMutationResult } from '@tanstack/react-query';
import { useMutation, useQueryClient } from '@tanstack/react-query';

import type { TaskDto } from '../types/TasksApi.types';
import { apiClient } from './client';

const useCompleteTask = (): UseMutationResult<TaskDto, unknown, string, unknown> => {
    const queryClient = useQueryClient();
    const query = useMutation({
        mutationFn: (taskId: string) => apiClient.completeTask(taskId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['task'] });
        },
        cacheTime: Infinity,
        retry: false,
    });

    return query;
};

export default useCompleteTask;
