import type { UseQueryResult } from '@tanstack/react-query';
import { useQuery } from '@tanstack/react-query';

import type { OperationsSearchDto, OperationsSearchResult } from '../types/OperationsApi.types';
import { apiClient } from './client';

export const useGetCardOperations = (body: OperationsSearchDto): UseQueryResult<OperationsSearchResult, unknown> => {
    return useQuery({
        queryKey: ['cardDetailsOperations', body],
        queryFn: async () => await apiClient.fetchCardOperationsByCardId(body),
    });
};
