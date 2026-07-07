import type { UseMutationResult } from '@tanstack/react-query';
import { useMutation, useQueryClient } from '@tanstack/react-query';

import type { TaskDto } from '../model';
import { useErmoStore } from '../store/useErmoStore';
import { apiClient } from './client';
import { QUERY_KEYS } from './config';

const useCompleteTask = (callback: () => void): UseMutationResult<TaskDto, unknown, string, unknown> => {
    const [setGetTaskEnabled] = useErmoStore((state) => [state.setGetTaskEnabled]);
    const queryClient = useQueryClient();
    const query = useMutation({
        mutationFn: (taskId: string) => apiClient.completeTask(taskId),
        onSuccess: () => {
            setGetTaskEnabled(true);
            queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.TASK] });
            callback();
        },
        cacheTime: Infinity,
        retry: false,
    });

    return query;
};

export default useCompleteTask;
