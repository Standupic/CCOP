import type { UseQueryResult } from '@tanstack/react-query';
import { useQuery } from '@tanstack/react-query';

import type { OperationDetailDto } from '../model';
import { apiClient } from './client';

export const useGetOperationById = (operationId?: string): UseQueryResult<OperationDetailDto, unknown> => {
    return useQuery({
        queryKey: ['operationDetails', operationId],
        queryFn: async () => await apiClient.fetchOperationById(operationId as string),
        retry: false,
        refetchOnWindowFocus: false,
        enabled: !!operationId,
    });
};
