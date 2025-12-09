import type { UseMutationResult } from '@tanstack/react-query';
import { useMutation } from '@tanstack/react-query';

import type { TaskDto } from '../types/TasksApi.types';
import { apiClient } from './client';

const useCompleteTask = (): UseMutationResult<TaskDto, unknown, string, unknown> => {
    const query = useMutation({
        mutationFn: (taskId: string) => apiClient.completeTask(taskId),
        cacheTime: Infinity,
        retry: false,
    });

    return query;
};

export default useCompleteTask;
