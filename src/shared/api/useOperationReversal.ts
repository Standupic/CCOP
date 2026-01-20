import type { UseMutationResult } from '@tanstack/react-query';
import { useMutation } from '@tanstack/react-query';
import { useNotifications } from '@vtb-ermo/notifications';

import type { ReversalExecutResultDto } from '../model';
import type { ReversalRequestData } from './client';
import { apiClient } from './client';

export const useOperationReversal = (): UseMutationResult<
    ReversalExecutResultDto,
    Error,
    ReversalRequestData,
    unknown
> => {
    const { publish } = useNotifications();
    return useMutation<ReversalExecutResultDto, Error, ReversalRequestData>({
        mutationFn: async (data) => {
            return await apiClient.reversalOperation(data);
        },
        onSuccess: () => {
            publish({
                id: 'reversalSuccess',
                message: `Запрос на отмену отправлен`,
                type: 'SUCCESS',
            });
        },
        onError: () => {
            publish({
                id: 'reversalError',
                message: `Не удалось создать отмену`,
                type: 'DANGER',
            });
        },
        retry: false,
    });
};
