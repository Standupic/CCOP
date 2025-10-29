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
        // onSuccess: (data) => {
        //     const numericRegex = /^\d+$/;
        //     if (!numericRegex.test(cardNum)) {
        //         setFieldValue(data.items[0].dpan);
        //     }
        // },
        retry: false,
        enabled: !!cardNum,
        refetchOnWindowFocus: false,
    });

    return query;
};
