import type { UseQueryResult } from '@tanstack/react-query';
import { useQuery } from '@tanstack/react-query';

import type { CardSearchResultDto } from '../model';
import { useCardSearchStore } from '../store/useCardSearchStore';
import { apiClient } from './client';
import { QUERY_KEYS } from './config';

export const useCardsSearch = (): UseQueryResult<CardSearchResultDto, unknown> => {
    const cardNum = useCardSearchStore((state) => state.cardNum);
    const query = useQuery({
        queryKey: [QUERY_KEYS.CARDS_SEARCH, cardNum],
        queryFn: async () => {
            const response = await apiClient.searchCards(cardNum);
            return response;
        },
        retry: false,
        enabled: !!cardNum,
        refetchOnWindowFocus: false,
        refetchOnMount: false,
    });

    return query;
};
