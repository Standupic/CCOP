import type { UseMutationResult } from '@tanstack/react-query';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNotifications } from '@vtb-ermo/notifications';

import type { LimitDetailDto } from '../model';
import { useAddLimitStore } from '../store/useAddLimitStore';
import { filterUndefined } from '../utils/dataUtils';
import { apiClient } from './client';
import { QUERY_KEYS } from './config';

const useAddLimit = (callback: () => void): UseMutationResult<LimitDetailDto, unknown, void, unknown> => {
    const [filter, resetFilter] = useAddLimitStore((state) => [state.filter, state.resetFilter]);
    const queryClient = useQueryClient();
    const { publish } = useNotifications();

    const query = useMutation({
        mutationFn: () => {
            if (!filter) {
                throw new Error('NO FILTER');
            }
            return apiClient.addLimit(filterUndefined(filter));
        },
        onSuccess: async () => {
            publish({
                id: `addLimitSuccess ${crypto.randomUUID()}`,
                message: `Лимит успешно изменен/добавлен`,
                type: 'SUCCESS',
            });
            queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.LIMITS], refetchType: 'all' });
            callback();
        },
        onError: () => {
            publish({
                id: `addLimitError ${crypto.randomUUID()}`,
                message: `Не удалось изменить/добавить лимит`,
                type: 'DANGER',
            });
        },
        cacheTime: Infinity,
        retry: false,
        onSettled: () => resetFilter(),
    });

    return query;
};

export default useAddLimit;
