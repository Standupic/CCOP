import type { UseQueryResult } from '@tanstack/react-query';
import { useQuery } from '@tanstack/react-query';

import type { CardOperationsSearchDto, CardOperationsSearchResultDto } from '../types/OperationsApi.types';
import { apiClient } from './client';

export const useGetCardOperations = (
    body: CardOperationsSearchDto
): UseQueryResult<CardOperationsSearchResultDto, unknown> => {
    const { cardId } = body.filter;

    return useQuery({
        queryKey: ['cardDetailsOperations', cardId],
        queryFn: async () => await apiClient.fetchCardOperationsByCardId(body),
        enabled: !!cardId,
    });
};
