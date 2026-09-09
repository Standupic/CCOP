import type { UseQueryResult } from '@tanstack/react-query';
import { useQuery, useQueryClient } from '@tanstack/react-query';

import { LIMIT_SOURCE_MAPPING } from '../constants/uiMappings';
import type { LimitSearchResultDto } from '../model';
import type { LimitsFilterUI } from '../store/useCardDetailsLimitsStore';
import { useCardDetailsLimitsStore } from '../store/useCardDetailsLimitsStore';
import { apiClient } from './client';
import { QUERY_KEYS } from './config';

interface UseGetLimitsProps {
    cardId?: string;
    clientId?: string;
    productInstanceId?: string;
    groupCode?: string;
    holderId?: string;
    representativeId?: string;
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
        filteredFilters.sourcesInfo = filters.sourcesInfo.map(
            (source) => LIMIT_SOURCE_MAPPING[source as keyof typeof LIMIT_SOURCE_MAPPING]
        );
    }
    if (filters.statuses !== undefined && filters.statuses.length !== 0) {
        filteredFilters.statuses = filters.statuses;
    }

    return filteredFilters;
};

export const useGetLimits = ({
    cardId,
    clientId,
    groupCode,
    holderId,
    productInstanceId,
    representativeId,
}: UseGetLimitsProps): UseQueryResult<LimitSearchResultDto, unknown> => {
    if (!cardId) {
        throw new Error(`CARD_ID: ${cardId}`);
    }
    const [filter, pagination, setPagination, searchEnabled, setSearchEnabled, sorting] = useCardDetailsLimitsStore(
        (state) => [
            state.filter,
            state.pagination,
            state.setPagination,
            state.searchEnabled,
            state.setSearchEnabled,
            state.sorting,
        ]
    );

    const queryClient = useQueryClient();
    const filterStringified = JSON.stringify(filterLimitFilter(filter));
    const sortingStringified = JSON.stringify(sorting);

    const query = useQuery({
        queryKey: [
            QUERY_KEYS.LIMITS,
            cardId,
            filterStringified,
            pagination.pageNumber,
            pagination.pageSize,
            sortingStringified,
        ],
        queryFn: async () => {
            const response = apiClient.fetchLimits({
                filter: {
                    ...filterLimitFilter(filter),
                    cardId,
                    clientId,
                    groupCode,
                    holderId,
                    productInstanceId,
                    representativeId,
                },
                pagination: { pageNumber: pagination.pageNumber, pageSize: pagination.pageSize },
                sort: sorting,
            });
            return response;
        },
        onSuccess: (data) => {
            if (data?.pagination) {
                setPagination(data.pagination);
            }

            queryClient.removeQueries({
                predicate: (query) => {
                    return (
                        query.queryKey[0] === QUERY_KEYS.LIMITS &&
                        (query.queryKey[1] !== cardId ||
                            query.queryKey[2] !== filterStringified ||
                            query.queryKey[3] !== pagination.pageNumber ||
                            query.queryKey[4] !== pagination.pageSize ||
                            query.queryKey[5] !== sortingStringified)
                    );
                },
            });
        },
        onSettled: () => {
            setSearchEnabled(false);
        },
        retry: false,
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        enabled: searchEnabled,
        // staleTime: 0,
        // cacheTime: 0,
    });

    return query;
};
