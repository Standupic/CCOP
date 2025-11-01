import type { UseQueryResult } from '@tanstack/react-query';
import { useQuery } from '@tanstack/react-query';

import type { LimitFilterDto, LimitSearchResultDto } from '../types/LimitsApi.types';
import { apiClient } from './client';

interface UseGetLimitsProps {
    filter: LimitFilterDto;
}

export const useGetLimits = ({ filter }: UseGetLimitsProps): UseQueryResult<LimitSearchResultDto, unknown> => {
    const query = useQuery({
        queryKey: ['limits', filter],
        queryFn: async () => {
            const response = apiClient.fetchLimits(filter);
            return response;
        },
        retry: false,
        enabled: !!filter.cardId,
        refetchOnWindowFocus: false,
    });

    return query;
};
