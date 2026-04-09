import type { UseQueryResult } from '@tanstack/react-query';
import { useQuery } from '@tanstack/react-query';

import type { CardSearchResultDto } from '../model';
import { useCardDetailsLimitsStore } from '../store/useCardDetailsLimitsStore';
import { useCardSearchStore } from '../store/useCardSearchStore';
import { apiClient } from './client';
import { QUERY_KEYS } from './config';

export const useCardsSearch = (): UseQueryResult<CardSearchResultDto, unknown> => {
    const cardNum = useCardSearchStore((state) => state.cardNum);
    const [resetLimitsFilter, setLimitsSearchEnabled] = useCardDetailsLimitsStore((state) => [
        state.resetFilter,
        state.setSearchEnabled,
    ]);
    const query = useQuery({
        queryKey: [QUERY_KEYS.CARDS_SEARCH, cardNum],
        queryFn: async () => {
            const response = await apiClient.searchCards(cardNum);
            return response;
        },
        onSuccess: async () => {
            resetLimitsFilter();
            setLimitsSearchEnabled(true);
        },
        retry: false,
        enabled: !!cardNum,
        refetchOnWindowFocus: false,
        refetchOnMount: false,
    });

    return query;
};
