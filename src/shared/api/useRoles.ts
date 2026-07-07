import type { UseQueryResult } from '@tanstack/react-query';
import { useQuery } from '@tanstack/react-query';

import type { FormsConfigurationDto } from '../model';
import { apiClient } from './client';
import { QUERY_KEYS } from './config';

export const useRoles = (): UseQueryResult<FormsConfigurationDto, unknown> => {
    const query = useQuery({
        queryKey: [QUERY_KEYS.ROLES],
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
