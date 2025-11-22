import type { UseQueryResult } from '@tanstack/react-query';
import { useQuery } from '@tanstack/react-query';

import type { TaskDto } from '../types/TasksApi.types';
import { apiClient } from './client';

export const useGetTask = (): UseQueryResult<TaskDto, unknown> => {
    const query = useQuery({
        queryKey: ['task'],
        queryFn: async (c) => {
            console.log(c);
            const response = await apiClient.startTask();
            return response;
        },
        retry: false,
        refetchOnWindowFocus: false,
        cacheTime: Infinity,
        staleTime: Infinity,
        refetchOnMount: false,
    });

    return query;
};
