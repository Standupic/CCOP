import type { UseQueryResult } from '@tanstack/react-query';
import { useQuery } from '@tanstack/react-query';

import type { LimitFilterDto, LimitSearchResultDto } from '../model';
import { apiClient } from './client';
import { QUERY_KEYS } from './config';

interface UseGetLimitsProps {
    filter: LimitFilterDto;
}

export const useGetLimits = ({ filter }: UseGetLimitsProps): UseQueryResult<LimitSearchResultDto, unknown> => {
    const query = useQuery({
        queryKey: [QUERY_KEYS.LIMITS, filter],
        queryFn: async () => {
            const response = apiClient.fetchLimits(filter);
            return response;
        },
        enabled: !!filter.cardId,
        retry: false,
        refetchOnWindowFocus: false,
    });

    return query;
};
