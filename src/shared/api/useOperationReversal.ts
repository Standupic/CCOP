import type { UseMutationResult } from '@tanstack/react-query';
import { useMutation } from '@tanstack/react-query';

import type { OperationReversalDto, OperationReversalResultDto } from '../types/OperationsApi.types';
import { apiClient } from './client';

export const useOperationReversal = (): UseMutationResult<
    OperationReversalResultDto,
    Error,
    OperationReversalDto,
    unknown
> => {
    return useMutation<OperationReversalResultDto, Error, OperationReversalDto>({
        mutationFn: async (body: OperationReversalDto) => {
            return await apiClient.reversalOperation(body);
        },
        retry: false,
    });
};
