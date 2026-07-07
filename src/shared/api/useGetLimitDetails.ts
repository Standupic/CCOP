import type { UseQueryResult } from '@tanstack/react-query';
import { useQuery } from '@tanstack/react-query';

import type { LimitDetailDto } from '../model';
import { apiClient } from './client';
import { QUERY_KEYS } from './config';

interface UseGetLimitsProps {
    limitId: string;
}

export const useGetLimitDetails = ({ limitId }: UseGetLimitsProps): UseQueryResult<LimitDetailDto, unknown> => {
    const query = useQuery({
        queryKey: [QUERY_KEYS.LIMIT_DETAILS, limitId],
        queryFn: async () => {
            const response = apiClient.fetchLimitById(limitId);
            return response;
        },
        enabled: !!limitId,
        retry: false,
        refetchOnWindowFocus: false,
    });

    return query;
};
