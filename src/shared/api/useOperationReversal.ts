import type { UseMutationResult } from '@tanstack/react-query';
import { useMutation } from '@tanstack/react-query';

import type { ReversalExecutResultDto } from '../model';
import type { ReversalRequestData } from './client';
import { apiClient } from './client';

export const useOperationReversal = (): UseMutationResult<
    ReversalExecutResultDto,
    Error,
    ReversalRequestData,
    unknown
> => {
    return useMutation<ReversalExecutResultDto, Error, ReversalRequestData>({
        mutationFn: async (data) => {
            return await apiClient.reversalOperation(data);
        },
        retry: false,
    });
};
