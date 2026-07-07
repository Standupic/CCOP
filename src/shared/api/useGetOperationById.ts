import type { UseQueryResult } from '@tanstack/react-query';
import { useQuery } from '@tanstack/react-query';
import { useNotifications } from '@vtb-ermo/notifications';

import type { OperationDetailDto } from '../model';
import { apiClient } from './client';
import { QUERY_KEYS } from './config';

export const useGetOperationById = (operationId?: string): UseQueryResult<OperationDetailDto, unknown> => {
    const { publish } = useNotifications();
    return useQuery({
        queryKey: [QUERY_KEYS.OPERATION_DETAILS, operationId],
        queryFn: async () => await apiClient.fetchOperationById(operationId as string),
        onError: () => {
            publish({
                id: `reversalError ${crypto.randomUUID()}`,
                message: `Не удалось получить информацию по операции`,
                type: 'DANGER',
            });
        },
        retry: false,
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        enabled: !!operationId,
    });
};
