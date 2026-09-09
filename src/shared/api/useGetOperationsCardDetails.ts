import type { UseQueryResult } from '@tanstack/react-query';
import { useQuery } from '@tanstack/react-query';
import { parse } from 'date-fns';
import { useParams } from 'react-router-dom';

import type { OperationFilterDto, OperationSearchResultDto } from '../model';
import { useCardDetailsOperationsStore } from '../store/useCardDetailsOperationsStore';
import { dateWithoutOffset } from '../utils/dateUtils';
import { apiClient } from './client';
import { QUERY_KEYS } from './config';

const prepareOperationsFilter = (period: string): OperationFilterDto => {
    const resultFilter: OperationFilterDto = {};

    const dates = period.split(' - ');
    resultFilter.from = dateWithoutOffset(parse(dates[0], 'dd.MM.yyyy', new Date())).toISOString();
    resultFilter.to = dateWithoutOffset(parse(dates[1], 'dd.MM.yyyy', new Date()), true).toISOString();

    return resultFilter;
};

export const useGetOperationsCardDetails = (): UseQueryResult<OperationSearchResultDto> => {
    const store = useCardDetailsOperationsStore((state) => state);
    const { cardId } = useParams();

    const sortingStringified = JSON.stringify(store.sorting);

    return useQuery({
        queryKey: [
            QUERY_KEYS.OPERATIONS_CARD_DETAILS,
            sortingStringified,
            store.pagination.pageNumber,
            store.pagination.pageSize,
        ],
        queryFn: async () => {
            return await apiClient.fetchOperationsByFilter({
                filter: { ...prepareOperationsFilter(store.period), cardId },
                pagination: {
                    pageNumber: store.pagination.pageNumber,
                    pageSize: store.pagination.pageSize,
                },
                sort: store.sorting,
            });
        },
        onSettled: (data) => {
            if (data?.pagination) store.setPagination(data?.pagination);
            store.setSearchEnabled(false);
        },
        retry: false,
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        enabled: store.searchEnabled,
    });
};
