import type { UseQueryResult } from '@tanstack/react-query';
import { useQuery } from '@tanstack/react-query';

import { useAppContext } from '../hooks/useAppContext';
import type { CardSearchResultDto } from '../types/CardsApi.types';
import { apiClient } from './client';

export const useCardsSearch = (): UseQueryResult<CardSearchResultDto, unknown> => {
    const cardNum = useAppContext().cardsSearchState.cardNum;
    const query = useQuery({
        queryKey: ['cardsSearch', cardNum],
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
