import type { UseMutationResult } from '@tanstack/react-query';
import { useMutation } from '@tanstack/react-query';

import type { LimitDetailDto } from '../model';
import { useAddLimitStore } from '../store/useAddLimitStore';
import { filterUndefined } from '../utils/dataUtils';
import { apiClient } from './client';

const useAddLimit = (): UseMutationResult<LimitDetailDto, unknown, void, unknown> => {
    const [filter, resetFilter] = useAddLimitStore((state) => [state.filter, state.resetFilter]);

    const query = useMutation({
        mutationFn: () => {
            if (!filter) {
                throw new Error('');
            }
            return apiClient.addLimit(filterUndefined(filter));
        },
        cacheTime: Infinity,
        retry: false,
        onSettled: () => resetFilter(),
    });

    return query;
};

export default useAddLimit;
