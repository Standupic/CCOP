import type { UseMutationResult } from '@tanstack/react-query';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNotifications } from '@vtb-ermo/notifications';

import type { LimitDetailDto } from '../model';
import { useCardDetailsLimitsStore } from '../store/useCardDetailsLimitsStore';
import { useEditLimitStore } from '../store/useEditLimitStore';
import { compareLimitDetailDto, filterData } from '../utils/dataUtils';
import { apiClient } from './client';
import { QUERY_KEYS } from './config';

const useEditLimit = (
    callback: () => void,
    oldLimitData: LimitDetailDto | undefined
): UseMutationResult<LimitDetailDto, unknown, void, unknown> => {
    const [filter, resetFilter] = useEditLimitStore((state) => [state.filter, state.resetFilter]);
    const [setSearchEnabled] = useCardDetailsLimitsStore((state) => [state.setSearchEnabled]);
    const queryClient = useQueryClient();
    const { publish } = useNotifications();

    const query = useMutation({
        mutationFn: () => {
            if (!filter || !oldLimitData) {
                throw new Error('NO FILTER');
            }
            const filteredData = filterData(filter);
            return apiClient.editLimit({
                ...filteredData,
                oldLimitDiff: compareLimitDetailDto(oldLimitData, filteredData as LimitDetailDto),
            });
        },
        onSuccess: async () => {
            publish({
                id: `addLimitSuccess ${crypto.randomUUID()}`,
                message: `Лимит успешно изменен/добавлен`,
                type: 'SUCCESS',
            });
            await Promise.all([
                queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.LIMITS], refetchType: 'all' }),
                queryClient.invalidateQueries({
                    queryKey: filter?.limitId
                        ? [QUERY_KEYS.LIMIT_DETAILS, filter?.limitId]
                        : [QUERY_KEYS.LIMIT_DETAILS],
                    refetchType: 'all',
                }),
            ]);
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

export default useEditLimit;
