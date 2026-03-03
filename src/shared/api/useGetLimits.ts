import type { UseQueryResult } from '@tanstack/react-query';
import { useQuery } from '@tanstack/react-query';

import type { LimitSearchResultDto } from '../model';
import type { LimitsFilterUI } from '../store/useCardDetailsLimitsStore';
import { useCardDetailsLimitsStore } from '../store/useCardDetailsLimitsStore';
import { apiClient } from './client';
import { QUERY_KEYS } from './config';

interface UseGetLimitsProps {
    cardId?: string;
}

const filterLimitFilter = (filters: LimitsFilterUI): LimitsFilterUI => {
    const filteredFilters: LimitsFilterUI = {};
    if (filters.levels !== undefined && filters.levels.length !== 0) {
        filteredFilters.levels = filters.levels;
    }
    if (filters.operationSelectionCodes !== undefined && filters.operationSelectionCodes.length !== 0) {
        filteredFilters.operationSelectionCodes = filters.operationSelectionCodes;
    }
    if (filters.periodTypes !== undefined && filters.periodTypes.length !== 0) {
        filteredFilters.periodTypes = filters.periodTypes;
    }
    if (filters.sourcesInfo !== undefined && filters.sourcesInfo.length !== 0) {
        filteredFilters.sourcesInfo = filters.sourcesInfo;
    }
    if (filters.statuses !== undefined && filters.statuses.length !== 0) {
        filteredFilters.statuses = filters.statuses;
    }

    return filteredFilters;
};

export const useGetLimits = ({ cardId }: UseGetLimitsProps): UseQueryResult<LimitSearchResultDto, unknown> => {
    if (!cardId) {
        throw new Error(`CARD_ID: ${cardId}`);
    }
    const [filter, pagination, setPagination] = useCardDetailsLimitsStore((state) => [
        state.filter,
        state.pagination,
        state.setPagination,
    ]);

    const query = useQuery({
        queryKey: [QUERY_KEYS.LIMITS, cardId, filter],
        queryFn: async () => {
            const response = apiClient.fetchLimits({
                filter: { ...filterLimitFilter(filter), cardId },
                pagination,
            });
            return response;
        },
        onSettled: (data) => {
            if (data?.pagination) {
                setPagination(data.pagination);
            }
        },
        retry: false,
        refetchOnWindowFocus: false,
        refetchOnMount: false,
    });

    return query;
};
