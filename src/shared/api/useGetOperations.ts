import type { UseQueryResult } from '@tanstack/react-query';
import { useQuery } from '@tanstack/react-query';

import type { OperationsSearchDto, OperationsSearchResult } from '../types/OperationsApi.types';
import { apiClient } from './client';

export const useGetOperations = (body: OperationsSearchDto): UseQueryResult<OperationsSearchResult> => {
    return useQuery({
        queryKey: ['cardDetailsOperations', body],
        queryFn: async () => await apiClient.fetchOperationsByFilter(body),
        retry: false,
        refetchOnWindowFocus: false,
    });
};
