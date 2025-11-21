import type { UseQueryResult } from '@tanstack/react-query';
import { useQuery } from '@tanstack/react-query';

import type { FormsConfigurationDto } from '../types/RolesApi.types';
import { apiClient } from './client';

export const useRoles = (): UseQueryResult<FormsConfigurationDto, unknown> => {
    const query = useQuery({
        queryKey: ['roles'],
        queryFn: async () => {
            const response = await apiClient.fetchRoles();

            return response;
        },
        retry: false,
        refetchOnWindowFocus: false,
        cacheTime: Infinity,
        staleTime: Infinity,
    });

    return query;
};
