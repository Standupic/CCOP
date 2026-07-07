import type { UseMutationResult } from '@tanstack/react-query';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNotifications } from '@vtb-ermo/notifications';

import type { AddLimitDto } from '../model';
import { useAddLimitStore } from '../store/useAddLimitStore';
import { useCardDetailsLimitsStore } from '../store/useCardDetailsLimitsStore';
import { filterData } from '../utils/dataUtils';
import { apiClient } from './client';
import { QUERY_KEYS } from './config';

const useAddLimit = (callback: () => void): UseMutationResult<AddLimitDto, unknown, void, unknown> => {
    const [filter, resetFilter] = useAddLimitStore((state) => [state.filter, state.resetFilter]);
    const [setSearchEnabled] = useCardDetailsLimitsStore((state) => [state.setSearchEnabled]);
    const queryClient = useQueryClient();
    const { publish } = useNotifications();

    const query = useMutation({
        mutationFn: () => {
            if (!filter) {
                throw new Error('NO FILTER');
            }
            return apiClient.addLimit(filterData(filter));
        },
        onSuccess: async () => {
            publish({
                id: `addLimitSuccess ${crypto.randomUUID()}`,
                message: `Лимит успешно изменен/добавлен`,
                type: 'SUCCESS',
            });
            queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.LIMITS], refetchType: 'all' });
            setSearchEnabled(true);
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
