import type { UseQueryResult } from '@tanstack/react-query';
import { useQuery } from '@tanstack/react-query';

import type { OperationDetailDto } from '../model';
import { apiClient } from './client';

export const useGetOperationById = (operationId: string | null): UseQueryResult<OperationDetailDto, unknown> => {
    return useQuery({
        queryKey: ['cardDetailsOperations', operationId],
        queryFn: async () => await apiClient.fetchOperationById(operationId as string),
        enabled: !!operationId,
        retry: false,
        refetchOnWindowFocus: false,
    });
};
