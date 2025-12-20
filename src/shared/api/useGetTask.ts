import type { UseQueryResult } from '@tanstack/react-query';
import { useQuery } from '@tanstack/react-query';

import { useErmoStore } from '../store/useErmoStore';
import type { TaskDto } from '../types/TasksApi.types';
import { apiClient } from './client';

export const useGetTask = (): UseQueryResult<TaskDto, unknown> => {
    const taskId = new URLSearchParams(window.location.search).get('task-id');
    const ermoProps = useErmoStore((state) => state.ermoProps);

    const query = useQuery({
        queryKey: ['task'],
        queryFn: async () => {
            const response = await apiClient.getTask();
            return response;
        },
        onSuccess: (data) => {
            ermoProps?.startTask(Number(data.id));
        },
        enabled: taskId === null,
        retry: false,
        refetchOnWindowFocus: false,
        cacheTime: Infinity,
        staleTime: 1000,
        refetchOnMount: true,
    });

    return query;
};
