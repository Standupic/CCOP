import type { UseQueryResult } from '@tanstack/react-query';
import { useQuery } from '@tanstack/react-query';

import type { LimitSearchResultDto } from '../model';
import { useCardDetailsLimitsStore } from '../store/useCardDetailsLimitsStore';
import { apiClient } from './client';
import { QUERY_KEYS } from './config';

interface UseGetLimitsProps {
    cardId?: string;
}

export const useGetLimits = ({ cardId }: UseGetLimitsProps): UseQueryResult<LimitSearchResultDto, unknown> => {
    if (!cardId) {
        throw new Error(`CARD_ID: ${cardId}`);
    }
    const [filter, pagination, searchEnabled, setSearchEnabled] = useCardDetailsLimitsStore((state) => [
        state.filter,
        state.pagination,
        state.searchEnabled,
        state.setSearchEnabled,
    ]);
    const query = useQuery({
        queryKey: [QUERY_KEYS.LIMITS, cardId],
        queryFn: async () => {
            const response = apiClient.fetchLimits({
                filter: { ...filter, cardId },
                pagination,
            });
            return response;
        },
        onSettled: () => {
            setSearchEnabled(false);
        },
        enabled: searchEnabled,
        retry: false,
        refetchOnWindowFocus: false,
    });

    return query;
};
