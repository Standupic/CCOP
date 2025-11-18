import type { UseQueryResult } from '@tanstack/react-query';
import { useQuery } from '@tanstack/react-query';

import type { FormsConfigurationDto } from '../types/RolesApi.types';
import type { TaskDto } from '../types/TasksApi.types';
import { apiClient } from './client';

interface UseRolesResult {
    task: TaskDto;
    userConf: FormsConfigurationDto;
}

export const useRoles = (): UseQueryResult<UseRolesResult, unknown> => {
    const query = useQuery({
        queryKey: ['roles'],
        queryFn: async () => {
            const roles = await apiClient.fetchRoles();
            const task = await apiClient.startTask();
            const response = {
                task: task,
                userConf: roles,
            };
            return response;
        },
        retry: false,
        refetchOnWindowFocus: false,
        cacheTime: Infinity,
        staleTime: Infinity,
    });

    return query;
};
