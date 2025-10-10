import type { UseMutationResult } from '@tanstack/react-query';
import { useMutation } from '@tanstack/react-query';

import type { CardSearchResultDto } from '../types/CardsApi.types';
import { apiClient } from './client';

export const useCardsSearch = (): UseMutationResult<CardSearchResultDto, Error, string, unknown> => {
    const mutation = useMutation<CardSearchResultDto, Error, string>({
        mutationFn: async (cardNum) => {
            const response = await apiClient.searchCards(cardNum);
            return response;
        },
    });

    return mutation;
};
