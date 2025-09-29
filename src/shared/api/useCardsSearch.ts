import { useMutation } from '@tanstack/react-query';

import type { CardsSearchRes } from '../types/CardsApi.types';
import { apiClient } from './client';

export const useCardsSearch = () => {
    const mutation = useMutation<CardsSearchRes, Error, string>({
        mutationFn: async (cardNum) => {
            const response = await apiClient.searchCards(cardNum);
            return response;
        },
    });

    return mutation;
};
