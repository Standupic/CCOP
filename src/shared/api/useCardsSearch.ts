import type { UseQueryResult } from '@tanstack/react-query';
import { useQuery, useQueryClient } from '@tanstack/react-query';

import type { CardSearchResultDto } from '../model';
import { useCardDetailsLimitsStore } from '../store/useCardDetailsLimitsStore';
import { useCardDetailsStore } from '../store/useCardDetailsStore';
import { useCardSearchStore } from '../store/useCardSearchStore';
import { apiClient } from './client';
import { QUERY_KEYS } from './config';

export const useCardsSearch = (): UseQueryResult<CardSearchResultDto, unknown> => {
    const cardNum = useCardSearchStore((state) => state.cardNum);
    const [resetLimitsFilter, setLimitsSearchEnabled, resetLimitsPagination] = useCardDetailsLimitsStore((state) => [
        state.resetFilter,
        state.setSearchEnabled,
        state.resetPagination,
    ]);
    const [setIsInfoMasked] = useCardDetailsStore((state) => [state.setIsInfoMasked]);
    const queryClient = useQueryClient();
    const query = useQuery({
        queryKey: [QUERY_KEYS.CARDS_SEARCH, cardNum],
        queryFn: async () => {
            const response = await apiClient.searchCards(cardNum);
            return response;
        },
        onSuccess: async () => {
            resetLimitsFilter();
            resetLimitsPagination();
            queryClient.removeQueries({ queryKey: [QUERY_KEYS.LIMITS] });
            queryClient.removeQueries({ queryKey: [QUERY_KEYS.LIMIT_DETAILS] });
            queryClient.removeQueries({ queryKey: [QUERY_KEYS.OPERATIONS_CARD_DETAILS] });
            queryClient.removeQueries({ queryKey: [QUERY_KEYS.CARD_DETAILS] });
            queryClient.removeQueries({
                predicate: (query) => {
                    return query.queryKey[0] === QUERY_KEYS.CARDS_SEARCH && query.queryKey[1] !== cardNum;
                },
            });
            setLimitsSearchEnabled(true);
            setIsInfoMasked(true);
        },
        retry: false,
        enabled: !!cardNum,
        refetchOnWindowFocus: false,
        refetchOnMount: false,
    });

    return query;
};
