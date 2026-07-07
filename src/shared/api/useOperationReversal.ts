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
                id: `reversalSuccess ${crypto.randomUUID()}`,
                message: `Запрос на отмену отправлен`,
                type: 'SUCCESS',
                closable: true,
                duration: 5,
            });
        },
        onError: () => {
            publish({
                id: `reversalError ${crypto.randomUUID()}`,
                message: `Не удалось создать отмену`,
                type: 'DANGER',
                closable: true,
                duration: 5,
            });
        },
        retry: false,
    });
};
